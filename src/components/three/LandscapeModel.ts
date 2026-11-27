import * as THREE from 'three';
import { ProceduralTextureBundle } from './textures';

export interface LandscapeSceneController {
  root: THREE.Group;
  update: (targetStage: number, dt: number, elapsed: number) => boolean;
  dispose: () => void;
}

// Pre-allocated scratch helpers (zero GC inside render loop)
const _dummy = new THREE.Object3D();
const _color = new THREE.Color();

function seededRand(seed: number): () => number {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 48271) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function groundHeightAt(x: number, z: number): number {
  const distFromCenter = Math.hypot(x, z);
  const outsideFactor = THREE.MathUtils.smoothstep(distFromCenter, 9.2, 22);
  const slope = (-z * 0.08 + Math.sin(x * 0.16) * 0.35 + Math.cos(z * 0.14) * 0.25) * outsideFactor;
  return slope;
}

function addContactShadow(
  parent: THREE.Object3D,
  tex: THREE.CanvasTexture,
  width: number,
  depth: number,
  x: number,
  y: number,
  z: number,
  opacity = 0.42,
): THREE.Mesh {
  const geo = new THREE.PlaneGeometry(width, depth);
  const mat = new THREE.MeshBasicMaterial({
    map: tex,
    transparent: true,
    opacity,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -1,
    polygonOffsetUnits: -1,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.rotation.x = -Math.PI / 2;
  mesh.position.set(x, y + 0.02, z);
  parent.add(mesh);
  return mesh;
}

/**
 * Composite 9-part Australian Spotted Gum Pergola (bottom-center grounded)
 */
function buildArchitecturalPergola(
  timberMat: THREE.MeshStandardMaterial,
  bronzeMat: THREE.MeshStandardMaterial,
  lampGlowMat: THREE.MeshStandardMaterial,
  shadowTex: THREE.CanvasTexture,
): THREE.Group {
  const group = new THREE.Group();
  const width = 4.6;
  const depth = 3.4;
  const height = 2.75;

  const postPositions: [number, number][] = [
    [-width / 2 + 0.14, -depth / 2 + 0.14],
    [width / 2 - 0.14, -depth / 2 + 0.14],
    [-width / 2 + 0.14, depth / 2 - 0.14],
    [width / 2 - 0.14, depth / 2 - 0.14],
  ];

  const shoeGeo = new THREE.BoxGeometry(0.24, 0.14, 0.24);
  const postGeo = new THREE.BoxGeometry(0.18, height - 0.12, 0.18);

  postPositions.forEach(([px, pz]) => {
    // 1. Dark bronze anchor base shoe
    const shoe = new THREE.Mesh(shoeGeo, bronzeMat);
    shoe.position.set(px, 0.07, pz);
    shoe.castShadow = true;
    shoe.receiveShadow = true;
    group.add(shoe);

    // 2. Hardwood post seated into bronze shoe
    const post = new THREE.Mesh(postGeo, timberMat);
    post.position.set(px, 0.14 + (height - 0.12) / 2, pz);
    post.castShadow = true;
    post.receiveShadow = true;
    group.add(post);

    // Subtle post contact grounding
    addContactShadow(group, shadowTex, 0.65, 0.65, px, 0.0, pz, 0.38);
  });

  // 3. Double perimeter header beams (front & back)
  const frontBeamGeo = new THREE.BoxGeometry(width + 0.26, 0.24, 0.16);
  [-depth / 2 + 0.14, depth / 2 - 0.14].forEach((bz) => {
    const beam = new THREE.Mesh(frontBeamGeo, timberMat);
    beam.position.set(0, height + 0.06, bz);
    beam.castShadow = true;
    beam.receiveShadow = true;
    group.add(beam);
  });

  // 4. Side tie fascia beams
  const sideBeamGeo = new THREE.BoxGeometry(0.14, 0.22, depth + 0.18);
  [-width / 2 + 0.14, width / 2 - 0.14].forEach((bx) => {
    const beam = new THREE.Mesh(sideBeamGeo, timberMat);
    beam.position.set(bx, height + 0.06, 0);
    beam.castShadow = true;
    beam.receiveShadow = true;
    group.add(beam);
  });

  // 5. Recessed steel/bronze corner joinery brackets
  const bracketGeo = new THREE.BoxGeometry(0.22, 0.25, 0.22);
  postPositions.forEach(([px, pz]) => {
    const bracket = new THREE.Mesh(bracketGeo, bronzeMat);
    bracket.position.set(px, height - 0.02, pz);
    group.add(bracket);
  });

  // 6. Cross rafters
  const rafterGeo = new THREE.BoxGeometry(0.09, 0.15, depth + 0.12);
  for (let i = -3; i <= 3; i++) {
    const rafter = new THREE.Mesh(rafterGeo, timberMat);
    rafter.position.set(i * 0.62, height + 0.18, 0);
    rafter.castShadow = true;
    group.add(rafter);
  }

  // 7. Slatted shade louvre battens across roof plane
  const battenGeo = new THREE.BoxGeometry(width - 0.2, 0.045, 0.075);
  for (let i = 0; i < 11; i++) {
    const zPos = -depth / 2 + 0.28 + (i / 10) * (depth - 0.56);
    const batten = new THREE.Mesh(battenGeo, timberMat);
    batten.position.set(0, height + 0.27, zPos);
    batten.castShadow = true;
    group.add(batten);
  }

  // 8. Architectural downward bronze spot fixtures
  const lampHousingGeo = new THREE.CylinderGeometry(0.045, 0.055, 0.07, 14);
  const lampLensGeo = new THREE.CylinderGeometry(0.036, 0.036, 0.012, 14);
  [
    [-1.4, -1.1],
    [1.4, -1.1],
    [-1.4, 1.1],
    [1.4, 1.1],
  ].forEach(([lx, lz]) => {
    const housing = new THREE.Mesh(lampHousingGeo, bronzeMat);
    housing.position.set(lx, height - 0.03, lz);
    group.add(housing);

    const lens = new THREE.Mesh(lampLensGeo, lampGlowMat);
    lens.position.set(lx, height - 0.068, lz);
    group.add(lens);
  });

  return group;
}

/**
 * Composite 7-part Architectural Bench & Ceramic Planters (bottom-center grounded)
 */
function buildOutdoorSeating(
  limestoneMat: THREE.MeshStandardMaterial,
  timberMat: THREE.MeshStandardMaterial,
  darkSteelMat: THREE.MeshStandardMaterial,
  linenMat: THREE.MeshStandardMaterial,
  ceramicMat: THREE.MeshStandardMaterial,
  shadowTex: THREE.CanvasTexture,
): THREE.Group {
  const group = new THREE.Group();

  // 1. Recessed shadow-gap steel kickplate
  const kickplate = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.12, 0.72), darkSteelMat);
  kickplate.position.set(0, 0.06, 0);
  kickplate.castShadow = true;
  group.add(kickplate);

  // 2. Honed limestone bench plinth
  const plinth = new THREE.Mesh(new THREE.BoxGeometry(3.0, 0.34, 0.86), limestoneMat);
  plinth.position.set(0, 0.29, 0);
  plinth.castShadow = true;
  plinth.receiveShadow = true;
  group.add(plinth);

  // 3. Slatted hardwood top slats (5 slats)
  const slatGeo = new THREE.BoxGeometry(2.94, 0.045, 0.13);
  for (let i = 0; i < 5; i++) {
    const slat = new THREE.Mesh(slatGeo, timberMat);
    slat.position.set(0, 0.485, -0.31 + i * 0.155);
    slat.castShadow = true;
    slat.receiveShadow = true;
    group.add(slat);
  }

  // 4. Tailored bevelled outdoor seat cushion (ExtrudeGeometry)
  const cushionShape = new THREE.Shape();
  const cw = 2.68;
  const cd = 0.72;
  const cr = 0.08;
  cushionShape.moveTo(-cw / 2 + cr, -cd / 2);
  cushionShape.lineTo(cw / 2 - cr, -cd / 2);
  cushionShape.quadraticCurveTo(cw / 2, -cd / 2, cw / 2, -cd / 2 + cr);
  cushionShape.lineTo(cw / 2, cd / 2 - cr);
  cushionShape.quadraticCurveTo(cw / 2, cd / 2, cw / 2 - cr, cd / 2);
  cushionShape.lineTo(-cw / 2 + cr, cd / 2);
  cushionShape.quadraticCurveTo(-cw / 2, cd / 2, -cw / 2, cd / 2 - cr);
  cushionShape.lineTo(-cw / 2, -cd / 2 + cr);
  cushionShape.quadraticCurveTo(-cw / 2, -cd / 2, -cw / 2 + cr, -cd / 2);

  const cushionGeo = new THREE.ExtrudeGeometry(cushionShape, {
    depth: 0.09,
    bevelEnabled: true,
    bevelThickness: 0.03,
    bevelSize: 0.025,
    bevelSegments: 3,
  });
  cushionGeo.rotateX(Math.PI / 2);
  const cushion = new THREE.Mesh(cushionGeo, linenMat);
  cushion.position.set(0, 0.62, 0);
  cushion.castShadow = true;
  cushion.receiveShadow = true;
  group.add(cushion);

  // 5. Three backrest bolster pillows
  const pillowGeo = new THREE.BoxGeometry(0.76, 0.34, 0.14);
  [-0.86, 0, 0.86].forEach((px) => {
    const pillow = new THREE.Mesh(pillowGeo, linenMat);
    pillow.position.set(px, 0.78, -0.25);
    pillow.rotation.x = -0.18;
    pillow.castShadow = true;
    group.add(pillow);
  });

  // 6. Sculpted ceramic planter vessel via LatheGeometry
  const vesselProfile = [
    new THREE.Vector2(0.0, 0.0),
    new THREE.Vector2(0.24, 0.0),
    new THREE.Vector2(0.32, 0.16),
    new THREE.Vector2(0.35, 0.38),
    new THREE.Vector2(0.31, 0.56),
    new THREE.Vector2(0.27, 0.58),
    new THREE.Vector2(0.25, 0.52),
  ];
  const vesselGeo = new THREE.LatheGeometry(vesselProfile, 24);
  const vessel = new THREE.Mesh(vesselGeo, ceramicMat);
  vessel.position.set(1.92, 0, 0.05);
  vessel.castShadow = true;
  vessel.receiveShadow = true;
  group.add(vessel);

  // Soil disc inside planter
  const soilMat = new THREE.MeshStandardMaterial({ color: 0x3b3127, roughness: 0.96 });
  const soil = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.26, 0.04, 18), soilMat);
  soil.position.set(1.92, 0.51, 0.05);
  group.add(soil);

  // Contact grounding shadows
  addContactShadow(group, shadowTex, 3.6, 1.4, 0, 0, 0, 0.35);
  addContactShadow(group, shadowTex, 0.95, 0.95, 1.92, 0, 0.05, 0.42);

  return group;
}

/**
 * Composite 4-part Bronze Garden Bollard Light
 */
function buildGardenBollard(
  bronzeMat: THREE.MeshStandardMaterial,
  lampGlowMat: THREE.MeshStandardMaterial,
  shadowTex: THREE.CanvasTexture,
): THREE.Group {
  const group = new THREE.Group();

  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.1, 0.04, 16), bronzeMat);
  base.position.y = 0.02;
  group.add(base);

  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.055, 0.54, 16), bronzeMat);
  shaft.position.y = 0.31;
  shaft.castShadow = true;
  group.add(shaft);

  const diffuser = new THREE.Mesh(new THREE.CylinderGeometry(0.046, 0.046, 0.12, 16), lampGlowMat);
  diffuser.position.y = 0.64;
  group.add(diffuser);

  const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.068, 0.045, 16), bronzeMat);
  cap.position.y = 0.72;
  cap.castShadow = true;
  group.add(cap);

  addContactShadow(group, shadowTex, 0.42, 0.42, 0, 0, 0, 0.38);

  return group;
}

/**
 * Composite 7-part Sculptural Australian Coastal Tree (TubeGeometry trunk + limbs + layered canopy)
 */
function buildSculpturalTree(
  barkMat: THREE.MeshStandardMaterial,
  foliageMatA: THREE.MeshStandardMaterial,
  foliageMatB: THREE.MeshStandardMaterial,
  shadowTex: THREE.CanvasTexture,
  scale = 1,
  seed = 101,
): THREE.Group {
  const rand = seededRand(seed);
  const group = new THREE.Group();

  // 1. Curved primary trunk via TubeGeometry
  const trunkCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0, 0),
    new THREE.Vector3((rand() - 0.5) * 0.25, 0.9 * scale, (rand() - 0.5) * 0.25),
    new THREE.Vector3((rand() - 0.5) * 0.4, 1.9 * scale, (rand() - 0.5) * 0.3),
    new THREE.Vector3((rand() - 0.5) * 0.35, 2.75 * scale, (rand() - 0.5) * 0.35),
  ]);
  const trunkGeo = new THREE.TubeGeometry(trunkCurve, 12, 0.13 * scale, 10, false);
  const trunk = new THREE.Mesh(trunkGeo, barkMat);
  trunk.castShadow = true;
  trunk.receiveShadow = true;
  group.add(trunk);

  // Root flare collar
  const rootFlare = new THREE.Mesh(
    new THREE.CylinderGeometry(0.14 * scale, 0.24 * scale, 0.28 * scale, 10),
    barkMat,
  );
  rootFlare.position.y = 0.14 * scale;
  rootFlare.castShadow = true;
  group.add(rootFlare);

  // 2. Three branching limbs + layered organic foliage clusters
  const branchAngles = [0.3, 2.4, 4.5];
  branchAngles.forEach((angle, idx) => {
    const startPt = trunkCurve.getPoint(0.55 + idx * 0.14);
    const reach = (0.85 + rand() * 0.45) * scale;
    const tipX = startPt.x + Math.cos(angle) * reach;
    const tipZ = startPt.z + Math.sin(angle) * reach;
    const tipY = startPt.y + (0.75 + rand() * 0.45) * scale;

    const limbCurve = new THREE.CatmullRomCurve3([
      startPt,
      new THREE.Vector3((startPt.x + tipX) * 0.5, startPt.y + 0.45 * scale, (startPt.z + tipZ) * 0.5),
      new THREE.Vector3(tipX, tipY, tipZ),
    ]);
    const limbGeo = new THREE.TubeGeometry(limbCurve, 8, 0.065 * scale, 8, false);
    const limb = new THREE.Mesh(limbGeo, barkMat);
    limb.castShadow = true;
    group.add(limb);

    // Two overlapping sculpted canopy clusters per limb
    for (let c = 0; c < 2; c++) {
      const r = (0.62 + rand() * 0.34) * scale;
      const canopyGeo = new THREE.DodecahedronGeometry(r, 1);
      const canopy = new THREE.Mesh(canopyGeo, c === 0 ? foliageMatA : foliageMatB);
      canopy.scale.set(1.25, 0.68, 1.15);
      canopy.position.set(
        tipX + (rand() - 0.5) * 0.45 * scale,
        tipY + (0.18 + c * 0.22) * scale,
        tipZ + (rand() - 0.5) * 0.45 * scale,
      );
      canopy.rotation.set(rand() * 0.4, rand() * Math.PI, rand() * 0.4);
      canopy.castShadow = true;
      canopy.receiveShadow = true;
      group.add(canopy);
    }
  });

  // Crown canopy cluster
  const crownTip = trunkCurve.getPoint(1);
  const crown = new THREE.Mesh(new THREE.DodecahedronGeometry(0.85 * scale, 1), foliageMatA);
  crown.scale.set(1.3, 0.65, 1.2);
  crown.position.set(crownTip.x, crownTip.y + 0.32 * scale, crownTip.z);
  crown.castShadow = true;
  crown.receiveShadow = true;
  group.add(crown);

  addContactShadow(group, shadowTex, 2.6 * scale, 2.6 * scale, 0, 0, 0, 0.32);

  return group;
}

export function buildLandscapeScene(
  textures: ProceduralTextureBundle,
  isSoftwareGl: boolean,
): LandscapeSceneController {
  const root = new THREE.Group();
  const disposableGeometries: THREE.BufferGeometry[] = [];
  const disposableMaterials: THREE.Material[] = [];

  const trackMat = <T extends THREE.Material>(m: T): T => {
    disposableMaterials.push(m);
    return m;
  };

  // Shared PBR Materials with deliberate roughness/metalness contrast
  const terrainMat = trackMat(
    new THREE.MeshStandardMaterial({
      map: textures.terrainMap,
      roughness: 0.94,
      metalness: 0.0,
    }),
  );

  const limestoneMat = trackMat(
    new THREE.MeshStandardMaterial({
      map: textures.limestoneMap,
      bumpMap: textures.limestoneBump,
      bumpScale: 0.03,
      roughness: 0.62,
      metalness: 0.02,
    }),
  );

  const sandstoneMat = trackMat(
    new THREE.MeshStandardMaterial({
      map: textures.sandstoneMap,
      bumpMap: textures.sandstoneBump,
      bumpScale: 0.08,
      roughness: 0.88,
      metalness: 0.0,
    }),
  );

  const timberMat = trackMat(
    new THREE.MeshStandardMaterial({
      map: textures.timberMap,
      bumpMap: textures.timberBump,
      bumpScale: 0.035,
      roughness: 0.68,
      metalness: 0.04,
    }),
  );

  const darkBasaltMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x2b3230,
      roughness: 0.72,
      metalness: 0.08,
    }),
  );

  const poolBasinMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x244c54,
      roughness: 0.38,
      metalness: 0.05,
    }),
  );

  const waterMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: 0x458b92,
      roughness: 0.08,
      metalness: 0.05,
      clearcoat: 1.0,
      clearcoatRoughness: 0.06,
      bumpMap: textures.waterBump,
      bumpScale: 0.035,
      transparent: true,
      opacity: isSoftwareGl ? 0.78 : 0.84,
      transmission: isSoftwareGl ? 0 : 0.35,
      ior: 1.33,
    }),
  );

  const bronzeMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x4b3f35,
      roughness: 0.32,
      metalness: 0.78,
    }),
  );

  const stainlessMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xd8dce0,
      roughness: 0.18,
      metalness: 0.92,
    }),
  );

  const linenMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xeae4d6,
      roughness: 0.92,
      metalness: 0.0,
    }),
  );

  const ceramicMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xc9beab,
      roughness: 0.45,
      metalness: 0.05,
    }),
  );

  const lampGlowMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xfff0cc,
      emissive: 0xffcf77,
      emissiveIntensity: 0.9,
      roughness: 0.25,
    }),
  );

  const barkMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x6b5c4d,
      roughness: 0.95,
      metalness: 0.0,
    }),
  );

  const foliageDeepMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x354f3d,
      roughness: 0.82,
      metalness: 0.0,
    }),
  );

  const foliageOliveMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x627454,
      roughness: 0.8,
      metalness: 0.0,
    }),
  );

  const soilBedMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x40372d,
      roughness: 0.96,
      metalness: 0.0,
    }),
  );

  // =========================================================================
  // STAGE 01 — UNDERSTAND: Extended Natural Coastal Terrain & Site Contours
  // =========================================================================
  const stage1Group = new THREE.Group();
  root.add(stage1Group);

  const terrainGeo = new THREE.PlaneGeometry(66, 66, 48, 48);
  terrainGeo.rotateX(-Math.PI / 2);
  const posAttr = terrainGeo.attributes.position;
  for (let i = 0; i < posAttr.count; i++) {
    const vx = posAttr.getX(i);
    const vz = posAttr.getZ(i);
    posAttr.setY(i, groundHeightAt(vx, vz));
  }
  terrainGeo.computeVertexNormals();
  disposableGeometries.push(terrainGeo);

  const terrainMesh = new THREE.Mesh(terrainGeo, terrainMat);
  terrainMesh.receiveShadow = true;
  stage1Group.add(terrainMesh);

  // Subtle architectural site datum & contour lines (visible strongest in Stage 01)
  const contourMat = trackMat(
    new THREE.LineBasicMaterial({
      color: 0x69785b,
      transparent: true,
      opacity: 0.45,
    }),
  );
  for (let ring = 0; ring < 5; ring++) {
    const r = 7.8 + ring * 2.4;
    const pts: THREE.Vector3[] = [];
    for (let s = 0; s <= 64; s++) {
      const a = (s / 64) * Math.PI * 2;
      const rx = Math.cos(a) * r * 1.15;
      const rz = Math.sin(a) * r * 0.95;
      pts.push(new THREE.Vector3(rx, groundHeightAt(rx, rz) + 0.04, rz));
    }
    const lineGeo = new THREE.BufferGeometry().setFromPoints(pts);
    disposableGeometries.push(lineGeo);
    stage1Group.add(new THREE.Line(lineGeo, contourMat));
  }

  // Natural perimeter sandstone rock outcrops anchoring the coastal hillside
  const outcropGeo = new THREE.DodecahedronGeometry(1.0, 1);
  disposableGeometries.push(outcropGeo);
  const outcropPositions: [number, number, number, number, number][] = [
    [-11.5, -8.5, 2.6, 1.1, 1.9],
    [-8.2, -10.8, 2.2, 0.9, 1.6],
    [10.8, -9.2, 2.8, 1.2, 2.1],
    [13.4, -2.5, 2.0, 0.85, 1.5],
    [-13.0, 3.6, 2.3, 0.95, 1.7],
  ];
  outcropPositions.forEach(([ox, oz, sx, sy, sz], idx) => {
    const rock = new THREE.Mesh(outcropGeo, sandstoneMat);
    rock.scale.set(sx, sy, sz);
    rock.rotation.y = idx * 1.1;
    rock.position.set(ox, groundHeightAt(ox, oz) + sy * 0.35, oz);
    rock.castShadow = true;
    rock.receiveShadow = true;
    stage1Group.add(rock);
  });

  // =========================================================================
  // STAGE 02 — ENVISION: Spatial Terraces, Pool Shell & Architectural Footprints
  // =========================================================================
  const stage2Group = new THREE.Group();
  root.add(stage2Group);

  // Lower main Warm Limestone courtyard terrace (flush on ground, Y = 0..0.24)
  const lowerTerrace = new THREE.Mesh(new THREE.BoxGeometry(12.2, 0.24, 9.6), limestoneMat);
  lowerTerrace.position.set(0, 0.12, 0.6);
  lowerTerrace.receiveShadow = true;
  lowerTerrace.castShadow = true;
  stage2Group.add(lowerTerrace);

  // Upper rear entertaining terrace (elevated +0.58m for classic Northern Sydney slope)
  const upperTerrace = new THREE.Mesh(new THREE.BoxGeometry(12.2, 0.72, 3.9), limestoneMat);
  upperTerrace.position.set(0, 0.36, -4.1);
  upperTerrace.receiveShadow = true;
  upperTerrace.castShadow = true;
  stage2Group.add(upperTerrace);

  // Three broad limestone connecting steps between lower and upper terrace
  for (let s = 0; s < 3; s++) {
    const stepMesh = new THREE.Mesh(
      new THREE.BoxGeometry(2.6, 0.18, 0.42),
      limestoneMat,
    );
    stepMesh.position.set(-4.1, 0.24 + s * 0.16, -1.65 - s * 0.36);
    stepMesh.castShadow = true;
    stepMesh.receiveShadow = true;
    stage2Group.add(stepMesh);
  }

  // Architectural stepping stone garden entry path (front-left)
  for (let p = 0; p < 5; p++) {
    const paver = new THREE.Mesh(new THREE.BoxGeometry(1.35, 0.12, 0.62), limestoneMat);
    paver.position.set(-3.9, 0.06, 5.95 + p * 0.88);
    paver.castShadow = true;
    paver.receiveShadow = true;
    stage2Group.add(paver);
  }

  // Recessed Lap Pool surround frame & dark pebblecrete basin (right-front quadrant)
  const poolBaseX = 1.9;
  const poolBaseZ = 1.35;
  const poolW = 6.2;
  const poolD = 3.2;

  const poolBasin = new THREE.Mesh(
    new THREE.BoxGeometry(poolW - 0.36, 0.12, poolD - 0.36),
    poolBasinMat,
  );
  poolBasin.position.set(poolBaseX, 0.27, poolBaseZ);
  poolBasin.receiveShadow = true;
  stage2Group.add(poolBasin);

  // Pool interior steps (submerged left end)
  const poolStep1 = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.16, poolD - 0.44), poolBasinMat);
  poolStep1.position.set(poolBaseX - poolW / 2 + 0.42, 0.35, poolBaseZ);
  stage2Group.add(poolStep1);

  // =========================================================================
  // STAGE 03 — CREATE: Sandstone Walls, Pergola, Pool Coping, Water & Lighting
  // =========================================================================
  const stage3Group = new THREE.Group();
  root.add(stage3Group);

  // 1. Dry-stacked Sydney sandstone retaining wall along upper terrace transition
  const mainRetainingWall = new THREE.Mesh(
    new THREE.BoxGeometry(8.8, 0.92, 0.48),
    sandstoneMat,
  );
  mainRetainingWall.position.set(1.7, 0.46, -2.02);
  mainRetainingWall.castShadow = true;
  mainRetainingWall.receiveShadow = true;
  stage3Group.add(mainRetainingWall);

  // Rear sandstone feature backdrop wall with dark basalt spillway recess
  const backdropWall = new THREE.Mesh(
    new THREE.BoxGeometry(5.6, 1.85, 0.46),
    sandstoneMat,
  );
  backdropWall.position.set(2.3, 1.56, -5.85);
  backdropWall.castShadow = true;
  backdropWall.receiveShadow = true;
  stage3Group.add(backdropWall);

  // Dark basalt vertical spillway blade + stainless weir spout
  const basaltRecess = new THREE.Mesh(new THREE.BoxGeometry(1.15, 1.25, 0.12), darkBasaltMat);
  basaltRecess.position.set(2.3, 1.28, -5.58);
  stage3Group.add(basaltRecess);

  const spillwayLip = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.04, 0.24), stainlessMat);
  spillwayLip.position.set(2.3, 1.58, -5.45);
  stage3Group.add(spillwayLip);

  const spillwaySheet = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.85, 0.03), waterMat);
  spillwaySheet.position.set(2.3, 1.15, -5.36);
  stage3Group.add(spillwaySheet);

  // Quiet reflection water trough beneath the spillway
  const troughBasin = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.24, 0.9), darkBasaltMat);
  troughBasin.position.set(2.3, 0.82, -5.18);
  troughBasin.receiveShadow = true;
  stage3Group.add(troughBasin);

  const troughWater = new THREE.Mesh(new THREE.PlaneGeometry(1.88, 0.72), waterMat);
  troughWater.rotation.x = -Math.PI / 2;
  troughWater.position.set(2.3, 0.95, -5.18);
  stage3Group.add(troughWater);

  // 2. Bevelled honed limestone pool coping surround (4 raised border slabs)
  const copingH = 0.22;
  const copingY = 0.35;
  const copingN = new THREE.Mesh(new THREE.BoxGeometry(poolW + 0.42, copingH, 0.38), limestoneMat);
  copingN.position.set(poolBaseX, copingY, poolBaseZ - poolD / 2 - 0.02);
  copingN.castShadow = true;
  copingN.receiveShadow = true;
  stage3Group.add(copingN);

  const copingS = copingN.clone();
  copingS.position.z = poolBaseZ + poolD / 2 + 0.02;
  stage3Group.add(copingS);

  const copingW = new THREE.Mesh(new THREE.BoxGeometry(0.38, copingH, poolD + 0.06), limestoneMat);
  copingW.position.set(poolBaseX - poolW / 2 - 0.02, copingY, poolBaseZ);
  copingW.castShadow = true;
  copingW.receiveShadow = true;
  stage3Group.add(copingW);

  const copingE = copingW.clone();
  copingE.position.x = poolBaseX + poolW / 2 + 0.02;
  stage3Group.add(copingE);

  // Pool water surface plane (elevated cleanly above basin to prevent Z-fighting)
  const poolWaterMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(poolW - 0.38, poolD - 0.38, 24, 12),
    waterMat,
  );
  poolWaterMesh.rotation.x = -Math.PI / 2;
  poolWaterMesh.position.set(poolBaseX, 0.42, poolBaseZ);
  stage3Group.add(poolWaterMesh);

  // Stainless steel poolside entry handrail (TubeGeometry)
  const railCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(poolBaseX - poolW / 2 - 0.14, 0.45, poolBaseZ - 0.55),
    new THREE.Vector3(poolBaseX - poolW / 2 - 0.14, 1.02, poolBaseZ - 0.55),
    new THREE.Vector3(poolBaseX - poolW / 2 + 0.32, 1.02, poolBaseZ - 0.55),
    new THREE.Vector3(poolBaseX - poolW / 2 + 0.32, 0.36, poolBaseZ - 0.55),
  ]);
  const railGeo = new THREE.TubeGeometry(railCurve, 18, 0.024, 10, false);
  disposableGeometries.push(railGeo);
  const poolRail = new THREE.Mesh(railGeo, stainlessMat);
  poolRail.castShadow = true;
  stage3Group.add(poolRail);

  // 3. Elevated Australian Spotted Gum Timber Deck & Architectural Pergola (upper left)
  const timberDeck = new THREE.Mesh(new THREE.BoxGeometry(5.1, 0.14, 3.65), timberMat);
  timberDeck.position.set(-3.15, 0.79, -4.05);
  timberDeck.castShadow = true;
  timberDeck.receiveShadow = true;
  stage3Group.add(timberDeck);

  const pergola = buildArchitecturalPergola(
    timberMat,
    bronzeMat,
    lampGlowMat,
    textures.contactShadowMap,
  );
  pergola.position.set(-3.15, 0.86, -4.05);
  stage3Group.add(pergola);

  // 4. Composite Outdoor Seating & Ceramic Planter under Pergola
  const seating = buildOutdoorSeating(
    limestoneMat,
    timberMat,
    darkBasaltMat,
    linenMat,
    ceramicMat,
    textures.contactShadowMap,
  );
  seating.position.set(-3.45, 0.86, -4.35);
  stage3Group.add(seating);

  // 5. Horizontal Spotted Gum architectural privacy screen (right boundary)
  const screenGroup = new THREE.Group();
  const screenPostGeo = new THREE.BoxGeometry(0.1, 1.75, 0.1);
  for (let i = 0; i < 4; i++) {
    const sp = new THREE.Mesh(screenPostGeo, darkBasaltMat);
    sp.position.set(5.98, 0.875, -1.2 + i * 1.9);
    sp.castShadow = true;
    screenGroup.add(sp);
  }
  const screenBattenGeo = new THREE.BoxGeometry(0.045, 0.09, 5.85);
  for (let b = 0; b < 11; b++) {
    const sb = new THREE.Mesh(screenBattenGeo, timberMat);
    sb.position.set(5.92, 0.25 + b * 0.14, 1.65);
    sb.castShadow = true;
    sb.receiveShadow = true;
    screenGroup.add(sb);
  }
  stage3Group.add(screenGroup);

  // 6. Raised sandstone garden beds with prepared soil
  const bedLeft = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.42, 5.2), sandstoneMat);
  bedLeft.position.set(-4.6, 0.34, 1.6);
  bedLeft.castShadow = true;
  bedLeft.receiveShadow = true;
  stage3Group.add(bedLeft);

  const bedLeftSoil = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.08, 4.8), soilBedMat);
  bedLeftSoil.position.set(-4.6, 0.54, 1.6);
  stage3Group.add(bedLeftSoil);

  const bedFront = new THREE.Mesh(new THREE.BoxGeometry(7.2, 0.36, 1.35), sandstoneMat);
  bedFront.position.set(1.8, 0.3, 4.7);
  bedFront.castShadow = true;
  bedFront.receiveShadow = true;
  stage3Group.add(bedFront);

  const bedFrontSoil = new THREE.Mesh(new THREE.BoxGeometry(6.8, 0.08, 0.96), soilBedMat);
  bedFrontSoil.position.set(1.8, 0.47, 4.7);
  stage3Group.add(bedFrontSoil);

  // 7. Four bronze architectural garden bollard lights along circulation paths
  const bollardCoords: [number, number, number][] = [
    [-2.55, 0.24, 4.35],
    [-2.55, 0.24, 0.4],
    [-2.55, 0.24, -1.65],
    [5.25, 0.24, 3.65],
  ];
  bollardCoords.forEach(([bx, by, bz]) => {
    const bollard = buildGardenBollard(bronzeMat, lampGlowMat, textures.contactShadowMap);
    bollard.position.set(bx, by, bz);
    stage3Group.add(bollard);
  });

  // =========================================================================
  // STAGE 04 — GROW: Sculptural Multi-Part Trees & Instanced Coastal Planting
  // =========================================================================
  const stage4Group = new THREE.Group();
  root.add(stage4Group);

  // Feature sculptural trees (each is a multi-part TubeGeometry + canopy Group)
  const treeSpecs: [number, number, number, number, number][] = [
    [-4.7, 0.55, 0.2, 1.05, 111],
    [5.05, 0.72, -4.65, 1.25, 222],
    [-6.9, groundHeightAt(-6.9, -4.8), -4.8, 1.4, 333],
    [7.4, groundHeightAt(7.4, -2.1), -2.1, 1.3, 444],
    [-7.6, groundHeightAt(-7.6, 5.4), 5.4, 1.15, 555],
  ];
  treeSpecs.forEach(([tx, ty, tz, sc, sd]) => {
    const tree = buildSculpturalTree(
      barkMat,
      foliageDeepMat,
      foliageOliveMat,
      textures.contactShadowMap,
      sc,
      sd,
    );
    tree.position.set(tx, ty, tz);
    stage4Group.add(tree);
  });

  // InstancedMesh 1: Coastal Ornamental Shrubs & Clipped Westringia Mounds (46 instances)
  const randPlant = seededRand(7742);
  const shrubGeo = new THREE.IcosahedronGeometry(0.42, 1);
  disposableGeometries.push(shrubGeo);
  const shrubMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.84,
      metalness: 0.0,
    }),
  );

  const shrubPositions: [number, number, number][] = [];
  // Populate left sandstone garden bed
  for (let i = 0; i < 12; i++) {
    shrubPositions.push([
      -4.6 + (randPlant() - 0.5) * 1.5,
      0.56,
      -0.3 + (i / 11) * 4.1,
    ]);
  }
  // Populate front pool border bed
  for (let i = 0; i < 14; i++) {
    shrubPositions.push([
      -1.2 + (i / 13) * 6.0,
      0.49,
      4.7 + (randPlant() - 0.5) * 0.45,
    ]);
  }
  // Populate rear retaining wall & perimeter coastal edge
  for (let i = 0; i < 20; i++) {
    const angle = (i / 20) * Math.PI * 1.35 + Math.PI * 0.85;
    const rad = 7.4 + randPlant() * 2.6;
    const sx = Math.cos(angle) * rad;
    const sz = Math.sin(angle) * rad;
    shrubPositions.push([sx, groundHeightAt(sx, sz) + 0.1, sz]);
  }

  const shrubPalette = [0x2f493b, 0x55684d, 0x768768, 0x8ea083, 0x425b48];
  const shrubInstanced = new THREE.InstancedMesh(shrubGeo, shrubMat, shrubPositions.length);
  shrubInstanced.castShadow = true;
  shrubInstanced.receiveShadow = true;

  shrubPositions.forEach(([sx, sy, sz], i) => {
    const s = 0.72 + randPlant() * 0.45; // ±15%+ organic scale variation
    _dummy.position.set(sx, sy + 0.16 * s, sz);
    _dummy.rotation.set(randPlant() * 0.3, randPlant() * Math.PI * 2, randPlant() * 0.3);
    _dummy.scale.set(s * 1.25, s * 0.78, s * 1.15);
    _dummy.updateMatrix();
    shrubInstanced.setMatrixAt(i, _dummy.matrix);

    const hex = shrubPalette[i % shrubPalette.length];
    _color.setHex(hex).offsetHSL((randPlant() - 0.5) * 0.02, 0, (randPlant() - 0.5) * 0.06);
    shrubInstanced.setColorAt(i, _color);
  });
  shrubInstanced.instanceMatrix.needsUpdate = true;
  if (shrubInstanced.instanceColor) shrubInstanced.instanceColor.needsUpdate = true;
  shrubInstanced.computeBoundingSphere();
  stage4Group.add(shrubInstanced);

  // InstancedMesh 2: Coastal Lomandra / Ornamental Grass Tufts (96 instances)
  const grassGeo = new THREE.ConeGeometry(0.11, 0.58, 5);
  grassGeo.translate(0, 0.29, 0);
  disposableGeometries.push(grassGeo);
  const grassMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.76,
      metalness: 0.0,
    }),
  );

  const grassCount = 96;
  const grassInstanced = new THREE.InstancedMesh(grassGeo, grassMat, grassCount);
  grassInstanced.castShadow = false;
  grassInstanced.receiveShadow = true;

  const grassColors = [0x69785b, 0x7f916c, 0x9aa88a, 0x4e6346];
  for (let i = 0; i < grassCount; i++) {
    let gx = 0;
    let gy = 0;
    let gz = 0;
    if (i < 36) {
      // Front bed grasses
      gx = -1.3 + randPlant() * 6.3;
      gy = 0.48;
      gz = 4.32 + randPlant() * 0.76;
    } else if (i < 66) {
      // Left bed grasses
      gx = -5.45 + randPlant() * 1.75;
      gy = 0.55;
      gz = -0.6 + randPlant() * 4.5;
    } else {
      // Upper terrace planter strip beside retaining wall
      gx = -0.3 + randPlant() * 5.8;
      gy = 0.72;
      gz = -2.45 + (randPlant() - 0.5) * 0.45;
    }

    const s = 0.8 + randPlant() * 0.35;
    _dummy.position.set(gx, gy, gz);
    _dummy.rotation.set((randPlant() - 0.5) * 0.42, randPlant() * Math.PI * 2, (randPlant() - 0.5) * 0.42);
    _dummy.scale.set(s, s * (0.85 + randPlant() * 0.35), s);
    _dummy.updateMatrix();
    grassInstanced.setMatrixAt(i, _dummy.matrix);

    _color.setHex(grassColors[i % grassColors.length]);
    grassInstanced.setColorAt(i, _color);
  }
  grassInstanced.instanceMatrix.needsUpdate = true;
  if (grassInstanced.instanceColor) grassInstanced.instanceColor.needsUpdate = true;
  grassInstanced.computeBoundingSphere();
  stage4Group.add(grassInstanced);

  // Small potted olive shrub in the ceramic planter under pergola
  const potShrub = new THREE.Mesh(new THREE.DodecahedronGeometry(0.28, 1), foliageOliveMat);
  potShrub.position.set(-1.53, 1.54, -4.3);
  potShrub.scale.set(1.0, 1.25, 1.0);
  potShrub.castShadow = true;
  stage4Group.add(potShrub);

  // =========================================================================
  // Smooth Exponential-Damping Stage Transition Controller
  // =========================================================================
  const stageFactors = [1, 1, 1, 1];
  const stageGroups = [stage1Group, stage2Group, stage3Group, stage4Group];

  function update(targetStage: number, dt: number, elapsed: number): boolean {
    const safeDt = Math.min(dt, 0.08);
    let moving = false;

    for (let i = 1; i < stageGroups.length; i++) {
      const goal = targetStage >= i ? 1 : 0;
      const prev = stageFactors[i];
      const next = THREE.MathUtils.damp(prev, goal, 6.5, safeDt);
      stageFactors[i] = Math.abs(next - goal) < 0.002 ? goal : next;

      if (stageFactors[i] !== goal) {
        moving = true;
      }

      const g = stageGroups[i];
      const f = stageFactors[i];
      g.visible = f > 0.01;
      const scaleY = Math.max(0.001, f);
      g.scale.set(1, scaleY, 1);
      g.position.y = (1 - f) * -0.35;
    }

    // Subtle contour visibility strongest in Stage 01 Understand
    const targetContourOpacity = targetStage === 0 ? 0.62 : targetStage === 1 ? 0.25 : 0.08;
    contourMat.opacity = THREE.MathUtils.damp(contourMat.opacity, targetContourOpacity, 5, safeDt);

    // Subtle animated water texture scroll when pool is visible
    if (stageFactors[2] > 0.1) {
      textures.waterBump.offset.x = (elapsed * 0.025) % 1;
      textures.waterBump.offset.y = (elapsed * 0.018) % 1;
    }

    return moving;
  }

  function dispose() {
    root.traverse((obj) => {
      if (obj instanceof THREE.Mesh) {
        obj.geometry.dispose();
      }
    });
    disposableGeometries.forEach((g) => g.dispose());
    disposableMaterials.forEach((m) => m.dispose());
  }

  return { root, update, dispose };
}
