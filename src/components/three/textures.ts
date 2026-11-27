import * as THREE from 'three';

export interface ProceduralTextureBundle {
  limestoneMap: THREE.CanvasTexture;
  limestoneBump: THREE.CanvasTexture;
  sandstoneMap: THREE.CanvasTexture;
  sandstoneBump: THREE.CanvasTexture;
  timberMap: THREE.CanvasTexture;
  timberBump: THREE.CanvasTexture;
  waterBump: THREE.CanvasTexture;
  terrainMap: THREE.CanvasTexture;
  contactShadowMap: THREE.CanvasTexture;
  dispose: () => void;
}

function seededRandom(seed: number): () => number {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function createLimestoneTextures(maxAniso: number): {
  map: THREE.CanvasTexture;
  bump: THREE.CanvasTexture;
} {
  const size = 512;
  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = size;
  colorCanvas.height = size;
  const cCtx = colorCanvas.getContext('2d')!;

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bCtx = bumpCanvas.getContext('2d')!;

  const rand = seededRandom(4201);

  // Base warm limestone tone
  cCtx.fillStyle = '#E5DEC9';
  cCtx.fillRect(0, 0, size, size);
  bCtx.fillStyle = '#B8B8B8';
  bCtx.fillRect(0, 0, size, size);

  // Subtle tile coursing (4x4 large-format pavers with slight tone shifts)
  const tiles = 4;
  const step = size / tiles;
  for (let row = 0; row < tiles; row++) {
    const offset = (row % 2) * (step * 0.5);
    for (let col = -1; col <= tiles; col++) {
      const x = col * step + offset;
      const y = row * step;
      const delta = (rand() - 0.5) * 14;
      const r = Math.min(255, Math.max(0, 229 + delta));
      const g = Math.min(255, Math.max(0, 222 + delta * 0.9));
      const b = Math.min(255, Math.max(0, 201 + delta * 0.8));
      cCtx.fillStyle = `rgb(${r | 0},${g | 0},${b | 0})`;
      cCtx.fillRect(x + 2, y + 2, step - 4, step - 4);

      const bv = 195 + ((rand() - 0.5) * 20) | 0;
      bCtx.fillStyle = `rgb(${bv},${bv},${bv})`;
      bCtx.fillRect(x + 2, y + 2, step - 4, step - 4);
    }
  }

  // Fine mineral grain speckles
  for (let i = 0; i < 6500; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const rad = rand() * 1.6 + 0.3;
    const shade = rand() > 0.5 ? 'rgba(180,168,145,0.16)' : 'rgba(255,252,244,0.18)';
    cCtx.fillStyle = shade;
    cCtx.fillRect(x, y, rad, rad);

    const bShade = rand() > 0.5 ? 'rgba(140,140,140,0.2)' : 'rgba(235,235,235,0.2)';
    bCtx.fillStyle = bShade;
    bCtx.fillRect(x, y, rad, rad);
  }

  // Crisp narrow grout lines
  cCtx.strokeStyle = '#BDB49E';
  cCtx.lineWidth = 3;
  bCtx.strokeStyle = '#555555';
  bCtx.lineWidth = 4;

  for (let row = 0; row <= tiles; row++) {
    const y = row * step;
    cCtx.beginPath();
    cCtx.moveTo(0, y);
    cCtx.lineTo(size, y);
    cCtx.stroke();

    bCtx.beginPath();
    bCtx.moveTo(0, y);
    bCtx.lineTo(size, y);
    bCtx.stroke();

    if (row < tiles) {
      const offset = (row % 2) * (step * 0.5);
      for (let col = 0; col <= tiles; col++) {
        const x = (col * step + offset) % size;
        cCtx.beginPath();
        cCtx.moveTo(x, y);
        cCtx.lineTo(x, y + step);
        cCtx.stroke();

        bCtx.beginPath();
        bCtx.moveTo(x, y);
        bCtx.lineTo(x, y + step);
        bCtx.stroke();
      }
    }
  }

  const map = new THREE.CanvasTexture(colorCanvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(3, 3);
  map.anisotropy = maxAniso;

  const bump = new THREE.CanvasTexture(bumpCanvas);
  bump.wrapS = THREE.RepeatWrapping;
  bump.wrapT = THREE.RepeatWrapping;
  bump.repeat.set(3, 3);
  bump.anisotropy = maxAniso;

  return { map, bump };
}

function createSandstoneTextures(maxAniso: number): {
  map: THREE.CanvasTexture;
  bump: THREE.CanvasTexture;
} {
  const size = 512;
  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = size;
  colorCanvas.height = size;
  const cCtx = colorCanvas.getContext('2d')!;

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bCtx = bumpCanvas.getContext('2d')!;

  const rand = seededRandom(8821);

  cCtx.fillStyle = '#9D8A6B';
  cCtx.fillRect(0, 0, size, size);
  bCtx.fillStyle = '#3A3A3A';
  bCtx.fillRect(0, 0, size, size);

  const courses = 8;
  const courseH = size / courses;

  for (let row = 0; row < courses; row++) {
    let x = -(rand() * 55);
    const y = row * courseH;
    while (x < size) {
      const w = 78 + rand() * 84;
      const warmShift = (rand() - 0.5) * 32;
      const r = Math.min(255, Math.max(0, 206 + warmShift));
      const g = Math.min(255, Math.max(0, 185 + warmShift * 0.85));
      const b = Math.min(255, Math.max(0, 148 + warmShift * 0.65));

      cCtx.fillStyle = `rgb(${r | 0},${g | 0},${b | 0})`;
      cCtx.fillRect(x + 2, y + 2, w - 4, courseH - 4);

      // Sedimentary horizontal banding on each Sydney sandstone block
      for (let band = 0; band < 4; band++) {
        const by = y + 6 + rand() * (courseH - 12);
        cCtx.fillStyle =
          rand() > 0.5 ? 'rgba(146,118,82,0.18)' : 'rgba(242,232,210,0.22)';
        cCtx.fillRect(x + 3, by, w - 6, 3 + rand() * 4);
      }

      const bVal = (165 + rand() * 75) | 0;
      bCtx.fillStyle = `rgb(${bVal},${bVal},${bVal})`;
      bCtx.fillRect(x + 3, y + 3, w - 6, courseH - 6);

      x += w;
    }
  }

  for (let i = 0; i < 4500; i++) {
    const x = rand() * size;
    const y = rand() * size;
    cCtx.fillStyle = rand() > 0.5 ? 'rgba(110,92,66,0.15)' : 'rgba(248,240,224,0.15)';
    cCtx.fillRect(x, y, 2, 2);
  }

  const map = new THREE.CanvasTexture(colorCanvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(2.5, 1);
  map.anisotropy = maxAniso;

  const bump = new THREE.CanvasTexture(bumpCanvas);
  bump.wrapS = THREE.RepeatWrapping;
  bump.wrapT = THREE.RepeatWrapping;
  bump.repeat.set(2.5, 1);
  bump.anisotropy = maxAniso;

  return { map, bump };
}

function createTimberTextures(maxAniso: number): {
  map: THREE.CanvasTexture;
  bump: THREE.CanvasTexture;
} {
  const size = 512;
  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = size;
  colorCanvas.height = size;
  const cCtx = colorCanvas.getContext('2d')!;

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bCtx = bumpCanvas.getContext('2d')!;

  const rand = seededRandom(5513);

  cCtx.fillStyle = '#8B6242';
  cCtx.fillRect(0, 0, size, size);
  bCtx.fillStyle = '#A0A0A0';
  bCtx.fillRect(0, 0, size, size);

  const planks = 8;
  const plankH = size / planks;

  for (let p = 0; p < planks; p++) {
    const py = p * plankH;
    const shift = (rand() - 0.5) * 24;
    const r = Math.min(255, Math.max(0, 142 + shift));
    const g = Math.min(255, Math.max(0, 100 + shift * 0.72));
    const b = Math.min(255, Math.max(0, 68 + shift * 0.5));
    cCtx.fillStyle = `rgb(${r | 0},${g | 0},${b | 0})`;
    cCtx.fillRect(0, py + 1.5, size, plankH - 3);

    bCtx.fillStyle = '#C8C8C8';
    bCtx.fillRect(0, py + 1.5, size, plankH - 3);

    // Fine Spotted Gum grain lines
    for (let gLine = 0; gLine < 26; gLine++) {
      const ly = py + 3 + rand() * (plankH - 6);
      cCtx.fillStyle =
        rand() > 0.45 ? 'rgba(72,46,28,0.18)' : 'rgba(184,142,104,0.15)';
      cCtx.fillRect(0, ly, size, 1 + rand() * 1.4);

      bCtx.fillStyle = rand() > 0.5 ? 'rgba(110,110,110,0.22)' : 'rgba(220,220,220,0.2)';
      bCtx.fillRect(0, ly, size, 1.2);
    }

    // Shadow gap between deck boards
    cCtx.fillStyle = '#3B281B';
    cCtx.fillRect(0, py, size, 2.5);
    bCtx.fillStyle = '#262626';
    bCtx.fillRect(0, py, size, 3);
  }

  const map = new THREE.CanvasTexture(colorCanvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(2, 2);
  map.anisotropy = maxAniso;

  const bump = new THREE.CanvasTexture(bumpCanvas);
  bump.wrapS = THREE.RepeatWrapping;
  bump.wrapT = THREE.RepeatWrapping;
  bump.repeat.set(2, 2);
  bump.anisotropy = maxAniso;

  return { map, bump };
}

function createWaterBumpTexture(maxAniso: number): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const img = ctx.createImageData(size, size);

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const u = (x / size) * Math.PI * 2;
      const v = (y / size) * Math.PI * 2;
      const wave =
        Math.sin(u * 4 + Math.cos(v * 3)) * 0.4 +
        Math.cos(v * 5 - Math.sin(u * 2)) * 0.35 +
        Math.sin((u + v) * 6) * 0.25;
      const val = Math.floor((wave * 0.5 + 0.5) * 255);
      const idx = (y * size + x) * 4;
      img.data[idx] = val;
      img.data[idx + 1] = val;
      img.data[idx + 2] = val;
      img.data[idx + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 2);
  tex.anisotropy = maxAniso;
  return tex;
}

function createTerrainTexture(maxAniso: number): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const rand = seededRandom(9941);

  ctx.fillStyle = '#C9C4B4';
  ctx.fillRect(0, 0, size, size);

  // Subtle organic earth & coastal lawn mottling
  for (let i = 0; i < 650; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const r = 14 + rand() * 52;
    const grad = ctx.createRadialGradient(x, y, 0, x, y, r);
    const tone =
      rand() > 0.45 ? 'rgba(105, 120, 91, 0.08)' : 'rgba(176, 165, 140, 0.08)';
    grad.addColorStop(0, tone);
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(6, 6);
  tex.anisotropy = maxAniso;
  return tex;
}

function createContactShadowTexture(): THREE.CanvasTexture {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(
    size / 2,
    size / 2,
    size * 0.08,
    size / 2,
    size / 2,
    size * 0.5,
  );
  grad.addColorStop(0, 'rgba(20, 26, 22, 0.52)');
  grad.addColorStop(0.55, 'rgba(20, 26, 22, 0.22)');
  grad.addColorStop(1, 'rgba(20, 26, 22, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createProceduralTextures(
  renderer: THREE.WebGLRenderer,
): ProceduralTextureBundle {
  const maxAniso = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  const limestone = createLimestoneTextures(maxAniso);
  const sandstone = createSandstoneTextures(maxAniso);
  const timber = createTimberTextures(maxAniso);
  const waterBump = createWaterBumpTexture(maxAniso);
  const terrainMap = createTerrainTexture(maxAniso);
  const contactShadowMap = createContactShadowTexture();

  return {
    limestoneMap: limestone.map,
    limestoneBump: limestone.bump,
    sandstoneMap: sandstone.map,
    sandstoneBump: sandstone.bump,
    timberMap: timber.map,
    timberBump: timber.bump,
    waterBump,
    terrainMap,
    contactShadowMap,
    dispose: () => {
      limestone.map.dispose();
      limestone.bump.dispose();
      sandstone.map.dispose();
      sandstone.bump.dispose();
      timber.map.dispose();
      timber.bump.dispose();
      waterBump.dispose();
      terrainMap.dispose();
      contactShadowMap.dispose();
    },
  };
}
