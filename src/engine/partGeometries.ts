import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { getBrioMaterials } from './materials';

/**
 * Helper to create a realistic rounded pill-shaped extruded strip with real circular holes,
 * smooth sanded/molded chamfers, and optional dark wooden bore interiors or raised plastic collars.
 * Aligned along the X axis, hole axis along Z. 1 hole pitch = 1.0 unit.
 */
function createPerforatedStrip(
  holeCount: number,
  width: number,
  thickness: number,
  holeRadius: number,
  material: THREE.Material,
  kind: 'wood' | 'plastic'
): THREE.Group {
  const mats = getBrioMaterials();
  const group = new THREE.Group();
  const halfLen = ((holeCount - 1) * 1.0) / 2;
  const r = width / 2;

  const shape = new THREE.Shape();
  shape.absarc(-halfLen, 0, r, Math.PI / 2, (3 * Math.PI) / 2, false);
  shape.lineTo(halfLen, -r);
  shape.absarc(halfLen, 0, r, -Math.PI / 2, Math.PI / 2, false);
  shape.lineTo(-halfLen, r);

  for (let i = 0; i < holeCount; i++) {
    const cx = -halfLen + i * 1.0;
    const hole = new THREE.Path();
    hole.absarc(cx, 0, holeRadius, 0, Math.PI * 2, true);
    shape.holes.push(hole);
  }

  const extrudeGeo = new THREE.ExtrudeGeometry(shape, {
    depth: thickness,
    bevelEnabled: true,
    bevelThickness: Math.min(0.06, thickness * 0.2),
    bevelSize: 0.048,
    bevelSegments: 4,
    curveSegments: 26,
  });
  extrudeGeo.translate(0, 0, -thickness / 2);

  // Normalize UVs so beechwood grain flows evenly along the strip without stretching
  const uv = extrudeGeo.attributes.uv;
  if (uv) {
    for (let i = 0; i < uv.count; i++) {
      uv.setXY(i, uv.getX(i) * 0.22, uv.getY(i) * 0.45);
    }
    uv.needsUpdate = true;
  }

  const body = new THREE.Mesh(extrudeGeo, material);
  body.castShadow = true;
  body.receiveShadow = true;
  group.add(body);

  // Realistic hole detailing: darker drilled wood wall OR molded plastic collar rim
  if (kind === 'wood') {
    const boreGeo = new THREE.CylinderGeometry(holeRadius + 0.005, holeRadius + 0.005, thickness + 0.06, 18, 1, true);
    boreGeo.rotateX(Math.PI / 2);
    const boreMat = mats.holeInterior.clone();
    boreMat.side = THREE.BackSide;
    for (let i = 0; i < holeCount; i++) {
      const cx = -halfLen + i * 1.0;
      const bore = new THREE.Mesh(boreGeo, boreMat);
      bore.position.set(cx, 0, 0);
      group.add(bore);
    }
  } else {
    const collarGeo = new THREE.TorusGeometry(holeRadius + 0.035, 0.022, 8, 22);
    for (let i = 0; i < holeCount; i++) {
      const cx = -halfLen + i * 1.0;
      const cFront = new THREE.Mesh(collarGeo, material);
      cFront.position.set(cx, 0, thickness / 2 + 0.038);
      group.add(cFront);
      const cBack = new THREE.Mesh(collarGeo, material);
      cBack.position.set(cx, 0, -(thickness / 2 + 0.038));
      group.add(cBack);
    }
  }

  return group;
}

/** Helper: rounded triangle shape for BRIO motor Forward/Reverse top push-buttons */
function createRoundedTriangleExtrude(dir: 1 | -1): THREE.ExtrudeGeometry {
  const s = new THREE.Shape();
  const r = 0.045;
  if (dir === 1) {
    // Points toward +X
    s.moveTo(-0.14, -0.17 + r);
    s.quadraticCurveTo(-0.14, -0.17, -0.10, -0.16);
    s.lineTo(0.16, -0.025);
    s.quadraticCurveTo(0.20, 0, 0.16, 0.025);
    s.lineTo(-0.10, 0.16);
    s.quadraticCurveTo(-0.14, 0.17, -0.14, 0.17 - r);
    s.closePath();
  } else {
    // Points toward -X
    s.moveTo(0.14, -0.17 + r);
    s.quadraticCurveTo(0.14, -0.17, 0.10, -0.16);
    s.lineTo(-0.16, -0.025);
    s.quadraticCurveTo(-0.20, 0, -0.16, 0.025);
    s.lineTo(0.10, 0.16);
    s.quadraticCurveTo(0.14, 0.17, 0.14, 0.17 - r);
    s.closePath();
  }
  const geo = new THREE.ExtrudeGeometry(s, {
    depth: 0.12,
    bevelEnabled: true,
    bevelThickness: 0.028,
    bevelSize: 0.024,
    bevelSegments: 3,
    curveSegments: 16,
  });
  geo.rotateX(-Math.PI / 2);
  geo.translate(0, -0.06, 0);
  return geo;
}

/**
 * Museum-grade BRIO 34591 Blue Battery Motor Unit matching the exact physical toy:
 * - Twin parallel chamfered blue outer faceplates creating open forked 3-hole brackets on BOTH ends
 * - 12 real punched end mounting holes (3 stacked per end × front/back) with molded collars & divider ribs
 * - Central rounded blue motor housing core sandwiched between the twin faceplates
 * - Real punched through-axle bore at (0.35, 0, 0) with recessed hex drive bushing
 * - Seamless front & back decal plates with punched bore cutout, slatted lightning grille & white BRIO. badge
 * - Flush-recessed smooth-cornered geometric WHITE top push-buttons (◀ ■ ▶)
 * - Underside battery hatch seam and stainless screw detail
 */
function buildMotorUnit(): THREE.Group {
  const mats = getBrioMaterials();
  const group = new THREE.Group();

  const halfW = 1.66;
  const halfH = 0.88;
  const cr = 0.28;

  const makeRoundedRect = (hw: number, hh: number, rad: number) => {
    const shape = new THREE.Shape();
    shape.moveTo(-hw + rad, -hh);
    shape.lineTo(hw - rad, -hh);
    shape.quadraticCurveTo(hw, -hh, hw, -hh + rad);
    shape.lineTo(hw, hh - rad);
    shape.quadraticCurveTo(hw, hh, hw - rad, hh);
    shape.lineTo(-hw + rad, hh);
    shape.quadraticCurveTo(-hw, hh, -hw, hh - rad);
    shape.lineTo(-hw, -hh + rad);
    shape.quadraticCurveTo(-hw, -hh, -hw + rad, -hh);
    return shape;
  };

  // 1. Twin Parallel Outer Blue Faceplates (front at +0.64, back at -0.64)
  //    Each plate has 3 holes on the left end (-1.33), 3 holes on the right end (+1.33),
  //    and the central drive-axle bore at (+0.35, 0).
  const plateShape = makeRoundedRect(halfW, halfH, cr);
  const endHoleXs = [-1.33, 1.33];
  const endHoleYs = [-0.5, 0, 0.5];
  for (const hx of endHoleXs) {
    for (const hy of endHoleYs) {
      const h = new THREE.Path();
      h.absarc(hx, hy, 0.16, 0, Math.PI * 2, true);
      plateShape.holes.push(h);
    }
  }
  const plateBore = new THREE.Path();
  plateBore.absarc(0.35, 0, 0.23, 0, Math.PI * 2, true);
  plateShape.holes.push(plateBore);

  const plateGeo = new THREE.ExtrudeGeometry(plateShape, {
    depth: 0.16,
    bevelEnabled: true,
    bevelThickness: 0.042,
    bevelSize: 0.038,
    bevelSegments: 4,
    curveSegments: 24,
  });
  plateGeo.translate(0, 0, -0.08);

  const frontPlate = new THREE.Mesh(plateGeo, mats.motorBlue);
  frontPlate.position.z = 0.64;
  frontPlate.castShadow = true;
  frontPlate.receiveShadow = true;
  group.add(frontPlate);

  const backPlate = new THREE.Mesh(plateGeo, mats.motorBlue);
  backPlate.position.z = -0.64;
  backPlate.castShadow = true;
  backPlate.receiveShadow = true;
  group.add(backPlate);

  // 2. Central Blue Motor Core Housing sandwiched between front & back plates
  //    Leaves open daylight clevis fork slots on BOTH ends (|x| > 0.96)!
  const coreShape = makeRoundedRect(0.98, 0.85, 0.12);
  const coreBore = new THREE.Path();
  coreBore.absarc(0.35, 0, 0.23, 0, Math.PI * 2, true);
  coreShape.holes.push(coreBore);

  const coreGeo = new THREE.ExtrudeGeometry(coreShape, {
    depth: 1.16,
    bevelEnabled: true,
    bevelThickness: 0.04,
    bevelSize: 0.035,
    bevelSegments: 3,
    curveSegments: 16,
  });
  coreGeo.translate(0, 0, -0.58);
  const coreMesh = new THREE.Mesh(coreGeo, mats.motorBlue);
  coreMesh.castShadow = true;
  coreMesh.receiveShadow = true;
  group.add(coreMesh);

  // 3. Molded Structural Stiffening Ribs & Hole Collars on BOTH Outer Faces
  const vRibGeo = new RoundedBoxGeometry(0.085, 1.66, 0.06, 2, 0.02);
  const hRibGeo = new RoundedBoxGeometry(0.62, 0.065, 0.055, 2, 0.018);
  const holeCollarGeo = new THREE.TorusGeometry(0.185, 0.024, 8, 22);

  for (const side of [1, -1]) {
    const faceZ = side * 0.768;

    // Two vertical separator ribs dividing central motor box from left/right 3-hole ends
    for (const rx of [-0.95, 0.95]) {
      const vRib = new THREE.Mesh(vRibGeo, mats.motorBlue);
      vRib.position.set(rx, 0, faceZ);
      vRib.castShadow = true;
      group.add(vRib);
    }

    // Horizontal ribs separating the 3 stacked mounting holes at both ends
    for (const endSign of [-1, 1]) {
      for (const ry of [-0.25, 0.25]) {
        const hRib = new THREE.Mesh(hRibGeo, mats.motorBlue);
        hRib.position.set(endSign * 1.28, ry, faceZ - side * 0.008);
        group.add(hRib);
      }
    }

    // Raised molded collars around all 6 end mounting holes on this face
    for (const hx of endHoleXs) {
      for (const hy of endHoleYs) {
        const col = new THREE.Mesh(holeCollarGeo, mats.motorBlue);
        col.position.set(hx, hy, faceZ);
        group.add(col);
      }
    }
  }

  // 4. Authentic Side Artwork Decal Plates with REAL punched hole cutout around (0.35, 0)!
  const dw = 1.72;
  const dh = 1.52;
  const makeDecalGeo = (mirrored: boolean) => {
    const dShape = makeRoundedRect(dw / 2, dh / 2, 0.08);
    const holeX = mirrored ? -0.35 : 0.35;
    const dHole = new THREE.Path();
    dHole.absarc(holeX, 0, 0.245, 0, Math.PI * 2, true);
    dShape.holes.push(dHole);

    const g = new THREE.ShapeGeometry(dShape, 24);
    const pos = g.attributes.position;
    const uv = g.attributes.uv;
    for (let i = 0; i < pos.count; i++) {
      const px = pos.getX(i);
      const py = pos.getY(i);
      const u = (px + dw / 2) / dw;
      const v = (py + dh / 2) / dh;
      uv.setXY(i, u, v);
    }
    uv.needsUpdate = true;
    return g;
  };

  const frontDecal = new THREE.Mesh(makeDecalGeo(false), mats.motorDecalPlate);
  frontDecal.position.set(0, 0, 0.772);
  group.add(frontDecal);

  // Back side decal (authentic BRIO 34591 battery/spec plate with bore aligned at world +0.35 X)
  const backDecal = new THREE.Mesh(makeDecalGeo(true), mats.motorBackDecalPlate);
  backDecal.rotation.y = Math.PI;
  backDecal.position.set(0, 0, -0.772);
  group.add(backDecal);

  // 5. Recessed Drive-Axle Bearing Sleeve & Molded White Outer Collar at (0.35, 0)
  const innerSleeve = new THREE.Mesh(
    new THREE.CylinderGeometry(0.225, 0.225, 1.54, 24).rotateX(Math.PI / 2),
    mats.motorSlate
  );
  innerSleeve.position.set(0.35, 0, 0);
  group.add(innerSleeve);

  const collarGeo = new THREE.TorusGeometry(0.255, 0.036, 12, 28);
  const collarF = new THREE.Mesh(collarGeo, mats.whitePlastic);
  collarF.position.set(0.35, 0, 0.778);
  group.add(collarF);
  const collarB = collarF.clone();
  collarB.position.set(0.35, 0, -0.778);
  group.add(collarB);

  // 6. Top Spine Recessed Button Slots + Sculpted Rounded Geometric WHITE Push-Buttons (◀ ■ ▶)
  const topSlotRecess = new THREE.Mesh(
    new RoundedBoxGeometry(1.58, 0.08, 0.62, 3, 0.035),
    mats.motorSlate
  );
  topSlotRecess.position.set(0, 0.86, 0);
  group.add(topSlotRecess);

  const btnReverse = new THREE.Mesh(
    createRoundedTriangleExtrude(-1),
    mats.motorButtonWhite
  );
  btnReverse.position.set(-0.48, 0.9, 0);
  btnReverse.name = 'motor_btn_reverse';
  btnReverse.castShadow = true;
  group.add(btnReverse);

  const btnStop = new THREE.Mesh(
    new RoundedBoxGeometry(0.32, 0.15, 0.36, 3, 0.055),
    mats.motorButtonWhite
  );
  btnStop.position.set(0, 0.9, 0);
  btnStop.name = 'motor_btn_stop';
  btnStop.castShadow = true;
  group.add(btnStop);

  const btnForward = new THREE.Mesh(
    createRoundedTriangleExtrude(1),
    mats.motorButtonWhite
  );
  btnForward.position.set(0.48, 0.9, 0);
  btnForward.name = 'motor_btn_forward';
  btnForward.castShadow = true;
  group.add(btnForward);

  // 7. Underside Battery Hatch Seam & Recessed Metallic Screw
  const hatchSeam = new THREE.Mesh(
    new RoundedBoxGeometry(1.55, 0.05, 0.96, 2, 0.02),
    mats.motorSlate
  );
  hatchSeam.position.set(0, -0.875, 0);
  group.add(hatchSeam);

  const hatchScrew = new THREE.Mesh(
    new THREE.CylinderGeometry(0.085, 0.085, 0.06, 16),
    mats.greyPlastic
  );
  hatchScrew.position.set(-0.62, -0.885, 0);
  group.add(hatchScrew);

  return group;
}

/** High-detail White 6-Hole Perforated BRIO Wheel Rim with central hub boss and lip flanges */
function buildWheelRim(): THREE.Group {
  const mats = getBrioMaterials();
  const group = new THREE.Group();

  const shape = new THREE.Shape();
  shape.absarc(0, 0, 0.96, 0, Math.PI * 2, false);

  const centerHole = new THREE.Path();
  centerHole.absarc(0, 0, 0.2, 0, Math.PI * 2, true);
  shape.holes.push(centerHole);

  for (let i = 0; i < 6; i++) {
    const angle = (i * Math.PI) / 3;
    const h = new THREE.Path();
    h.absarc(Math.cos(angle) * 0.56, Math.sin(angle) * 0.56, 0.175, 0, Math.PI * 2, true);
    shape.holes.push(h);
  }

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.34,
    bevelEnabled: true,
    bevelThickness: 0.045,
    bevelSize: 0.035,
    bevelSegments: 3,
    curveSegments: 32,
  });
  geo.translate(0, 0, -0.17);
  const disc = new THREE.Mesh(geo, mats.whitePlastic);
  disc.castShadow = true;
  disc.receiveShadow = true;
  group.add(disc);

  // Raised molded hub collar around center bore
  const hubBoss = new THREE.Mesh(
    new THREE.TorusGeometry(0.24, 0.045, 10, 24),
    mats.whitePlastic
  );
  hubBoss.position.z = 0.2;
  group.add(hubBoss);
  const hubBossBack = hubBoss.clone();
  hubBossBack.position.z = -0.2;
  group.add(hubBossBack);

  // Outer molded wheel flange lips
  const lipGeo = new THREE.TorusGeometry(0.95, 0.06, 12, 40);
  const lip1 = new THREE.Mesh(lipGeo, mats.whitePlastic);
  lip1.position.z = 0.18;
  lip1.castShadow = true;
  group.add(lip1);
  const lip2 = lip1.clone();
  lip2.position.z = -0.18;
  group.add(lip2);

  return group;
}

/** Realistic wide vulcanized matte black rubber tire with crisp radial tread blocks */
function buildRubberTire(): THREE.Group {
  const mats = getBrioMaterials();
  const group = new THREE.Group();

  const tireGeo = new THREE.TorusGeometry(1.11, 0.245, 24, 48);
  const tire = new THREE.Mesh(tireGeo, mats.rubberTire);
  tire.scale.set(1, 1, 1.18);
  tire.castShadow = true;
  tire.receiveShadow = true;
  group.add(tire);

  // Molded sidewall contour rings
  const sideRingGeo = new THREE.TorusGeometry(1.12, 0.035, 10, 40);
  const s1 = new THREE.Mesh(sideRingGeo, mats.rubberTire);
  s1.position.z = 0.25;
  group.add(s1);
  const s2 = s1.clone();
  s2.position.z = -0.25;
  group.add(s2);

  // 24 crisp rubber tread ribs
  const ridgeGeo = new RoundedBoxGeometry(0.085, 0.055, 0.44, 2, 0.015);
  for (let i = 0; i < 24; i++) {
    const a = (i * Math.PI * 2) / 24;
    const ridge = new THREE.Mesh(ridgeGeo, mats.rubberTire);
    ridge.position.set(Math.cos(a) * 1.345, Math.sin(a) * 1.345, 0);
    ridge.rotation.z = a + Math.PI / 2;
    ridge.castShadow = true;
    group.add(ridge);
  }

  return group;
}

/** Authentic BRIO Blue Spiral Motor Hub with sculpted concentric ridges */
function buildMotorHub(): THREE.Group {
  const mats = getBrioMaterials();
  const group = new THREE.Group();

  const baseGeo = new THREE.CylinderGeometry(0.56, 0.61, 0.34, 32);
  baseGeo.rotateX(Math.PI / 2);
  const base = new THREE.Mesh(baseGeo, mats.motorBlue);
  base.castShadow = true;
  base.receiveShadow = true;
  group.add(base);

  // Rounded front rim bevel
  const outerBevel = new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.045, 10, 32), mats.motorBlue);
  outerBevel.position.z = 0.15;
  group.add(outerBevel);

  // Signature concentric spiral rings
  const ring1 = new THREE.Mesh(new THREE.TorusGeometry(0.41, 0.038, 10, 28), mats.axleBlue);
  ring1.position.z = 0.18;
  group.add(ring1);
  const ring2 = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.036, 10, 24), mats.whitePlastic);
  ring2.position.z = 0.19;
  group.add(ring2);

  // Cross-axle center socket
  const cross1 = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.08, 0.08), mats.motorSlate);
  cross1.position.z = 0.18;
  const cross2 = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.24, 0.08), mats.motorSlate);
  cross2.position.z = 0.18;
  group.add(cross1, cross2);

  return group;
}

/** Rounded White 4x4 Molded Base Plate with recessed socket wells & rims */
function buildBasePlate(): THREE.Group {
  const mats = getBrioMaterials();
  const group = new THREE.Group();

  const plate = new THREE.Mesh(
    new RoundedBoxGeometry(4.4, 0.34, 4.4, 4, 0.075),
    mats.whitePlastic
  );
  plate.castShadow = true;
  plate.receiveShadow = true;
  group.add(plate);

  const holeGeo = new THREE.CylinderGeometry(0.185, 0.185, 0.35, 18);
  const rimGeo = new THREE.TorusGeometry(0.21, 0.024, 8, 20);
  rimGeo.rotateX(Math.PI / 2);

  for (let gx = 0; gx < 4; gx++) {
    for (let gz = 0; gz < 4; gz++) {
      const px = -1.5 + gx * 1.0;
      const pz = -1.5 + gz * 1.0;

      const hole = new THREE.Mesh(holeGeo, mats.greyPlastic);
      hole.position.set(px, 0.008, pz);
      group.add(hole);

      const rim = new THREE.Mesh(rimGeo, mats.whitePlastic);
      rim.position.set(px, 0.175, pz);
      group.add(rim);
    }
  }

  return group;
}

/** Sanded Chamfered Beechwood Cube / Double Block with recessed drilled bores */
function buildWoodBlock(holes: 1 | 2): THREE.Group {
  const mats = getBrioMaterials();
  const group = new THREE.Group();
  const len = holes === 2 ? 2.0 : 1.0;

  const box = new THREE.Mesh(
    new RoundedBoxGeometry(len, 0.96, 0.96, 4, 0.095),
    mats.woodDark
  );
  box.castShadow = true;
  box.receiveShadow = true;
  group.add(box);

  const holeGeoZ = new THREE.CylinderGeometry(0.19, 0.19, 0.975, 20);
  holeGeoZ.rotateX(Math.PI / 2);
  const holeGeoY = new THREE.CylinderGeometry(0.19, 0.19, 0.975, 20);
  const holeGeoX = new THREE.CylinderGeometry(0.19, 0.19, len + 0.015, 20);
  holeGeoX.rotateZ(Math.PI / 2);

  const chamferGeo = new THREE.TorusGeometry(0.205, 0.025, 8, 20);

  const offsets = holes === 2 ? [-0.5, 0.5] : [0];
  for (const ox of offsets) {
    const hz = new THREE.Mesh(holeGeoZ, mats.holeInterior);
    hz.position.set(ox, 0, 0);
    group.add(hz);

    const hy = new THREE.Mesh(holeGeoY, mats.holeInterior);
    hy.position.set(ox, 0, 0);
    group.add(hy);

    // Subtle dark bevel countersink collars on front/back
    const cz1 = new THREE.Mesh(chamferGeo, mats.woodDark);
    cz1.position.set(ox, 0, 0.478);
    const cz2 = cz1.clone();
    cz2.position.set(ox, 0, -0.478);
    group.add(cz1, cz2);
  }

  if (holes === 1) {
    const hx = new THREE.Mesh(holeGeoX, mats.holeInterior);
    group.add(hx);
  }

  return group;
}

/** Smoothly Chamfered Angled Beechwood Wedge Block */
function buildWoodWedge(): THREE.Group {
  const mats = getBrioMaterials();
  const group = new THREE.Group();

  const shape = new THREE.Shape();
  shape.moveTo(-0.48, -0.46);
  shape.lineTo(0.52, -0.46);
  shape.lineTo(0.52, 0.12);
  shape.lineTo(-0.08, 0.46);
  shape.lineTo(-0.48, 0.46);
  shape.closePath();

  const hole = new THREE.Path();
  hole.absarc(-0.05, -0.05, 0.185, 0, Math.PI * 2, true);
  shape.holes.push(hole);

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.86,
    bevelEnabled: true,
    bevelThickness: 0.065,
    bevelSize: 0.055,
    bevelSegments: 4,
  });
  geo.translate(0, 0, -0.43);

  const uv = geo.attributes.uv;
  if (uv) {
    for (let i = 0; i < uv.count; i++) {
      uv.setXY(i, uv.getX(i) * 0.4, uv.getY(i) * 0.4);
    }
    uv.needsUpdate = true;
  }

  const mesh = new THREE.Mesh(geo, mats.woodDark);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  group.add(mesh);

  const bore = new THREE.Mesh(
    new THREE.CylinderGeometry(0.185, 0.185, 0.96, 18, 1, true).rotateX(Math.PI / 2),
    (() => {
      const m = mats.holeInterior.clone();
      m.side = THREE.BackSide;
      return m;
    })()
  );
  bore.position.set(-0.05, -0.05, 0);
  group.add(bore);

  return group;
}

/** Molded Green 90-degree L-Bracket with rounded fillets */
function buildLBracket(): THREE.Group {
  const mats = getBrioMaterials();
  const group = new THREE.Group();

  const leg1 = new THREE.Mesh(
    new RoundedBoxGeometry(1.06, 0.48, 0.48, 3, 0.08),
    mats.greenPlastic
  );
  leg1.position.set(0.32, 0, 0);
  leg1.castShadow = true;
  leg1.receiveShadow = true;
  group.add(leg1);

  const leg2 = new THREE.Mesh(
    new RoundedBoxGeometry(0.48, 1.06, 0.48, 3, 0.08),
    mats.greenPlastic
  );
  leg2.position.set(0, 0.32, 0);
  leg2.castShadow = true;
  leg2.receiveShadow = true;
  group.add(leg2);

  const peg1 = new THREE.Mesh(
    new THREE.CylinderGeometry(0.16, 0.16, 0.52, 18).rotateX(Math.PI / 2),
    mats.blackPlastic
  );
  peg1.position.set(0.55, 0, 0);
  group.add(peg1);

  const peg2 = peg1.clone();
  peg2.position.set(0, 0.55, 0);
  group.add(peg2);

  return group;
}

/**
 * Authentic BRIO Fluted Translucent Acrylic Cap (Pink or Green)
 * Features 12 vertical tactile grip flutes, refractive domed top, and visible inner thread core.
 */
function buildTranslucentCap(color: 'pink' | 'green'): THREE.Group {
  const mats = getBrioMaterials();
  const mat = color === 'pink' ? mats.pinkCap : mats.greenCap;
  const group = new THREE.Group();

  // Inner core cylinder
  const coreGeo = new THREE.CylinderGeometry(0.35, 0.38, 0.42, 24);
  coreGeo.rotateX(Math.PI / 2);
  const core = new THREE.Mesh(coreGeo, mat);
  core.castShadow = true;
  group.add(core);

  // 12 tactile vertical fluted ribs around circumference (authentic BRIO acrylic thumb-nut look!)
  const ribGeo = new THREE.CylinderGeometry(0.065, 0.065, 0.4, 10);
  ribGeo.rotateX(Math.PI / 2);
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI * 2) / 12;
    const rib = new THREE.Mesh(ribGeo, mat);
    rib.position.set(Math.cos(a) * 0.36, Math.sin(a) * 0.36, 0);
    group.add(rib);
  }

  // Smooth glossy top dome
  const domeGeo = new THREE.SphereGeometry(0.34, 24, 14, 0, Math.PI * 2, 0, Math.PI / 2);
  domeGeo.rotateX(Math.PI / 2);
  const dome = new THREE.Mesh(domeGeo, mat);
  dome.position.z = 0.17;
  group.add(dome);

  // Visible inner dark hex socket seen through the translucent acrylic!
  const innerSocket = new THREE.Mesh(
    new THREE.CylinderGeometry(0.16, 0.16, 0.32, 6).rotateX(Math.PI / 2),
    mats.blackPlastic
  );
  innerSocket.position.z = -0.04;
  group.add(innerSocket);

  return group;
}

/** Molded colored spacer ring */
function buildRing(mat: THREE.Material): THREE.Group {
  const group = new THREE.Group();
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.105, 16, 28), mat);
  ring.castShadow = true;
  ring.receiveShadow = true;
  group.add(ring);
  return group;
}

/** Master factory creating an authentic studio-grade 3D mesh for any BRIO partType */
export function createPartMesh(partType: string): THREE.Object3D {
  const mats = getBrioMaterials();

  switch (partType) {
    case 'motor_unit':
      return buildMotorUnit();

    case 'drive_axle': {
      const g = new THREE.Group();
      // Authentic fluted cross/hex profile blue drive axle
      const rod = new THREE.Mesh(
        new THREE.CylinderGeometry(0.155, 0.155, 4.4, 8).rotateX(Math.PI / 2),
        mats.axleBlue
      );
      rod.castShadow = true;
      g.add(rod);
      return g;
    }

    case 'motor_hub':
      return buildMotorHub();

    case 'wheel_rim':
      return buildWheelRim();

    case 'rubber_tire':
      return buildRubberTire();

    case 'base_plate':
      return buildBasePlate();

    case 'wood_strip_5':
      return createPerforatedStrip(5, 0.72, 0.34, 0.175, mats.wood, 'wood');

    case 'wood_strip_4':
      return createPerforatedStrip(4, 0.72, 0.34, 0.175, mats.wood, 'wood');

    case 'wood_strip_3':
      return createPerforatedStrip(3, 0.72, 0.34, 0.175, mats.wood, 'wood');

    case 'wood_block_2':
      return buildWoodBlock(2);

    case 'wood_block_1':
      return buildWoodBlock(1);

    case 'wood_wedge':
      return buildWoodWedge();

    case 'green_strip_7':
      return createPerforatedStrip(7, 0.62, 0.24, 0.16, mats.greenPlastic, 'plastic');

    case 'yellow_strip_5':
      return createPerforatedStrip(5, 0.54, 0.18, 0.15, mats.yellowPlastic, 'plastic');

    case 'black_link_3':
      return createPerforatedStrip(3, 0.48, 0.2, 0.15, mats.blackPlastic, 'plastic');

    case 'green_l_bracket':
      return buildLBracket();

    case 'yellow_t_pin': {
      const g = new THREE.Group();
      const stem = new THREE.Mesh(
        new THREE.CylinderGeometry(0.145, 0.145, 1.0, 18).rotateX(Math.PI / 2),
        mats.yellowPlastic
      );
      const top = new THREE.Mesh(
        new THREE.CylinderGeometry(0.165, 0.165, 0.78, 18).rotateZ(Math.PI / 2),
        mats.yellowPlastic
      );
      top.position.z = 0.48;
      stem.castShadow = true;
      top.castShadow = true;
      g.add(stem, top);
      return g;
    }

    case 'white_sleeve': {
      const g = new THREE.Group();
      const tube = new THREE.Mesh(
        new THREE.CylinderGeometry(0.24, 0.24, 1.1, 24).rotateX(Math.PI / 2),
        mats.whitePlastic
      );
      const lip1 = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.03, 10, 24), mats.whitePlastic);
      lip1.position.z = 0.52;
      const lip2 = lip1.clone();
      lip2.position.z = -0.52;
      tube.castShadow = true;
      g.add(tube, lip1, lip2);
      return g;
    }

    case 'pink_cap':
      return buildTranslucentCap('pink');

    case 'green_cap':
      return buildTranslucentCap('green');

    case 'ring_pink':
      return buildRing(mats.ringPink);
    case 'ring_yellow':
      return buildRing(mats.ringYellow);
    case 'ring_blue':
      return buildRing(mats.ringBlue);
    case 'ring_white':
      return buildRing(mats.ringWhite);
    case 'ring_black':
      return buildRing(mats.ringBlack);

    case 'bolt_grey': {
      const g = new THREE.Group();
      // Chunky beveled hexagonal BRIO bolt head with slotted screwdriver groove
      const hexShape = new THREE.Shape();
      for (let i = 0; i < 6; i++) {
        const a = (i * Math.PI) / 3;
        const x = Math.cos(a) * 0.29;
        const y = Math.sin(a) * 0.29;
        if (i === 0) hexShape.moveTo(x, y);
        else hexShape.lineTo(x, y);
      }
      hexShape.closePath();
      const headGeo = new THREE.ExtrudeGeometry(hexShape, {
        depth: 0.22,
        bevelEnabled: true,
        bevelThickness: 0.035,
        bevelSize: 0.028,
        bevelSegments: 2,
      });
      headGeo.translate(0, 0, 0.34);
      const head = new THREE.Mesh(headGeo, mats.greyPlastic);
      head.castShadow = true;
      head.receiveShadow = true;

      // Iconic BRIO screwdriver slot recessed across bolt head face
      const slot = new THREE.Mesh(
        new THREE.BoxGeometry(0.42, 0.075, 0.06),
        mats.blackPlastic
      );
      slot.position.z = 0.58;

      const washer = new THREE.Mesh(
        new THREE.CylinderGeometry(0.34, 0.34, 0.07, 24).rotateX(Math.PI / 2),
        mats.greyPlastic
      );
      washer.position.z = 0.31;
      washer.castShadow = true;

      const shaft = new THREE.Mesh(
        new THREE.CylinderGeometry(0.145, 0.145, 1.48, 18).rotateX(Math.PI / 2),
        mats.greyPlastic
      );
      shaft.position.z = -0.44;
      shaft.castShadow = true;
      g.add(head, slot, washer, shaft);

      // Molded screw thread rings along the bolt shaft
      const threadGeo = new THREE.TorusGeometry(0.155, 0.022, 6, 18);
      for (let t = 0; t < 6; t++) {
        const ring = new THREE.Mesh(threadGeo, mats.greyPlastic);
        ring.position.z = -0.18 - t * 0.16;
        g.add(ring);
      }
      return g;
    }

    case 'bolt_short': {
      const g = new THREE.Group();
      const hexShape = new THREE.Shape();
      for (let i = 0; i < 6; i++) {
        const a = (i * Math.PI) / 3;
        const x = Math.cos(a) * 0.27;
        const y = Math.sin(a) * 0.27;
        if (i === 0) hexShape.moveTo(x, y);
        else hexShape.lineTo(x, y);
      }
      hexShape.closePath();
      const headGeo = new THREE.ExtrudeGeometry(hexShape, {
        depth: 0.2,
        bevelEnabled: true,
        bevelThickness: 0.03,
        bevelSize: 0.025,
        bevelSegments: 2,
      });
      headGeo.translate(0, 0, 0.18);
      const head = new THREE.Mesh(headGeo, mats.blackPlastic);
      head.castShadow = true;

      const slot = new THREE.Mesh(
        new THREE.BoxGeometry(0.36, 0.07, 0.05),
        mats.greyPlastic
      );
      slot.position.z = 0.4;

      const washer = new THREE.Mesh(
        new THREE.CylinderGeometry(0.31, 0.31, 0.06, 20).rotateX(Math.PI / 2),
        mats.blackPlastic
      );
      washer.position.z = 0.16;

      const shaft = new THREE.Mesh(
        new THREE.CylinderGeometry(0.14, 0.14, 0.85, 16).rotateX(Math.PI / 2),
        mats.blackPlastic
      );
      shaft.position.z = -0.26;
      shaft.castShadow = true;
      g.add(head, slot, washer, shaft);
      return g;
    }

    case 'hex_nut': {
      const g = new THREE.Group();
      const hexShape = new THREE.Shape();
      for (let i = 0; i < 6; i++) {
        const a = (i * Math.PI) / 3;
        const x = Math.cos(a) * 0.31;
        const y = Math.sin(a) * 0.31;
        if (i === 0) hexShape.moveTo(x, y);
        else hexShape.lineTo(x, y);
      }
      hexShape.closePath();
      const hole = new THREE.Path();
      hole.absarc(0, 0, 0.15, 0, Math.PI * 2, true);
      hexShape.holes.push(hole);

      const nutGeo = new THREE.ExtrudeGeometry(hexShape, {
        depth: 0.22,
        bevelEnabled: true,
        bevelThickness: 0.035,
        bevelSize: 0.028,
        bevelSegments: 2,
      });
      nutGeo.translate(0, 0, -0.11);
      const nut = new THREE.Mesh(nutGeo, mats.blackPlastic);
      nut.castShadow = true;
      nut.receiveShadow = true;
      g.add(nut);
      return g;
    }

    case 'connector_peg': {
      const g = new THREE.Group();
      // Main hollow black BRIO snap-pin body protruding visibly on both sides of a joint
      const body = new THREE.Mesh(
        new THREE.CylinderGeometry(0.165, 0.165, 0.88, 18).rotateX(Math.PI / 2),
        mats.blackPlastic
      );
      body.castShadow = true;
      body.receiveShadow = true;

      // Iconic BRIO double snap-lock end flanges (visible on front & back of joined strips)
      const tipGeo = new THREE.TorusGeometry(0.168, 0.042, 10, 20);
      const tipF = new THREE.Mesh(tipGeo, mats.blackPlastic);
      tipF.position.z = 0.42;
      const tipB = new THREE.Mesh(tipGeo, mats.blackPlastic);
      tipB.position.z = -0.42;

      // Dark hollow snap-bore centers on both tips so they read like real BRIO split-pegs
      const boreGeo = new THREE.CylinderGeometry(0.085, 0.085, 0.94, 12).rotateX(Math.PI / 2);
      const bore = new THREE.Mesh(boreGeo, mats.greyPlastic);

      g.add(body, tipF, tipB, bore);
      return g;
    }

    default: {
      const fallback = new THREE.Mesh(
        new RoundedBoxGeometry(0.8, 0.8, 0.8, 3, 0.08),
        mats.yellowPlastic
      );
      fallback.castShadow = true;
      return fallback;
    }
  }
}
