import * as THREE from 'three';

let cachedWoodTexture: THREE.CanvasTexture | null = null;

/** Generates a warm European beechwood procedural grain texture */
export function getBeechwoodTexture(): THREE.CanvasTexture {
  if (cachedWoodTexture) return cachedWoodTexture;

  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    // Warm honey-birch base
    ctx.fillStyle = '#DFBA88';
    ctx.fillRect(0, 0, 512, 256);

    // Soft longitudinal grain bands
    for (let y = 0; y < 256; y += 2) {
      const wave = Math.sin(y * 0.08) * 0.5 + 0.5;
      const alpha = 0.04 + wave * 0.06;
      ctx.fillStyle = y % 4 === 0 ? `rgba(168, 114, 58, ${alpha})` : `rgba(246, 226, 192, ${alpha * 0.7})`;
      ctx.fillRect(0, y, 512, 2);
    }

    // Fine beechwood flecks (characteristic medullary rays)
    for (let i = 0; i < 420; i++) {
      const x = (i * 73) % 512;
      const y = (i * 37) % 256;
      const w = 10 + (i % 24);
      ctx.fillStyle = i % 3 === 0 ? 'rgba(155, 102, 50, 0.14)' : 'rgba(182, 130, 74, 0.11)';
      ctx.fillRect(x, y, w, 1.6);
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  cachedWoodTexture = tex;
  return tex;
}

export interface BrioMaterials {
  wood: THREE.MeshStandardMaterial;
  woodDark: THREE.MeshStandardMaterial;
  holeInterior: THREE.MeshStandardMaterial;
  motorBlue: THREE.MeshStandardMaterial;
  motorSlate: THREE.MeshStandardMaterial;
  motorButtonWhite: THREE.MeshStandardMaterial;
  motorButtonActive: THREE.MeshStandardMaterial;
  axleBlue: THREE.MeshStandardMaterial;
  whitePlastic: THREE.MeshStandardMaterial;
  rubberTire: THREE.MeshStandardMaterial;
  greenPlastic: THREE.MeshStandardMaterial;
  yellowPlastic: THREE.MeshStandardMaterial;
  blackPlastic: THREE.MeshStandardMaterial;
  greyPlastic: THREE.MeshStandardMaterial;
  pinkCap: THREE.MeshPhysicalMaterial;
  greenCap: THREE.MeshPhysicalMaterial;
  ringPink: THREE.MeshStandardMaterial;
  ringYellow: THREE.MeshStandardMaterial;
  ringBlue: THREE.MeshStandardMaterial;
  ringWhite: THREE.MeshStandardMaterial;
  ringBlack: THREE.MeshStandardMaterial;
}

let sharedMaterials: BrioMaterials | null = null;

export function getBrioMaterials(): BrioMaterials {
  if (sharedMaterials) return sharedMaterials;

  const woodTex = getBeechwoodTexture();

  sharedMaterials = {
    wood: new THREE.MeshStandardMaterial({
      map: woodTex,
      color: new THREE.Color('#F2DEC0'),
      roughness: 0.56,
      metalness: 0.02,
    }),
    woodDark: new THREE.MeshStandardMaterial({
      map: woodTex,
      color: new THREE.Color('#E3C396'),
      roughness: 0.6,
      metalness: 0.02,
    }),
    holeInterior: new THREE.MeshStandardMaterial({
      color: new THREE.Color('#5A3E24'),
      roughness: 0.85,
      metalness: 0.0,
    }),
    motorBlue: new THREE.MeshStandardMaterial({
      color: new THREE.Color('#1B6CA8'),
      roughness: 0.34,
      metalness: 0.06,
    }),
    motorSlate: new THREE.MeshStandardMaterial({
      color: new THREE.Color('#273B4F'),
      roughness: 0.48,
      metalness: 0.08,
    }),
    motorButtonWhite: new THREE.MeshStandardMaterial({
      color: new THREE.Color('#F4F6F8'),
      roughness: 0.32,
      metalness: 0.02,
    }),
    motorButtonActive: new THREE.MeshStandardMaterial({
      color: new THREE.Color('#FFF8D6'),
      emissive: new THREE.Color('#F59E0B'),
      emissiveIntensity: 0.55,
      roughness: 0.25,
    }),
    axleBlue: new THREE.MeshStandardMaterial({
      color: new THREE.Color('#2782C4'),
      roughness: 0.28,
      metalness: 0.12,
    }),
    whitePlastic: new THREE.MeshStandardMaterial({
      color: new THREE.Color('#F3F5F8'),
      roughness: 0.35,
      metalness: 0.02,
    }),
    rubberTire: new THREE.MeshStandardMaterial({
      color: new THREE.Color('#23272D'),
      roughness: 0.86,
      metalness: 0.03,
    }),
    greenPlastic: new THREE.MeshStandardMaterial({
      color: new THREE.Color('#3FA34D'),
      roughness: 0.32,
      metalness: 0.04,
    }),
    yellowPlastic: new THREE.MeshStandardMaterial({
      color: new THREE.Color('#F5C116'),
      roughness: 0.3,
      metalness: 0.04,
    }),
    blackPlastic: new THREE.MeshStandardMaterial({
      color: new THREE.Color('#292E35'),
      roughness: 0.42,
      metalness: 0.06,
    }),
    greyPlastic: new THREE.MeshStandardMaterial({
      color: new THREE.Color('#7A828C'),
      roughness: 0.42,
      metalness: 0.14,
    }),
    pinkCap: new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#F23A82'),
      roughness: 0.16,
      metalness: 0.0,
      transparent: true,
      opacity: 0.86,
      clearcoat: 0.9,
      clearcoatRoughness: 0.12,
    }),
    greenCap: new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#64CC3E'),
      roughness: 0.16,
      metalness: 0.0,
      transparent: true,
      opacity: 0.86,
      clearcoat: 0.9,
      clearcoatRoughness: 0.12,
    }),
    ringPink: new THREE.MeshStandardMaterial({
      color: new THREE.Color('#EE4689'),
      roughness: 0.34,
      metalness: 0.02,
    }),
    ringYellow: new THREE.MeshStandardMaterial({
      color: new THREE.Color('#F5C418'),
      roughness: 0.34,
      metalness: 0.02,
    }),
    ringBlue: new THREE.MeshStandardMaterial({
      color: new THREE.Color('#2478B8'),
      roughness: 0.34,
      metalness: 0.02,
    }),
    ringWhite: new THREE.MeshStandardMaterial({
      color: new THREE.Color('#F1F4F7'),
      roughness: 0.36,
      metalness: 0.02,
    }),
    ringBlack: new THREE.MeshStandardMaterial({
      color: new THREE.Color('#24292F'),
      roughness: 0.45,
      metalness: 0.04,
    }),
  };

  return sharedMaterials;
}
