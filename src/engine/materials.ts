import * as THREE from 'three';

interface WoodTextureSet {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
}

let cachedWoodSet: WoodTextureSet | null = null;
let cachedRubberBump: THREE.CanvasTexture | null = null;
let cachedMotorDecal: THREE.CanvasTexture | null = null;
let cachedTableWood: THREE.CanvasTexture | null = null;

/** Deterministic pseudo-random helper so procedural textures look organic yet consistent */
function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Generates high-resolution European Beechwood PBR texture set
 * (Albedo + Bump + Roughness) with signature BRIO beechwood medullary ray flecks.
 */
export function getBeechwoodTextures(): WoodTextureSet {
  if (cachedWoodSet) return cachedWoodSet;

  const w = 1024;
  const h = 512;
  const rand = mulberry32(34591);

  const albedoCanvas = document.createElement('canvas');
  albedoCanvas.width = w;
  albedoCanvas.height = h;
  const ctx = albedoCanvas.getContext('2d')!;

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = w;
  bumpCanvas.height = h;
  const bCtx = bumpCanvas.getContext('2d')!;

  const roughCanvas = document.createElement('canvas');
  roughCanvas.width = w;
  roughCanvas.height = h;
  const rCtx = roughCanvas.getContext('2d')!;

  // 1. Warm pinkish-blonde European beechwood base gradient
  const baseGrad = ctx.createLinearGradient(0, 0, 0, h);
  baseGrad.addColorStop(0, '#E6C296');
  baseGrad.addColorStop(0.32, '#DFB687');
  baseGrad.addColorStop(0.66, '#E8C59A');
  baseGrad.addColorStop(1, '#DCB180');
  ctx.fillStyle = baseGrad;
  ctx.fillRect(0, 0, w, h);

  bCtx.fillStyle = '#808080';
  bCtx.fillRect(0, 0, w, h);

  rCtx.fillStyle = '#9E9E9E'; // ~0.62 roughness base
  rCtx.fillRect(0, 0, w, h);

  // 2. Soft organic growth-ring cathedral/longitudinal grain bands
  for (let y = 0; y < h; y += 2) {
    const wave1 = Math.sin(y * 0.042 + 0.8);
    const wave2 = Math.sin(y * 0.13 + 2.1) * 0.45;
    const v = (wave1 + wave2) * 0.5;

    if (v > 0) {
      ctx.fillStyle = `rgba(176, 118, 66, ${0.03 + v * 0.075})`;
      bCtx.fillStyle = `rgba(110, 110, 110, ${0.15 + v * 0.25})`;
      rCtx.fillStyle = `rgba(182, 182, 182, ${0.12 + v * 0.18})`;
    } else {
      ctx.fillStyle = `rgba(252, 232, 202, ${0.03 + -v * 0.06})`;
      bCtx.fillStyle = `rgba(148, 148, 148, ${0.12 + -v * 0.2})`;
      rCtx.fillStyle = `rgba(135, 135, 135, ${0.1 + -v * 0.15})`;
    }
    ctx.fillRect(0, y, w, 2);
    bCtx.fillRect(0, y, w, 2);
    rCtx.fillRect(0, y, w, 2);
  }

  // 3. Fine longitudinal wood fiber streaks
  for (let i = 0; i < 650; i++) {
    const x = rand() * w;
    const y = rand() * h;
    const len = 45 + rand() * 190;
    const thickness = 0.8 + rand() * 1.6;
    const dark = rand() > 0.38;

    ctx.fillStyle = dark
      ? `rgba(150, 96, 52, ${0.04 + rand() * 0.07})`
      : `rgba(255, 240, 214, ${0.04 + rand() * 0.06})`;
    ctx.fillRect(x, y, len, thickness);

    bCtx.fillStyle = dark ? 'rgba(95,95,95,0.22)' : 'rgba(155,155,155,0.18)';
    bCtx.fillRect(x, y, len, thickness);
  }

  // 4. Characteristic European Beechwood medullary ray flecks (tiny darker reddish-tan dashes)
  for (let i = 0; i < 1600; i++) {
    const x = rand() * w;
    const y = rand() * h;
    const fw = 6 + rand() * 16;
    const fh = 1.2 + rand() * 1.9;
    const alpha = 0.12 + rand() * 0.22;

    ctx.fillStyle = `rgba(142, 84, 42, ${alpha})`;
    ctx.beginPath();
    ctx.ellipse(x, y, fw * 0.5, fh * 0.5, (rand() - 0.5) * 0.08, 0, Math.PI * 2);
    ctx.fill();

    // Subtle pore indent on bump & rougher pore in roughnessMap
    bCtx.fillStyle = `rgba(62, 62, 62, ${alpha * 0.9})`;
    bCtx.fillRect(x - fw * 0.4, y - fh * 0.4, fw * 0.8, fh * 0.8);

    rCtx.fillStyle = `rgba(215, 215, 215, ${alpha * 0.8})`;
    rCtx.fillRect(x - fw * 0.4, y - fh * 0.4, fw * 0.8, fh * 0.8);
  }

  const configure = (canvas: HTMLCanvasElement, isSRGB: boolean) => {
    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.anisotropy = 8;
    if (isSRGB) tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  };

  cachedWoodSet = {
    map: configure(albedoCanvas, true),
    bumpMap: configure(bumpCanvas, false),
    roughnessMap: configure(roughCanvas, false),
  };
  return cachedWoodSet;
}

/** Fine vulcanized rubber micro-pebble bump texture for realistic matte BRIO tires */
export function getRubberBumpTexture(): THREE.CanvasTexture {
  if (cachedRubberBump) return cachedRubberBump;
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const rand = mulberry32(9901);

  ctx.fillStyle = '#808080';
  ctx.fillRect(0, 0, size, size);

  for (let i = 0; i < 6000; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const v = Math.floor(95 + rand() * 70);
    ctx.fillStyle = `rgb(${v},${v},${v})`;
    ctx.fillRect(x, y, 2, 2);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(6, 2);
  cachedRubberBump = tex;
  return tex;
}

/** Authentic BRIO 34591 Motor side panel decal (Lightning icon + BRIO. wordmark + molded grooves) */
export function getMotorSideDecalTexture(): THREE.CanvasTexture {
  if (cachedMotorDecal) return cachedMotorDecal;
  const w = 512;
  const h = 256;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  // Deep slate-blue recessed plate background
  const grad = ctx.createLinearGradient(0, 0, 0, h);
  grad.addColorStop(0, '#195E92');
  grad.addColorStop(1, '#134974');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  // Molded subtle border recess
  ctx.strokeStyle = 'rgba(255,255,255,0.22)';
  ctx.lineWidth = 8;
  ctx.strokeRect(14, 14, w - 28, h - 28);

  // Subtle horizontal vent / molding ribs on left side
  ctx.fillStyle = 'rgba(9, 34, 54, 0.32)';
  for (let i = 0; i < 5; i++) {
    ctx.fillRect(36, 42 + i * 36, 130, 14);
  }

  // White BRIO. wordmark on left-bottom
  ctx.fillStyle = '#F7FAFC';
  ctx.font = '800 50px "Plus Jakarta Sans", sans-serif';
  ctx.textBaseline = 'middle';
  ctx.fillText('BRIO.', 38, 128);

  // Lightning circle badge on right side
  const cx = 370;
  const cy = 128;
  ctx.beginPath();
  ctx.arc(cx, cy, 74, 0, Math.PI * 2);
  ctx.fillStyle = '#F6F9FC';
  ctx.fill();

  ctx.beginPath();
  ctx.arc(cx, cy, 60, 0, Math.PI * 2);
  ctx.fillStyle = '#18629B';
  ctx.fill();

  // Crisp white lightning bolt
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.moveTo(cx + 10, cy - 42);
  ctx.lineTo(cx - 22, cy + 4);
  ctx.lineTo(cx - 2, cy + 4);
  ctx.lineTo(cx - 12, cy + 42);
  ctx.lineTo(cx + 24, cy - 6);
  ctx.lineTo(cx + 2, cy - 6);
  ctx.closePath();
  ctx.fill();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  cachedMotorDecal = tex;
  return tex;
}

/** Warm Scandinavian oak plank texture for optional wood-table surface mode */
export function getOakTableTexture(): THREE.CanvasTexture {
  if (cachedTableWood) return cachedTableWood;
  const w = 1024;
  const h = 1024;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;
  const rand = mulberry32(7712);

  ctx.fillStyle = '#D9BE9B';
  ctx.fillRect(0, 0, w, h);

  // 6 broad oak planks
  const plankH = h / 6;
  const tones = ['#D8BC98', '#DFC5A2', '#D4B68F', '#DCBF9A', '#D2B48D', '#DEC39E'];
  for (let p = 0; p < 6; p++) {
    const py = p * plankH;
    ctx.fillStyle = tones[p];
    ctx.fillRect(0, py, w, plankH);

    // Grain waves within plank
    for (let y = 0; y < plankH; y += 2) {
      const wave = Math.sin((y + p * 37) * 0.09) * 0.5 + 0.5;
      ctx.fillStyle = `rgba(130, 88, 48, ${0.03 + wave * 0.055})`;
      ctx.fillRect(0, py + y, w, 2);
    }

    // Subtle plank seam
    ctx.fillStyle = 'rgba(92, 62, 34, 0.24)';
    ctx.fillRect(0, py, w, 2);
  }

  for (let i = 0; i < 900; i++) {
    const x = rand() * w;
    const y = rand() * h;
    ctx.fillStyle = `rgba(122, 82, 42, ${0.04 + rand() * 0.07})`;
    ctx.fillRect(x, y, 30 + rand() * 110, 1.5);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2.5, 2.5);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  cachedTableWood = tex;
  return tex;
}

export interface BrioMaterials {
  wood: THREE.MeshPhysicalMaterial;
  woodDark: THREE.MeshPhysicalMaterial;
  holeInterior: THREE.MeshStandardMaterial;
  motorBlue: THREE.MeshPhysicalMaterial;
  motorSlate: THREE.MeshPhysicalMaterial;
  motorDecalPlate: THREE.MeshPhysicalMaterial;
  motorButtonWhite: THREE.MeshPhysicalMaterial;
  motorButtonActive: THREE.MeshPhysicalMaterial;
  axleBlue: THREE.MeshPhysicalMaterial;
  whitePlastic: THREE.MeshPhysicalMaterial;
  rubberTire: THREE.MeshStandardMaterial;
  greenPlastic: THREE.MeshPhysicalMaterial;
  yellowPlastic: THREE.MeshPhysicalMaterial;
  blackPlastic: THREE.MeshPhysicalMaterial;
  greyPlastic: THREE.MeshPhysicalMaterial;
  pinkCap: THREE.MeshPhysicalMaterial;
  greenCap: THREE.MeshPhysicalMaterial;
  ringPink: THREE.MeshPhysicalMaterial;
  ringYellow: THREE.MeshPhysicalMaterial;
  ringBlue: THREE.MeshPhysicalMaterial;
  ringWhite: THREE.MeshPhysicalMaterial;
  ringBlack: THREE.MeshPhysicalMaterial;
}

let sharedMaterials: BrioMaterials | null = null;

export function getBrioMaterials(): BrioMaterials {
  if (sharedMaterials) return sharedMaterials;

  const woodTex = getBeechwoodTextures();
  const rubberBump = getRubberBumpTexture();
  const motorDecal = getMotorSideDecalTexture();

  sharedMaterials = {
    wood: new THREE.MeshPhysicalMaterial({
      map: woodTex.map,
      bumpMap: woodTex.bumpMap,
      bumpScale: 0.016,
      roughnessMap: woodTex.roughnessMap,
      color: new THREE.Color('#F5E2C8'),
      roughness: 0.62,
      metalness: 0.0,
      clearcoat: 0.14, // subtle satin wooden toy lacquer
      clearcoatRoughness: 0.52,
      envMapIntensity: 0.85,
    }),
    woodDark: new THREE.MeshPhysicalMaterial({
      map: woodTex.map,
      bumpMap: woodTex.bumpMap,
      bumpScale: 0.018,
      roughnessMap: woodTex.roughnessMap,
      color: new THREE.Color('#E8CCA5'),
      roughness: 0.64,
      metalness: 0.0,
      clearcoat: 0.12,
      clearcoatRoughness: 0.54,
      envMapIntensity: 0.82,
    }),
    holeInterior: new THREE.MeshStandardMaterial({
      color: new THREE.Color('#5C3E24'),
      roughness: 0.92,
      metalness: 0.0,
    }),
    motorBlue: new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#1668A6'),
      roughness: 0.28,
      metalness: 0.03,
      clearcoat: 0.55,
      clearcoatRoughness: 0.22,
      envMapIntensity: 1.15,
    }),
    motorSlate: new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#223548'),
      roughness: 0.42,
      metalness: 0.06,
      clearcoat: 0.25,
      clearcoatRoughness: 0.35,
    }),
    motorDecalPlate: new THREE.MeshPhysicalMaterial({
      map: motorDecal,
      roughness: 0.26,
      metalness: 0.02,
      clearcoat: 0.5,
      clearcoatRoughness: 0.22,
      envMapIntensity: 1.0,
    }),
    motorButtonWhite: new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#F6F7F5'),
      roughness: 0.28,
      metalness: 0.0,
      clearcoat: 0.4,
      clearcoatRoughness: 0.24,
    }),
    motorButtonActive: new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#FFF9DF'),
      emissive: new THREE.Color('#F59E0B'),
      emissiveIntensity: 0.65,
      roughness: 0.2,
      clearcoat: 0.6,
    }),
    axleBlue: new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#1E78BD'),
      roughness: 0.24,
      metalness: 0.08,
      clearcoat: 0.52,
      clearcoatRoughness: 0.2,
      envMapIntensity: 1.15,
    }),
    whitePlastic: new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#F5F4EF'), // warm injection-molded ivory-white ABS
      roughness: 0.28,
      metalness: 0.0,
      clearcoat: 0.42,
      clearcoatRoughness: 0.22,
      envMapIntensity: 1.0,
    }),
    rubberTire: new THREE.MeshStandardMaterial({
      color: new THREE.Color('#1F2227'),
      bumpMap: rubberBump,
      bumpScale: 0.016,
      roughness: 0.88,
      metalness: 0.02,
      envMapIntensity: 0.45,
    }),
    greenPlastic: new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#359C43'),
      roughness: 0.26,
      metalness: 0.02,
      clearcoat: 0.52,
      clearcoatRoughness: 0.2,
      envMapIntensity: 1.1,
    }),
    yellowPlastic: new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#F5BC0C'),
      roughness: 0.24,
      metalness: 0.02,
      clearcoat: 0.55,
      clearcoatRoughness: 0.18,
      envMapIntensity: 1.15,
    }),
    blackPlastic: new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#23282E'),
      roughness: 0.34,
      metalness: 0.04,
      clearcoat: 0.36,
      clearcoatRoughness: 0.26,
      envMapIntensity: 0.95,
    }),
    greyPlastic: new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#7C848E'),
      roughness: 0.34,
      metalness: 0.16,
      clearcoat: 0.34,
      clearcoatRoughness: 0.28,
      envMapIntensity: 1.05,
    }),
    pinkCap: new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#F62A7E'),
      attenuationColor: new THREE.Color('#FF1E76'),
      attenuationDistance: 1.2,
      roughness: 0.08,
      metalness: 0.0,
      transmission: 0.46,
      thickness: 0.75,
      ior: 1.49,
      transparent: true,
      opacity: 0.92,
      clearcoat: 1.0,
      clearcoatRoughness: 0.06,
      envMapIntensity: 1.45,
    }),
    greenCap: new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#58CC34'),
      attenuationColor: new THREE.Color('#47D622'),
      attenuationDistance: 1.2,
      roughness: 0.08,
      metalness: 0.0,
      transmission: 0.46,
      thickness: 0.75,
      ior: 1.49,
      transparent: true,
      opacity: 0.92,
      clearcoat: 1.0,
      clearcoatRoughness: 0.06,
      envMapIntensity: 1.45,
    }),
    ringPink: new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#EE4287'),
      roughness: 0.26,
      clearcoat: 0.48,
      clearcoatRoughness: 0.22,
    }),
    ringYellow: new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#F5C114'),
      roughness: 0.26,
      clearcoat: 0.48,
      clearcoatRoughness: 0.22,
    }),
    ringBlue: new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#2075B6'),
      roughness: 0.26,
      clearcoat: 0.48,
      clearcoatRoughness: 0.22,
    }),
    ringWhite: new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#F3F3EE'),
      roughness: 0.28,
      clearcoat: 0.42,
      clearcoatRoughness: 0.24,
    }),
    ringBlack: new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#24292F'),
      roughness: 0.36,
      clearcoat: 0.32,
      clearcoatRoughness: 0.28,
    }),
  };

  return sharedMaterials;
}
