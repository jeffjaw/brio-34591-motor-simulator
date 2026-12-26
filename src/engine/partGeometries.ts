import * as THREE from 'three';
import { getBrioMaterials } from './materials';

/**
 * Helper to create a rounded pill-shaped extruded strip with real circular holes
 * aligned along the X axis, hole axis along Z.
 * 1 hole pitch = 1.0 unit.
 */
function createPerforatedStrip(
  holeCount: number,
  width: number,
  thickness: number,
  holeRadius: number,
  material: THREE.Material
): THREE.Mesh {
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
    bevelThickness: Math.min(0.05, thickness * 0.16),
    bevelSize: 0.04,
    bevelSegments: 2,
    curveSegments: 16,
  });
  extrudeGeo.translate(0, 0, -thickness / 2);

  const mesh = new THREE.Mesh(extrudeGeo, material);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

/**
 * Creates the iconic BRIO 34591 Blue Battery Motor Unit.
 * Oriented with length along X (-1.6..+1.6), height along Y (-0.85..+0.85),
 * and through-axle along Z!
 */
function buildMotorUnit(): THREE.Group {
  const mats = getBrioMaterials();
  const group = new THREE.Group();

  // Main blue body shell
  const bodyShape = new THREE.Shape();
  const bw = 1.35;
  const bh = 0.84;
  const cr = 0.22;
  bodyShape.moveTo(-bw + cr, -bh);
  bodyShape.lineTo(bw - cr, -bh);
  bodyShape.quadraticCurveTo(bw, -bh, bw, -bh + cr);
  bodyShape.lineTo(bw, bh - cr);
  bodyShape.quadraticCurveTo(bw, bh, bw - cr, bh);
  bodyShape.lineTo(-bw + cr, bh);
  bodyShape.quadraticCurveTo(-bw, bh, -bw, bh - cr);
  bodyShape.lineTo(-bw, -bh + cr);
  bodyShape.quadraticCurveTo(-bw, -bh, -bw + cr, -bh);

  // Center axle bore hole
  const bore = new THREE.Path();
  bore.absarc(0.35, 0, 0.23, 0, Math.PI * 2, true);
  bodyShape.holes.push(bore);

  const bodyGeo = new THREE.ExtrudeGeometry(bodyShape, {
    depth: 1.48,
    bevelEnabled: true,
    bevelThickness: 0.08,
    bevelSize: 0.06,
    bevelSegments: 3,
    curveSegments: 16,
  });
  bodyGeo.translate(0, 0, -0.74);
  const body = new THREE.Mesh(bodyGeo, mats.motorBlue);
  body.castShadow = true;
  body.receiveShadow = true;
  group.add(body);

  // Side recessed battery/badge plates
  const panelGeo = new THREE.BoxGeometry(1.15, 0.96, 1.66);
  const panel = new THREE.Mesh(panelGeo, mats.motorSlate);
  panel.position.set(-0.52, 0, 0);
  panel.castShadow = true;
  group.add(panel);

  // White lightning emblem badge on both sides
  const badgeGeo = new THREE.CylinderGeometry(0.28, 0.28, 1.7, 20);
  badgeGeo.rotateX(Math.PI / 2);
  const badge = new THREE.Mesh(badgeGeo, mats.motorButtonWhite);
  badge.position.set(-0.52, 0, 0);
  group.add(badge);

  const badgeInnerGeo = new THREE.CylinderGeometry(0.2, 0.2, 1.72, 16);
  badgeInnerGeo.rotateX(Math.PI / 2);
  const badgeInner = new THREE.Mesh(badgeInnerGeo, mats.motorBlue);
  badgeInner.position.set(-0.52, 0, 0);
  group.add(badgeInner);

  // End 3-hole mounting flange (at -X end)
  const flange = createPerforatedStrip(3, 0.56, 0.32, 0.14, mats.motorBlue);
  flange.rotation.z = Math.PI / 2;
  flange.position.set(-1.55, 0, 0);
  flange.scale.set(0.66, 0.95, 1);
  group.add(flange);

  // White axle collar ring around center drive bore (+0.35, 0, ±0.8)
  const collarGeo = new THREE.TorusGeometry(0.26, 0.06, 12, 24);
  const collarFront = new THREE.Mesh(collarGeo, mats.whitePlastic);
  collarFront.position.set(0.35, 0, 0.8);
  group.add(collarFront);
  const collarBack = collarFront.clone();
  collarBack.position.set(0.35, 0, -0.8);
  group.add(collarBack);

  // Top 3 directional control buttons (Reverse / Stop / Forward)
  const btnReverse = new THREE.Mesh(
    new THREE.ConeGeometry(0.2, 0.16, 3),
    mats.motorButtonWhite
  );
  btnReverse.rotation.set(0, Math.PI / 2, Math.PI / 2);
  btnReverse.scale.set(1, 1, 1.4);
  btnReverse.position.set(-0.55, 0.93, 0);
  btnReverse.name = 'motor_btn_reverse';
  group.add(btnReverse);

  const btnStop = new THREE.Mesh(
    new THREE.BoxGeometry(0.28, 0.14, 0.44),
    mats.motorButtonWhite
  );
  btnStop.position.set(-0.08, 0.92, 0);
  btnStop.name = 'motor_btn_stop';
  group.add(btnStop);

  const btnForward = new THREE.Mesh(
    new THREE.ConeGeometry(0.2, 0.16, 3),
    mats.motorButtonWhite
  );
  btnForward.rotation.set(0, -Math.PI / 2, -Math.PI / 2);
  btnForward.scale.set(1, 1, 1.4);
  btnForward.position.set(0.4, 0.93, 0);
  btnForward.name = 'motor_btn_forward';
  group.add(btnForward);

  return group;
}

/** White 6-hole perforated BRIO wheel rim (axle along Z) */
function buildWheelRim(): THREE.Group {
  const mats = getBrioMaterials();
  const group = new THREE.Group();

  const shape = new THREE.Shape();
  shape.absarc(0, 0, 0.96, 0, Math.PI * 2, false);

  // Center bore
  const centerHole = new THREE.Path();
  centerHole.absarc(0, 0, 0.2, 0, Math.PI * 2, true);
  shape.holes.push(centerHole);

  // 6 signature peripheral BRIO holes
  for (let i = 0; i < 6; i++) {
    const angle = (i * Math.PI) / 3;
    const h = new THREE.Path();
    h.absarc(Math.cos(angle) * 0.56, Math.sin(angle) * 0.56, 0.17, 0, Math.PI * 2, true);
    shape.holes.push(h);
  }

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.34,
    bevelEnabled: true,
    bevelThickness: 0.04,
    bevelSize: 0.03,
    bevelSegments: 2,
    curveSegments: 24,
  });
  geo.translate(0, 0, -0.17);
  const disc = new THREE.Mesh(geo, mats.whitePlastic);
  disc.castShadow = true;
  disc.receiveShadow = true;
  group.add(disc);

  // Outer flange lips
  const lipGeo = new THREE.TorusGeometry(0.95, 0.055, 10, 32);
  const lip1 = new THREE.Mesh(lipGeo, mats.whitePlastic);
  lip1.position.z = 0.17;
  group.add(lip1);
  const lip2 = lip1.clone();
  lip2.position.z = -0.17;
  group.add(lip2);

  return group;
}

/** Thick black rubber tire wrapping wheel_rim (axle along Z) */
function buildRubberTire(): THREE.Group {
  const mats = getBrioMaterials();
  const group = new THREE.Group();

  const tireGeo = new THREE.TorusGeometry(1.12, 0.23, 16, 36);
  const tire = new THREE.Mesh(tireGeo, mats.rubberTire);
  tire.scale.set(1, 1, 1.15);
  tire.castShadow = true;
  tire.receiveShadow = true;
  group.add(tire);

  // Tread grooves (subtle visual ridges)
  const ridgeGeo = new THREE.BoxGeometry(0.08, 0.06, 0.44);
  for (let i = 0; i < 16; i++) {
    const a = (i * Math.PI * 2) / 16;
    const ridge = new THREE.Mesh(ridgeGeo, mats.rubberTire);
    ridge.position.set(Math.cos(a) * 1.34, Math.sin(a) * 1.34, 0);
    ridge.rotation.z = a + Math.PI / 2;
    group.add(ridge);
  }

  return group;
}

/** Blue Spiral Motor Hub (axle along Z) */
function buildMotorHub(): THREE.Group {
  const mats = getBrioMaterials();
  const group = new THREE.Group();

  const baseGeo = new THREE.CylinderGeometry(0.58, 0.62, 0.34, 24);
  baseGeo.rotateX(Math.PI / 2);
  const base = new THREE.Mesh(baseGeo, mats.motorBlue);
  base.castShadow = true;
  base.receiveShadow = true;
  group.add(base);

  // Decorative spiral ring grooves
  const ring1 = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.04, 8, 24), mats.axleBlue);
  ring1.position.z = 0.17;
  group.add(ring1);
  const ring2 = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.04, 8, 20), mats.whitePlastic);
  ring2.position.z = 0.18;
  group.add(ring2);

  return group;
}

/** White 4x4 Base Plate (lies flat in XZ plane, thickness along Y) */
function buildBasePlate(): THREE.Group {
  const mats = getBrioMaterials();
  const group = new THREE.Group();

  const plate = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.34, 4.4), mats.whitePlastic);
  plate.castShadow = true;
  plate.receiveShadow = true;
  group.add(plate);

  // 4x4 hole sockets
  const holeGeo = new THREE.CylinderGeometry(0.18, 0.18, 0.36, 14);
  for (let gx = 0; gx < 4; gx++) {
    for (let gz = 0; gz < 4; gz++) {
      const hole = new THREE.Mesh(holeGeo, mats.greyPlastic);
      hole.position.set(-1.5 + gx * 1.0, 0.01, -1.5 + gz * 1.0);
      group.add(hole);
    }
  }

  return group;
}

/** Wood cube / double block with dark drilled holes */
function buildWoodBlock(holes: 1 | 2): THREE.Group {
  const mats = getBrioMaterials();
  const group = new THREE.Group();
  const len = holes === 2 ? 2.0 : 1.0;

  const box = new THREE.Mesh(new THREE.BoxGeometry(len, 0.96, 0.96), mats.woodDark);
  box.castShadow = true;
  box.receiveShadow = true;
  group.add(box);

  const holeGeoZ = new THREE.CylinderGeometry(0.19, 0.19, 0.99, 14);
  holeGeoZ.rotateX(Math.PI / 2);
  const holeGeoY = new THREE.CylinderGeometry(0.19, 0.19, 0.99, 14);

  const offsets = holes === 2 ? [-0.5, 0.5] : [0];
  for (const ox of offsets) {
    const hz = new THREE.Mesh(holeGeoZ, mats.holeInterior);
    hz.position.set(ox, 0, 0);
    group.add(hz);

    const hy = new THREE.Mesh(holeGeoY, mats.holeInterior);
    hy.position.set(ox, 0, 0);
    group.add(hy);
  }
  return group;
}

/** Angled Wood Wedge Block */
function buildWoodWedge(): THREE.Group {
  const mats = getBrioMaterials();
  const group = new THREE.Group();

  const shape = new THREE.Shape();
  shape.moveTo(-0.5, -0.48);
  shape.lineTo(0.55, -0.48);
  shape.lineTo(0.55, 0.12);
  shape.lineTo(-0.1, 0.48);
  shape.lineTo(-0.5, 0.48);
  shape.closePath();

  const hole = new THREE.Path();
  hole.absarc(-0.05, -0.05, 0.18, 0, Math.PI * 2, true);
  shape.holes.push(hole);

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.92,
    bevelEnabled: true,
    bevelThickness: 0.04,
    bevelSize: 0.04,
    bevelSegments: 2,
  });
  geo.translate(0, 0, -0.46);

  const mesh = new THREE.Mesh(geo, mats.woodDark);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  group.add(mesh);
  return group;
}

/** Green 90-degree L-bracket */
function buildLBracket(): THREE.Group {
  const mats = getBrioMaterials();
  const group = new THREE.Group();

  const leg1 = new THREE.Mesh(new THREE.BoxGeometry(1.05, 0.46, 0.46), mats.greenPlastic);
  leg1.position.set(0.32, 0, 0);
  leg1.castShadow = true;
  group.add(leg1);

  const leg2 = new THREE.Mesh(new THREE.BoxGeometry(0.46, 1.05, 0.46), mats.greenPlastic);
  leg2.position.set(0, 0.32, 0);
  leg2.castShadow = true;
  group.add(leg2);

  const peg1 = new THREE.Mesh(
    new THREE.CylinderGeometry(0.16, 0.16, 0.5, 14).rotateX(Math.PI / 2),
    mats.blackPlastic
  );
  peg1.position.set(0.55, 0, 0);
  group.add(peg1);

  const peg2 = peg1.clone();
  peg2.position.set(0, 0.55, 0);
  group.add(peg2);

  return group;
}

/** Translucent Pink or Green Hex Cap */
function buildTranslucentCap(color: 'pink' | 'green'): THREE.Group {
  const mats = getBrioMaterials();
  const mat = color === 'pink' ? mats.pinkCap : mats.greenCap;
  const group = new THREE.Group();

  const hexGeo = new THREE.CylinderGeometry(0.38, 0.42, 0.4, 12);
  hexGeo.rotateX(Math.PI / 2);
  const cap = new THREE.Mesh(hexGeo, mat);
  cap.castShadow = true;
  group.add(cap);

  const domeGeo = new THREE.SphereGeometry(0.32, 16, 12, 0, Math.PI * 2, 0, Math.PI / 2);
  domeGeo.rotateX(Math.PI / 2);
  const dome = new THREE.Mesh(domeGeo, mat);
  dome.position.z = 0.16;
  group.add(dome);

  return group;
}

/** Colored spacer ring */
function buildRing(mat: THREE.Material): THREE.Group {
  const group = new THREE.Group();
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.1, 12, 22), mat);
  ring.castShadow = true;
  group.add(ring);
  return group;
}

/** Master factory creating an authentic 3D mesh for any BRIO partType */
export function createPartMesh(partType: string): THREE.Object3D {
  const mats = getBrioMaterials();

  switch (partType) {
    case 'motor_unit':
      return buildMotorUnit();

    case 'drive_axle': {
      const g = new THREE.Group();
      const rod = new THREE.Mesh(
        new THREE.CylinderGeometry(0.15, 0.15, 4.4, 8).rotateX(Math.PI / 2),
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
      return createPerforatedStrip(5, 0.72, 0.34, 0.17, mats.wood);

    case 'wood_strip_4':
      return createPerforatedStrip(4, 0.72, 0.34, 0.17, mats.wood);

    case 'wood_strip_3':
      return createPerforatedStrip(3, 0.72, 0.34, 0.17, mats.wood);

    case 'wood_block_2':
      return buildWoodBlock(2);

    case 'wood_block_1':
      return buildWoodBlock(1);

    case 'wood_wedge':
      return buildWoodWedge();

    case 'green_strip_7':
      return createPerforatedStrip(7, 0.62, 0.24, 0.16, mats.greenPlastic);

    case 'yellow_strip_5':
      return createPerforatedStrip(5, 0.54, 0.18, 0.15, mats.yellowPlastic);

    case 'black_link_3':
      return createPerforatedStrip(3, 0.48, 0.2, 0.15, mats.blackPlastic);

    case 'green_l_bracket':
      return buildLBracket();

    case 'yellow_t_pin': {
      const g = new THREE.Group();
      const stem = new THREE.Mesh(
        new THREE.CylinderGeometry(0.14, 0.14, 1.0, 12).rotateX(Math.PI / 2),
        mats.yellowPlastic
      );
      const top = new THREE.Mesh(
        new THREE.CylinderGeometry(0.16, 0.16, 0.75, 12).rotateZ(Math.PI / 2),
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
        new THREE.CylinderGeometry(0.24, 0.24, 1.1, 16).rotateX(Math.PI / 2),
        mats.whitePlastic
      );
      tube.castShadow = true;
      g.add(tube);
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
        new THREE.CylinderGeometry(0.28, 0.28, 0.22, 6).rotateX(Math.PI / 2),
        mats.greyPlastic
      );
      head.position.z = 0.45;
      const shaft = new THREE.Mesh(
        new THREE.CylinderGeometry(0.14, 0.14, 1.0, 12).rotateX(Math.PI / 2),
        mats.greyPlastic
      );
      head.castShadow = true;
      g.add(head, shaft);
      return g;
    }

    case 'bolt_short': {
      const g = new THREE.Group();
      const head = new THREE.Mesh(
        new THREE.CylinderGeometry(0.26, 0.26, 0.2, 6).rotateX(Math.PI / 2),
        mats.blackPlastic
      );
      head.position.z = 0.25;
      const shaft = new THREE.Mesh(
        new THREE.CylinderGeometry(0.14, 0.14, 0.55, 12).rotateX(Math.PI / 2),
        mats.blackPlastic
      );
      g.add(head, shaft);
      return g;
    }

    case 'hex_nut': {
      const nut = new THREE.Mesh(
        new THREE.CylinderGeometry(0.29, 0.29, 0.22, 6).rotateX(Math.PI / 2),
        mats.blackPlastic
      );
      nut.castShadow = true;
      return nut;
    }

    case 'connector_peg': {
      const peg = new THREE.Mesh(
        new THREE.CylinderGeometry(0.17, 0.17, 0.58, 12).rotateX(Math.PI / 2),
        mats.blackPlastic
      );
      peg.castShadow = true;
      return peg;
    }

    default: {
      // Fallback block for custom JSON part types
      const fallback = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.8, 0.8), mats.yellowPlastic);
      fallback.castShadow = true;
      return fallback;
    }
  }
}
