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

/**
 * High-detail BRIO 34591 Blue Battery Motor Unit.
 * Features pillowed molded shell, authentic BRIO + Lightning decal plates,
 * recessed button cradle, 3-hole front mounting flange, and axle bushing collars.
 */
function buildMotorUnit(): THREE.Group {
  const mats = getBrioMaterials();
  const group = new THREE.Group();

  // Main blue pillowed shell
  const bodyShape = new THREE.Shape();
  const bw = 1.36;
  const bh = 0.85;
  const cr = 0.28;
  bodyShape.moveTo(-bw + cr, -bh);
  bodyShape.lineTo(bw - cr, -bh);
  bodyShape.quadraticCurveTo(bw, -bh, bw, -bh + cr);
  bodyShape.lineTo(bw, bh - cr);
  bodyShape.quadraticCurveTo(bw, bh, bw - cr, bh);
  bodyShape.lineTo(-bw + cr, bh);
  bodyShape.quadraticCurveTo(-bw, bh, -bw, bh - cr);
  bodyShape.lineTo(-bw, -bh + cr);
  bodyShape.quadraticCurveTo(-bw, -bh, -bw + cr, -bh);

  // Center through-axle bore hole
  const bore = new THREE.Path();
  bore.absarc(0.35, 0, 0.24, 0, Math.PI * 2, true);
  bodyShape.holes.push(bore);

  const bodyGeo = new THREE.ExtrudeGeometry(bodyShape, {
    depth: 1.44,
    bevelEnabled: true,
    bevelThickness: 0.11,
    bevelSize: 0.085,
    bevelSegments: 5,
    curveSegments: 24,
  });
  bodyGeo.translate(0, 0, -0.72);
  const body = new THREE.Mesh(bodyGeo, mats.motorBlue);
  body.castShadow = true;
  body.receiveShadow = true;
  group.add(body);

  // Authentic side recessed plates with BRIO. + Lightning decal on both Z sides
  const plateGeo = new THREE.PlaneGeometry(1.56, 0.78);
  const frontDecal = new THREE.Mesh(plateGeo, mats.motorDecalPlate);
  frontDecal.position.set(-0.32, 0, 0.835);
  group.add(frontDecal);

  const backDecal = new THREE.Mesh(plateGeo, mats.motorDecalPlate);
  backDecal.rotation.y = Math.PI;
  backDecal.position.set(-0.32, 0, -0.835);
  group.add(backDecal);

  // Molded slate housing seam band around top/bottom edges
  const seamBand = new THREE.Mesh(
    new RoundedBoxGeometry(2.45, 0.16, 1.56, 3, 0.05),
    mats.motorSlate
  );
  seamBand.position.set(-0.02, -0.82, 0);
  seamBand.castShadow = true;
  group.add(seamBand);

  // Top recessed switch bezel housing
  const switchBezel = new THREE.Mesh(
    new RoundedBoxGeometry(1.68, 0.14, 0.76, 3, 0.05),
    mats.motorSlate
  );
  switchBezel.position.set(-0.08, 0.91, 0);
  group.add(switchBezel);

  // End 3-hole mounting flange (at -X end)
  const flange = createPerforatedStrip(3, 0.58, 0.3, 0.14, mats.motorBlue, 'plastic');
  flange.rotation.z = Math.PI / 2;
  flange.position.set(-1.55, 0, 0);
  flange.scale.set(0.66, 0.95, 1);
  group.add(flange);

  // Molded white axle collar ring + inner dark bearing sleeve around drive bore (+0.35, 0)
  const collarGeo = new THREE.TorusGeometry(0.28, 0.065, 14, 28);
  const collarFront = new THREE.Mesh(collarGeo, mats.whitePlastic);
  collarFront.position.set(0.35, 0, 0.84);
  group.add(collarFront);
  const collarBack = collarFront.clone();
  collarBack.position.set(0.35, 0, -0.84);
  group.add(collarBack);

  const innerSleeve = new THREE.Mesh(
    new THREE.CylinderGeometry(0.22, 0.22, 1.72, 20).rotateX(Math.PI / 2),
    mats.motorSlate
  );
  innerSleeve.position.set(0.35, 0, 0);
  group.add(innerSleeve);

  // Top 3 directional control buttons (Reverse / Stop / Forward)
  const btnReverse = new THREE.Mesh(
    new THREE.ConeGeometry(0.21, 0.16, 3),
    mats.motorButtonWhite
  );
  btnReverse.rotation.set(0, Math.PI / 2, Math.PI / 2);
  btnReverse.scale.set(1, 1, 1.45);
  btnReverse.position.set(-0.56, 0.98, 0);
  btnReverse.name = 'motor_btn_reverse';
  btnReverse.castShadow = true;
  group.add(btnReverse);

  const btnStop = new THREE.Mesh(
    new RoundedBoxGeometry(0.3, 0.16, 0.46, 2, 0.04),
    mats.motorButtonWhite
  );
  btnStop.position.set(-0.08, 0.97, 0);
  btnStop.name = 'motor_btn_stop';
  btnStop.castShadow = true;
  group.add(btnStop);

  const btnForward = new THREE.Mesh(
    new THREE.ConeGeometry(0.21, 0.16, 3),
    mats.motorButtonWhite
  );
  btnForward.rotation.set(0, -Math.PI / 2, -Math.PI / 2);
  btnForward.scale.set(1, 1, 1.45);
  btnForward.position.set(0.4, 0.98, 0);
  btnForward.name = 'motor_btn_forward';
  btnForward.castShadow = true;
  group.add(btnForward);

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
      const head = new THREE.Mesh(
        new THREE.CylinderGeometry(0.29, 0.29, 0.24, 6).rotateX(Math.PI / 2),
        mats.greyPlastic
      );
      head.position.z = 0.46;
      const washer = new THREE.Mesh(
        new THREE.CylinderGeometry(0.32, 0.32, 0.06, 20).rotateX(Math.PI / 2),
        mats.greyPlastic
      );
      washer.position.z = 0.34;
      const shaft = new THREE.Mesh(
        new THREE.CylinderGeometry(0.145, 0.145, 1.0, 16).rotateX(Math.PI / 2),
        mats.greyPlastic
      );
      head.castShadow = true;
      g.add(head, washer, shaft);
      return g;
    }

    case 'bolt_short': {
      const g = new THREE.Group();
      const head = new THREE.Mesh(
        new THREE.CylinderGeometry(0.27, 0.27, 0.22, 6).rotateX(Math.PI / 2),
        mats.blackPlastic
      );
      head.position.z = 0.26;
      const shaft = new THREE.Mesh(
        new THREE.CylinderGeometry(0.14, 0.14, 0.55, 16).rotateX(Math.PI / 2),
        mats.blackPlastic
      );
      head.castShadow = true;
      g.add(head, shaft);
      return g;
    }

    case 'hex_nut': {
      const nut = new THREE.Mesh(
        new THREE.CylinderGeometry(0.3, 0.3, 0.24, 6).rotateX(Math.PI / 2),
        mats.blackPlastic
      );
      nut.castShadow = true;
      return nut;
    }

    case 'connector_peg': {
      const peg = new THREE.Mesh(
        new THREE.CylinderGeometry(0.175, 0.175, 0.58, 16).rotateX(Math.PI / 2),
        mats.blackPlastic
      );
      peg.castShadow = true;
      return peg;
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
