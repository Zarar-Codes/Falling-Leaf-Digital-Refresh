import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import {
  ChevronDown,
  ChevronUp,
  Maximize2,
  Minimize2,
  RotateCcw,
  Sun,
} from 'lucide-react';
import { PROCESS_STAGES } from '../../data/siteData';
import { createProceduralTextures } from './textures';
import { buildLandscapeScene } from './LandscapeModel';

type CameraPresetId = 'overview' | 'poolside' | 'pergola' | 'plan';
type DaylightPresetId = 'morning' | 'midday' | 'afternoon';

interface CameraPreset {
  id: CameraPresetId;
  label: string;
  position: [number, number, number];
  target: [number, number, number];
}

interface DaylightPreset {
  id: DaylightPresetId;
  label: string;
  sunPosition: [number, number, number];
  sunColor: number;
  sunIntensity: number;
  skyHex: number;
  groundHex: number;
  hemiIntensity: number;
  bgHex: number;
}

const CAMERA_PRESETS: CameraPreset[] = [
  { id: 'overview', label: 'Overview', position: [12.5, 8.6, 12.8], target: [0, 0.7, -0.4] },
  { id: 'poolside', label: 'Poolside', position: [8.8, 2.9, 6.9], target: [1.2, 0.7, -0.5] },
  { id: 'pergola', label: 'Pergola', position: [-8.2, 3.3, 4.6], target: [-2.6, 1.3, -3.5] },
  { id: 'plan', label: 'Plan View', position: [0.1, 18.5, 4.2], target: [0, 0, -0.5] },
];

const DAYLIGHT_PRESETS: DaylightPreset[] = [
  {
    id: 'morning',
    label: 'Morning',
    sunPosition: [14, 11, 8],
    sunColor: 0xfff1dc,
    sunIntensity: 2.25,
    skyHex: 0xdce8f0,
    groundHex: 0x8f826a,
    hemiIntensity: 0.72,
    bgHex: 0xe6e4dc,
  },
  {
    id: 'midday',
    label: 'Midday',
    sunPosition: [6, 18, 7],
    sunColor: 0xfffcf5,
    sunIntensity: 2.55,
    skyHex: 0xd7e7f4,
    groundHex: 0x998e79,
    hemiIntensity: 0.82,
    bgHex: 0xebe9e2,
  },
  {
    id: 'afternoon',
    label: 'Late Afternoon',
    sunPosition: [-15, 8.5, 9],
    sunColor: 0xffd7a8,
    sunIntensity: 2.15,
    skyHex: 0xcfdbe6,
    groundHex: 0x7b6d58,
    hemiIntensity: 0.65,
    bgHex: 0xe0dad0,
  },
];

// Pre-allocated scratch helpers (zero GC inside render loop)
const _camGoalPos = new THREE.Vector3();
const _camGoalTarget = new THREE.Vector3();
const _sunGoalPos = new THREE.Vector3();
const _sunGoalColor = new THREE.Color();
const _bgGoalColor = new THREE.Color();
const _skyGoalColor = new THREE.Color();
const _groundGoalColor = new THREE.Color();

interface LandscapeStudio3DProps {
  activeStage: number;
  onSelectStage: (stageIndex: number) => void;
}

export function LandscapeStudio3D({
  activeStage,
  onSelectStage,
}: LandscapeStudio3DProps) {
  const canvasMountRef = useRef<HTMLDivElement | null>(null);
  const [cameraPreset, setCameraPreset] = useState<CameraPresetId>('overview');
  const [daylightPreset, setDaylightPreset] = useState<DaylightPresetId>('morning');
  const [dockExpanded, setDockExpanded] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [webglUnavailable, setWebglUnavailable] = useState(false);

  // Mutable refs read by the persistent WebGL loop without re-mounting the canvas
  const stateRef = useRef({
    targetStage: activeStage,
    cameraPreset: 'overview' as CameraPresetId,
    cameraTransitionActive: false,
    daylightPreset: 'morning' as DaylightPresetId,
    lightingTransitionActive: false,
  });

  const requestRenderRef = useRef<() => void>(() => {});
  const resizeHandlerRef = useRef<() => void>(() => {});

  // Sync external activeStage prop smoothly into the 3D scene
  useEffect(() => {
    stateRef.current.targetStage = activeStage;
    requestRenderRef.current();
  }, [activeStage]);

  // Keyboard shortcut 'H' to toggle HUD dock & ESC to exit fullscreen
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT')
      ) {
        return;
      }
      if (e.key === 'h' || e.key === 'H') {
        setDockExpanded((prev) => !prev);
      } else if (e.key === 'Escape' && isFullscreen) {
        setIsFullscreen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isFullscreen]);

  // Resize renderer when toggling fullscreen layout
  useEffect(() => {
    const id = window.requestAnimationFrame(() => {
      resizeHandlerRef.current();
    });
    return () => window.cancelAnimationFrame(id);
  }, [isFullscreen]);

  // Mount Three.js once in an isolated ref container
  useEffect(() => {
    const container = canvasMountRef.current;
    if (!container) return;

    // Detect software WebGL via GPU renderer string (only adjusts rendering cost)
    const isSoftwareGl = (() => {
      try {
        const probe = document.createElement('canvas').getContext('webgl2');
        if (!probe) return true;
        const ext = probe.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : probe.RENDERER;
        const gpu = String(probe.getParameter(param));
        probe.getExtension('WEBGL_lose_context')?.loseContext();
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      } catch {
        return true;
      }
    })();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglUnavailable(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const initialW = Math.max(container.clientWidth, 320);
    const initialH = Math.max(container.clientHeight, 320);
    renderer.setSize(initialW, initialH);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.setAttribute(
      'aria-label',
      'Interactive 3D architectural landscape model showing Sydney courtyard terraces, pool, pergola and planting across four design stages',
    );
    container.appendChild(renderer.domElement);

    // Scene, horizon fog & procedural RoomEnvironment reflections
    const initialDaylight = DAYLIGHT_PRESETS[0];
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(initialDaylight.bgHex);
    scene.fog = new THREE.FogExp2(initialDaylight.bgHex, 0.022);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    pmremGenerator.dispose();

    // Camera & Damped OrbitControls
    const camera = new THREE.PerspectiveCamera(40, initialW / initialH, 0.2, 120);
    camera.position.set(...CAMERA_PRESETS[0].position);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(...CAMERA_PRESETS[0].target);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.maxPolarAngle = Math.PI / 2 - 0.06;
    controls.minPolarAngle = 0.14;
    controls.minDistance = 6.2;
    controls.maxDistance = 26;
    controls.enablePan = false;
    controls.update();

    // Cancel scripted camera transition immediately when user grabs the scene
    const handleControlStart = () => {
      stateRef.current.cameraTransitionActive = false;
    };
    controls.addEventListener('start', handleControlStart);

    // Balanced 3-Point Warm/Cool Outdoor Studio Lighting Rig
    const hemiLight = new THREE.HemisphereLight(
      initialDaylight.skyHex,
      initialDaylight.groundHex,
      initialDaylight.hemiIntensity,
    );
    scene.add(hemiLight);

    const sunLight = new THREE.DirectionalLight(
      initialDaylight.sunColor,
      initialDaylight.sunIntensity,
    );
    sunLight.position.set(...initialDaylight.sunPosition);
    sunLight.castShadow = !isSoftwareGl;
    sunLight.shadow.mapSize.width = 2048;
    sunLight.shadow.mapSize.height = 2048;
    sunLight.shadow.camera.near = 2;
    sunLight.shadow.camera.far = 42;
    const shadowBound = 14;
    sunLight.shadow.camera.left = -shadowBound;
    sunLight.shadow.camera.right = shadowBound;
    sunLight.shadow.camera.top = shadowBound;
    sunLight.shadow.camera.bottom = -shadowBound;
    sunLight.shadow.bias = -0.0005;
    sunLight.shadow.normalBias = 0.02;
    scene.add(sunLight);

    const rimLight = new THREE.DirectionalLight(0xdbe8f2, 0.45);
    rimLight.position.set(-10, 7, -12);
    scene.add(rimLight);

    // Build Procedural Textures & Composite 3D Landscape Maquette
    const textures = createProceduralTextures(renderer);
    const landscapeModel = buildLandscapeScene(textures, isSoftwareGl);
    scene.add(landscapeModel.root);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Coalesced on-demand renderer with software WebGL afterDraw pacing
    let frameId = 0;
    let disposed = false;
    let renderBusy = false;
    let renderDirty = false;
    let lastTime = performance.now();
    const startTime = lastTime;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync ? gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0) : null;
      gl.flush();
      const poll = () => {
        if (disposed) return;
        const status = sync ? gl.getSyncParameter(sync, gl.SYNC_STATUS) : gl.SIGNALED;
        if (status === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function stepAndRender() {
      if (disposed) return;
      const now = performance.now();
      const dt = Math.min((now - lastTime) / 1000, 0.08);
      lastTime = now;
      const elapsed = (now - startTime) / 1000;

      let needsNextFrame = false;

      // 1. Update 4-stage reveal
      const stageMoving = landscapeModel.update(stateRef.current.targetStage, dt, elapsed);
      if (stageMoving) needsNextFrame = true;

      // 2. Smooth exponential camera preset transition
      if (stateRef.current.cameraTransitionActive) {
        const preset =
          CAMERA_PRESETS.find((p) => p.id === stateRef.current.cameraPreset) ||
          CAMERA_PRESETS[0];
        _camGoalPos.set(...preset.position);
        _camGoalTarget.set(...preset.target);
        const alpha = 1 - Math.exp(-6.5 * dt);
        camera.position.lerp(_camGoalPos, alpha);
        controls.target.lerp(_camGoalTarget, alpha);

        if (
          camera.position.distanceTo(_camGoalPos) < 0.04 &&
          controls.target.distanceTo(_camGoalTarget) < 0.03
        ) {
          camera.position.copy(_camGoalPos);
          controls.target.copy(_camGoalTarget);
          stateRef.current.cameraTransitionActive = false;
        } else {
          needsNextFrame = true;
        }
      }

      // 3. Smooth exponential daylight transition
      if (stateRef.current.lightingTransitionActive) {
        const dl =
          DAYLIGHT_PRESETS.find((d) => d.id === stateRef.current.daylightPreset) ||
          DAYLIGHT_PRESETS[0];
        const alpha = 1 - Math.exp(-5.5 * dt);

        _sunGoalPos.set(...dl.sunPosition);
        _sunGoalColor.setHex(dl.sunColor);
        _bgGoalColor.setHex(dl.bgHex);
        _skyGoalColor.setHex(dl.skyHex);
        _groundGoalColor.setHex(dl.groundHex);

        sunLight.position.lerp(_sunGoalPos, alpha);
        sunLight.color.lerp(_sunGoalColor, alpha);
        sunLight.intensity = THREE.MathUtils.lerp(sunLight.intensity, dl.sunIntensity, alpha);
        hemiLight.color.lerp(_skyGoalColor, alpha);
        hemiLight.groundColor.lerp(_groundGoalColor, alpha);
        hemiLight.intensity = THREE.MathUtils.lerp(hemiLight.intensity, dl.hemiIntensity, alpha);

        if (scene.background instanceof THREE.Color) {
          scene.background.lerp(_bgGoalColor, alpha);
        }
        if (scene.fog instanceof THREE.FogExp2) {
          scene.fog.color.lerp(_bgGoalColor, alpha);
        }

        if (sunLight.position.distanceTo(_sunGoalPos) < 0.08) {
          sunLight.position.copy(_sunGoalPos);
          stateRef.current.lightingTransitionActive = false;
        } else {
          needsNextFrame = true;
        }
      }

      const controlsChanged = controls.update();
      if (controlsChanged) needsNextFrame = true;

      renderer.render(scene, camera);

      const finish = () => {
        renderBusy = false;
        if (disposed) return;
        if (renderDirty || needsNextFrame) {
          requestRender();
        }
      };

      if (isSoftwareGl) {
        afterDraw(finish);
      } else {
        finish();
      }
    }

    function requestRender() {
      if (disposed) return;
      if (renderBusy) {
        renderDirty = true;
        return;
      }
      renderBusy = true;
      frameId = window.requestAnimationFrame(() => {
        renderDirty = false;
        stepAndRender();
      });
    }

    requestRenderRef.current = requestRender;

    const onControlsChange = () => requestRender();
    controls.addEventListener('change', onControlsChange);

    const handleResize = () => {
      if (disposed || !container) return;
      const w = Math.max(container.clientWidth, 320);
      const h = Math.max(container.clientHeight, 320);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      requestRender();
    };
    resizeHandlerRef.current = handleResize;

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setWebglUnavailable(true);
    };
    const handleContextRestored = () => {
      setWebglUnavailable(false);
      requestRender();
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', handleContextRestored);

    // Initial render
    requestRender();

    return () => {
      disposed = true;
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      resizeObserver.disconnect();
      controls.removeEventListener('start', handleControlStart);
      controls.removeEventListener('change', onControlsChange);
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', handleContextRestored);
      controls.dispose();
      landscapeModel.dispose();
      textures.dispose();
      envTarget.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  const handleSelectCamera = (presetId: CameraPresetId) => {
    setCameraPreset(presetId);
    stateRef.current.cameraPreset = presetId;
    stateRef.current.cameraTransitionActive = true;
    requestRenderRef.current();
  };

  const handleSelectDaylight = (dlId: DaylightPresetId) => {
    setDaylightPreset(dlId);
    stateRef.current.daylightPreset = dlId;
    stateRef.current.lightingTransitionActive = true;
    requestRenderRef.current();
  };

  const handleResetView = () => {
    handleSelectCamera('overview');
  };

  const currentStageInfo = PROCESS_STAGES[activeStage] || PROCESS_STAGES[0];

  return (
    <div
      className={
        isFullscreen
          ? 'fixed inset-0 z-50 w-screen h-screen bg-[#E6E4DC]'
          : 'relative w-full h-[540px] sm:h-[600px] lg:h-[640px] bg-[#E6E4DC] border border-[#D8CEBD] overflow-hidden'
      }
    >
      {/* Isolated WebGL canvas container (never re-rendered by sibling React UI) */}
      <div ref={canvasMountRef} className="w-full h-full cursor-grab active:cursor-grabbing" />

      {/* Graceful fallback if WebGL is unavailable */}
      {webglUnavailable && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#E6E4DC] p-8 text-center">
          <p className="font-heading text-base font-medium text-[#253C32]">
            Interactive 3D architectural model unavailable in this browser context.
          </p>
          <p className="mt-2 max-w-md text-sm text-[#525852]">
            Use the four-stage process cards above to explore each phase from site consultation to established garden care.
          </p>
        </div>
      )}

      {/* Top-Left Minimal Architectural Stage Caption (solid rgba surface, no backdrop-filter over WebGL) */}
      <div className="pointer-events-none absolute top-4 left-4 right-16 z-10 flex items-start justify-between">
        <div className="pointer-events-auto bg-[#F2F0E8]/95 border border-[#D8CEBD] px-4 py-2.5 max-w-md">
          <div className="flex items-center gap-2 text-xs text-[#69785B] font-medium tabular-nums">
            <span>Stage {currentStageInfo.number}</span>
            <span aria-hidden="true">·</span>
            <span>{currentStageInfo.title}</span>
            <span aria-hidden="true">·</span>
            <span>Interactive 3D Concept Study</span>
          </div>
          <p className="mt-1 text-xs text-[#292D29] leading-relaxed">
            {currentStageInfo.sceneSummary}
          </p>
        </div>
      </div>

      {/* Top-Right Compact Fullscreen & Reset Controls */}
      <div className="absolute top-4 right-4 z-10 flex items-center gap-2">
        <button
          type="button"
          onClick={handleResetView}
          aria-label="Reset 3D camera view"
          title="Reset camera view"
          className="h-10 w-10 flex items-center justify-center bg-[#F2F0E8]/95 border border-[#D8CEBD] text-[#292D29] hover:bg-[#253C32] hover:text-[#F2F0E8] hover:border-[#253C32] transition-colors cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={() => setIsFullscreen((prev) => !prev)}
          aria-label={isFullscreen ? 'Exit fullscreen 3D view' : 'Expand 3D view to fullscreen'}
          title={isFullscreen ? 'Exit fullscreen (Esc)' : 'Expand fullscreen'}
          className="h-10 w-10 flex items-center justify-center bg-[#F2F0E8]/95 border border-[#D8CEBD] text-[#292D29] hover:bg-[#253C32] hover:text-[#F2F0E8] hover:border-[#253C32] transition-colors cursor-pointer"
        >
          {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
        </button>
      </div>

      {/* Unified Collapsible Bottom Control Dock (Zero Viewport Occlusion, <= 15% height, no backdrop-filter) */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 w-[calc(100%-2rem)] max-w-[920px] flex flex-col items-center">
        <button
          type="button"
          onClick={() => setDockExpanded((prev) => !prev)}
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium text-[#292D29] bg-[#F2F0E8]/95 border border-b-0 border-[#D8CEBD] hover:text-[#253C32] transition-colors cursor-pointer whitespace-nowrap"
          aria-expanded={dockExpanded}
        >
          {dockExpanded ? (
            <>
              <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Hide Controls</span>
            </>
          ) : (
            <>
              <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Show Controls</span>
            </>
          )}
        </button>

        {dockExpanded && (
          <div className="w-full bg-[#F2F0E8]/96 border border-[#D8CEBD] px-3 py-2.5 sm:px-4 sm:py-3 flex flex-wrap items-center justify-between gap-3">
            {/* Process Stage Selector */}
            <div className="flex items-center gap-1 overflow-x-auto max-w-full" role="group" aria-label="Design process stages">
              {PROCESS_STAGES.map((stage) => {
                const isActive = stage.index === activeStage;
                return (
                  <button
                    key={stage.number}
                    type="button"
                    onClick={() => onSelectStage(stage.index)}
                    className={`px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums ${
                      isActive
                        ? 'bg-[#253C32] text-[#F2F0E8]'
                        : 'bg-transparent text-[#292D29] hover:bg-[#D8CEBD]/60'
                    }`}
                  >
                    {stage.number} {stage.title}
                  </button>
                );
              })}
            </div>

            <div className="hidden lg:block h-5 w-px bg-[#D8CEBD]" aria-hidden="true" />

            {/* Camera Viewpoint Presets */}
            <div className="flex items-center gap-1 overflow-x-auto max-w-full" role="group" aria-label="Camera viewpoints">
              {CAMERA_PRESETS.map((preset) => {
                const isActive = preset.id === cameraPreset;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => handleSelectCamera(preset.id)}
                    className={`px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-[#69785B] text-white'
                        : 'bg-transparent text-[#525852] hover:text-[#292D29] hover:bg-[#D8CEBD]/50'
                    }`}
                  >
                    {preset.label}
                  </button>
                );
              })}
            </div>

            <div className="hidden xl:block h-5 w-px bg-[#D8CEBD]" aria-hidden="true" />

            {/* Sydney Daylight Study Selector */}
            <div className="flex items-center gap-1" role="group" aria-label="Daylight study">
              <Sun className="w-3.5 h-3.5 text-[#69785B] mr-1 shrink-0" aria-hidden="true" />
              {DAYLIGHT_PRESETS.map((dl) => {
                const isActive = dl.id === daylightPreset;
                return (
                  <button
                    key={dl.id}
                    type="button"
                    onClick={() => handleSelectDaylight(dl.id)}
                    className={`px-2 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-[#292D29] text-[#F2F0E8]'
                        : 'bg-transparent text-[#525852] hover:text-[#292D29] hover:bg-[#D8CEBD]/50'
                    }`}
                  >
                    {dl.label}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
