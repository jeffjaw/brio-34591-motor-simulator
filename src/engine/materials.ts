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

let cachedAbsGrainBump: THREE.CanvasTexture | null = null;

/** Very fine satin injection-molded ABS micro-grain bump texture for realistic toy plastic */
export function getAbsGrainBumpTexture(): THREE.CanvasTexture {
  if (cachedAbsGrainBump) return cachedAbsGrainBump;
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const rand = mulberry32(4591);

  ctx.fillStyle = '#808080';
  ctx.fillRect(0, 0, size, size);

  for (let i = 0; i < 8500; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const v = Math.floor(114 + rand() * 28);
    ctx.fillStyle = `rgb(${v},${v},${v})`;
    ctx.fillRect(x, y, 1.5, 1.5);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 3);
  cachedAbsGrainBump = tex;
  return tex;
}

/**
 * High-accuracy BRIO 34591 Motor side graphic decal matching the real toy:
 * Seamless Nordic cerulean blue base, white slatted cooling-grille motif with central
 * white lightning emblem, crisp white rounded badge with blue "BRIO." wordmark,
 * and subtle white circular accent around the drive shaft bore.
 */
export function getMotorSideDecalTexture(): THREE.CanvasTexture {
  if (cachedMotorDecal) return cachedMotorDecal;
  const w = 1024;
  const h = 768;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  // Helper for rounded rect
  const roundRect = (x: number, y: number, rw: number, rh: number, rad: number) => {
    ctx.beginPath();
    ctx.moveTo(x + rad, y);
    ctx.lineTo(x + rw - rad, y);
    ctx.quadraticCurveTo(x + rw, y, x + rw, y + rad);
    ctx.lineTo(x + rw, y + rh - rad);
    ctx.quadraticCurveTo(x + rw, y + rh, x + rw - rad, y + rh);
    ctx.lineTo(x + rad, y + rh);
    ctx.quadraticCurveTo(x, y + rh, x, y + rh - rad);
    ctx.lineTo(x, y + rad);
    ctx.quadraticCurveTo(x, y, x + rad, y);
    ctx.closePath();
  };

  // Seamless BRIO Nordic cerulean blue base matching motorBlue
  ctx.fillStyle = '#1E73B5';
  ctx.fillRect(0, 0, w, h);

  // Subtle recessed inner panel frame border
  roundRect(14, 14, w - 28, h - 28, 32);
  ctx.strokeStyle = 'rgba(10, 48, 82, 0.34)';
  ctx.lineWidth = 10;
  ctx.stroke();

  // --- LEFT-UPPER: Iconic white rounded-rect slatted cooling grille + center Lightning emblem ---
  const gx = 52;
  const gy = 62;
  const gw = 532;
  const gh = 368;
  roundRect(gx, gy, gw, gh, 36);
  ctx.strokeStyle = '#F7FAFD';
  ctx.lineWidth = 13;
  ctx.stroke();

  const cx = gx + gw / 2;
  const cy = gy + gh / 2;
  const rows = 9;
  const rowGap = (gh - 66) / (rows - 1);
  ctx.fillStyle = '#F7FAFD';

  for (let i = 0; i < rows; i++) {
    const ry = gy + 33 + i * rowGap;
    const dy = Math.abs(ry - cy);
    const circleClear = dy < 134 ? Math.sqrt(Math.max(0, 134 * 134 - dy * dy)) : 0;

    const leftEnd = cx - circleClear - 20;
    if (leftEnd > gx + 30) {
      roundRect(gx + 28, ry - 7, leftEnd - (gx + 28), 14, 7);
      ctx.fill();
    }
    const rightStart = cx + circleClear + 20;
    if (gx + gw - 30 > rightStart) {
      roundRect(rightStart, ry - 7, gx + gw - 28 - rightStart, 14, 7);
      ctx.fill();
    }
  }

  // Central white ring & bold lightning bolt icon
  ctx.beginPath();
  ctx.arc(cx, cy, 118, 0, Math.PI * 2);
  ctx.fillStyle = '#F7FAFD';
  ctx.fill();

  ctx.beginPath();
  ctx.arc(cx, cy, 94, 0, Math.PI * 2);
  ctx.fillStyle = '#1E73B5';
  ctx.fill();

  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.moveTo(cx + 15, cy - 64);
  ctx.lineTo(cx - 36, cy + 8);
  ctx.lineTo(cx - 4, cy + 8);
  ctx.lineTo(cx - 19, cy + 64);
  ctx.lineTo(cx + 38, cy - 9);
  ctx.lineTo(cx + 4, cy - 9);
  ctx.closePath();
  ctx.fill();

  // --- LOWER-LEFT: Solid WHITE rounded badge with bold BRIO-blue "BRIO." wordmark ---
  const bx = 52;
  const by = 486;
  const bw = 472;
  const bh = 212;
  roundRect(bx, by, bw, bh, 30);
  ctx.fillStyle = '#F7FAFD';
  ctx.fill();

  ctx.fillStyle = '#1B6CAE';
  ctx.font = '800 124px "Plus Jakarta Sans", "Arial Black", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('BRIO.', bx + bw / 2, by + bh / 2 + 5);

  // --- RIGHT-CENTER: Crisp white circular printed collar around drive-axle bore (u=0.703, v=0.50 -> 720, 384) ---
  const ax = 720;
  const ay = 384;
  ctx.beginPath();
  ctx.arc(ax, ay, 148, 0, Math.PI * 2);
  ctx.strokeStyle = '#F7FAFD';
  ctx.lineWidth = 22;
  ctx.stroke();

  // Subtle molded vent accent bars above & below the axle collar
  ctx.fillStyle = 'rgba(247, 250, 253, 0.32)';
  for (let i = 0; i < 3; i++) {
    roundRect(632, 82 + i * 38, 290, 14, 7);
    ctx.fill();
    roundRect(632, 610 + i * 38, 290, 14, 7);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  cachedMotorDecal = tex;
  return tex;
}

let cachedMotorBackDecal: THREE.CanvasTexture | null = null;

/**
 * Authentic BRIO 34591 Motor BACK face texture (matching motor_zoom_3.jpg):
 * White printed axle collar on the left (u=0.297 -> x=304, y=384) and the iconic
 * white rectangular BRIO battery/specification label on the right half.
 */
export function getMotorBackDecalTexture(): THREE.CanvasTexture {
  if (cachedMotorBackDecal) return cachedMotorBackDecal;
  const w = 1024;
  const h = 768;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  const roundRect = (x: number, y: number, rw: number, rh: number, rad: number) => {
    ctx.beginPath();
    ctx.moveTo(x + rad, y);
    ctx.lineTo(x + rw - rad, y);
    ctx.quadraticCurveTo(x + rw, y, x + rw, y + rad);
    ctx.lineTo(x + rw, y + rh - rad);
    ctx.quadraticCurveTo(x + rw, y + rh, x + rw - rad, y + rh);
    ctx.lineTo(x + rad, y + rh);
    ctx.quadraticCurveTo(x, y + rh, x, y + rh - rad);
    ctx.lineTo(x, y + rad);
    ctx.quadraticCurveTo(x, y, x + rad, y);
    ctx.closePath();
  };

  ctx.fillStyle = '#1E73B5';
  ctx.fillRect(0, 0, w, h);

  roundRect(14, 14, w - 28, h - 28, 32);
  ctx.strokeStyle = 'rgba(10, 48, 82, 0.34)';
  ctx.lineWidth = 10;
  ctx.stroke();

  // Left-center white axle collar (u=0.297, v=0.50 -> x=304, y=384)
  ctx.beginPath();
  ctx.arc(304, 384, 148, 0, Math.PI * 2);
  ctx.strokeStyle = '#F7FAFD';
  ctx.lineWidth = 22;
  ctx.stroke();

  // Right-side authentic white rectangular spec & battery hatch label
  const lx = 488;
  const ly = 72;
  const lw = 472;
  const lh = 624;
  roundRect(lx, ly, lw, lh, 28);
  ctx.fillStyle = '#F4F7FA';
  ctx.fill();

  // Header BRIO. text on spec label
  ctx.fillStyle = '#1E293B';
  ctx.font = '800 68px "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('BRIO.', lx + lw / 2, ly + 84);

  // Model & battery spec lines
  ctx.fillStyle = '#475569';
  ctx.font = '700 34px "JetBrains Mono", monospace';
  ctx.fillText('34591 · 2×AAA 1.5V', lx + lw / 2, ly + 156);

  // Subtle printed fine-print specification bars
  ctx.fillStyle = '#94A3B8';
  for (let i = 0; i < 8; i++) {
    const bw = i % 3 === 2 ? lw - 120 : lw - 68;
    roundRect(lx + 34, ly + 218 + i * 38, bw, 14, 7);
    ctx.fill();
  }

  // Bottom CE & recycling badge icons
  ctx.fillStyle = '#334155';
  ctx.font = '800 44px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('CE   3+', lx + lw / 2, ly + 566);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  cachedMotorBackDecal = tex;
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
  motorBackDecalPlate: THREE.MeshPhysicalMaterial;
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
  const motorBackDecal = getMotorBackDecalTexture();
  const absGrain = getAbsGrainBumpTexture();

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
      color: new THREE.Color('#1E73B5'),
      bumpMap: absGrain,
      bumpScale: 0.0045,
      roughness: 0.34,
      metalness: 0.02,
      clearcoat: 0.42,
      clearcoatRoughness: 0.28,
      envMapIntensity: 1.08,
    }),
    motorSlate: new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#164E7C'),
      bumpMap: absGrain,
      bumpScale: 0.004,
      roughness: 0.44,
      metalness: 0.04,
      clearcoat: 0.22,
      clearcoatRoughness: 0.36,
    }),
    motorDecalPlate: new THREE.MeshPhysicalMaterial({
      map: motorDecal,
      bumpMap: absGrain,
      bumpScale: 0.003,
      roughness: 0.3,
      metalness: 0.02,
      clearcoat: 0.42,
      clearcoatRoughness: 0.26,
      envMapIntensity: 1.05,
    }),
    motorBackDecalPlate: new THREE.MeshPhysicalMaterial({
      map: motorBackDecal,
      bumpMap: absGrain,
      bumpScale: 0.003,
      roughness: 0.34,
      metalness: 0.02,
      clearcoat: 0.32,
      clearcoatRoughness: 0.3,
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
