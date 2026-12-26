import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { BrioModelDef, MotorDirection } from '../types/brio';
import { createPartMesh } from '../engine/partGeometries';
import { getBrioMaterials, getOakTableTexture } from '../engine/materials';
import { soundEngine } from '../engine/sound';

export type LightingPreset = 'woodtable' | 'studio' | 'gallery';

interface BrioViewport3DProps {
  model: BrioModelDef;
  activeStep: number;
  showAllSteps: boolean;
  showGhostFuture: boolean;
  motorDir: MotorDirection;
  motorSpeed: number;
  exploded: boolean;
  autoOrbit: boolean;
  lightingPreset: LightingPreset;
  resetSignal: number;
}

interface ClonedMatEntry {
  mat: THREE.MeshStandardMaterial;
  origTransparent: boolean;
  origOpacity: number;
}

interface PartHandle {
  step: number;
  obj: THREE.Object3D;
  basePos: THREE.Vector3;
  explodeVec: THREE.Vector3;
  materials: ClonedMatEntry[];
}

/** Creates a soft radial ambient occlusion contact shadow texture under the toy */
function createContactShadowTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(size / 2, size / 2, 10, size / 2, size / 2, size / 2);
  grad.addColorStop(0, 'rgba(35, 22, 10, 0.34)');
  grad.addColorStop(0.45, 'rgba(35, 22, 10, 0.14)');
  grad.addColorStop(0.78, 'rgba(35, 22, 10, 0.03)');
  grad.addColorStop(1, 'rgba(35, 22, 10, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  return tex;
}

export const BrioViewport3D: React.FC<BrioViewport3DProps> = ({
  model,
  activeStep,
  showAllSteps,
  showGhostFuture,
  motorDir,
  motorSpeed,
  exploded,
  autoOrbit,
  lightingPreset,
  resetSignal,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);

  const stateRef = useRef({
    activeStep,
    showAllSteps,
    showGhostFuture,
    motorDir,
    motorSpeed,
    exploded,
    autoOrbit,
    lightingPreset,
    stepFlyProgress: 1,
    prevStep: activeStep,
  });

  useEffect(() => {
    const s = stateRef.current;
    if (s.prevStep !== activeStep) {
      s.stepFlyProgress = 1;
      s.prevStep = activeStep;
    }
    s.activeStep = activeStep;
    s.showAllSteps = showAllSteps;
    s.showGhostFuture = showGhostFuture;
    s.motorDir = motorDir;
    s.motorSpeed = motorSpeed;
    s.exploded = exploded;
    s.autoOrbit = autoOrbit;
    s.lightingPreset = lightingPreset;
  }, [
    activeStep,
    showAllSteps,
    showGhostFuture,
    motorDir,
    motorSpeed,
    exploded,
    autoOrbit,
    lightingPreset,
  ]);

  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);

  // Scene refs for live lighting preset switching without rebuilding meshes
  const lightingRefs = useRef<{
    scene?: THREE.Scene;
    renderer?: THREE.WebGLRenderer;
    hemi?: THREE.HemisphereLight;
    keyLight?: THREE.DirectionalLight;
    fillLight?: THREE.DirectionalLight;
    rimLight?: THREE.DirectionalLight;
    floor?: THREE.Mesh;
    ringsGroup?: THREE.Group;
  }>({});

  // Apply lighting preset dynamically
  useEffect(() => {
    const { scene, renderer, hemi, keyLight, fillLight, rimLight, floor, ringsGroup } =
      lightingRefs.current;
    if (!scene || !renderer || !hemi || !keyLight || !fillLight || !rimLight || !floor) return;

    const floorMat = floor.material as THREE.MeshPhysicalMaterial;

    if (lightingPreset === 'woodtable') {
      scene.background = new THREE.Color('#EFE8DA');
      scene.fog = new THREE.Fog('#EFE8DA', 22, 46);
      renderer.toneMappingExposure = 1.06;
      scene.environmentIntensity = 0.88;

      hemi.color.set('#FFFDF6');
      hemi.groundColor.set('#C9A87E');
      hemi.intensity = 0.72;

      keyLight.color.set('#FFF6E6');
      keyLight.intensity = 1.85;
      keyLight.position.set(9.5, 14.5, 11);

      fillLight.color.set('#D7EAFE');
      fillLight.intensity = 0.52;

      rimLight.color.set('#FFE6C4');
      rimLight.intensity = 0.82;

      floorMat.map = getOakTableTexture();
      floorMat.color.set('#F2DEC3');
      floorMat.roughness = 0.68;
      floorMat.clearcoat = 0.16;
      floorMat.clearcoatRoughness = 0.45;
      floorMat.needsUpdate = true;
      if (ringsGroup) ringsGroup.visible = false;
    } else if (lightingPreset === 'studio') {
      scene.background = new THREE.Color('#F3EFE6');
      scene.fog = new THREE.Fog('#F3EFE6', 24, 50);
      renderer.toneMappingExposure = 1.08;
      scene.environmentIntensity = 0.95;

      hemi.color.set('#FFFFFF');
      hemi.groundColor.set('#DDD2C0');
      hemi.intensity = 0.85;

      keyLight.color.set('#FFF9F0');
      keyLight.intensity = 1.65;
      keyLight.position.set(10, 16, 12);

      fillLight.color.set('#D6ECFF');
      fillLight.intensity = 0.6;

      rimLight.color.set('#E0F0FF');
      rimLight.intensity = 0.72;

      floorMat.map = null;
      floorMat.color.set('#EAE3D4');
      floorMat.roughness = 0.86;
      floorMat.clearcoat = 0.05;
      floorMat.needsUpdate = true;
      if (ringsGroup) ringsGroup.visible = true;
    } else {
      // Warm museum gallery spotlight
      scene.background = new THREE.Color('#20242A');
      scene.fog = new THREE.Fog('#20242A', 22, 46);
      renderer.toneMappingExposure = 1.15;
      scene.environmentIntensity = 0.72;

      hemi.color.set('#DCE8FA');
      hemi.groundColor.set('#2E2620');
      hemi.intensity = 0.45;

      keyLight.color.set('#FFEBD2');
      keyLight.intensity = 2.35;
      keyLight.position.set(8, 15, 10);

      fillLight.color.set('#8BBCEB');
      fillLight.intensity = 0.55;

      rimLight.color.set('#FFD49E');
      rimLight.intensity = 1.25;

      floorMat.map = null;
      floorMat.color.set('#2B3038');
      floorMat.roughness = 0.48;
      floorMat.clearcoat = 0.25;
      floorMat.clearcoatRoughness = 0.35;
      floorMat.needsUpdate = true;
      if (ringsGroup) ringsGroup.visible = true;
    }
  }, [lightingPreset]);

  // Camera reset trigger
  useEffect(() => {
    if (resetSignal > 0 && cameraRef.current && controlsRef.current) {
      cameraRef.current.position.set(...model.cameraPos);
      controlsRef.current.target.set(...model.cameraTarget);
      controlsRef.current.update();
    }
  }, [resetSignal, model]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 360;
    const height = container.clientHeight || 360;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(...model.cameraPos);
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.06;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    // Studio HDRI softbox reflections via PMREMGenerator + RoomEnvironment
    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envRT = pmrem.fromScene(roomEnv, 0.04);
    scene.environment = envRT.texture;
    scene.environmentIntensity = 0.88;
    roomEnv.dispose();
    pmrem.dispose();

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.065;
    controls.minDistance = 4.0;
    controls.maxDistance = 24;
    controls.maxPolarAngle = Math.PI / 2 - 0.03;
    controls.target.set(...model.cameraTarget);
    controls.update();
    controlsRef.current = controls;

    // Studio 3-point + hemisphere lighting rig
    const hemi = new THREE.HemisphereLight('#FFFDF6', '#C9A87E', 0.72);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight('#FFF6E6', 1.85);
    keyLight.position.set(9.5, 14.5, 11);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.width = 2048;
    keyLight.shadow.mapSize.height = 2048;
    keyLight.shadow.camera.near = 2;
    keyLight.shadow.camera.far = 36;
    const d = 8.5;
    keyLight.shadow.camera.left = -d;
    keyLight.shadow.camera.right = d;
    keyLight.shadow.camera.top = d;
    keyLight.shadow.camera.bottom = -d;
    keyLight.shadow.bias = -0.0003;
    keyLight.shadow.normalBias = 0.028;
    keyLight.shadow.radius = 3.2;
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight('#D7EAFE', 0.52);
    fillLight.position.set(-10, 9, 6);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight('#FFE6C4', 0.82);
    rimLight.position.set(-8, 10, -11);
    scene.add(rimLight);

    // Tabletop surface
    const floorGeo = new THREE.CircleGeometry(22, 72);
    floorGeo.rotateX(-Math.PI / 2);
    const floorMat = new THREE.MeshPhysicalMaterial({
      color: '#F2DEC3',
      roughness: 0.68,
      metalness: 0.0,
      clearcoat: 0.16,
      clearcoatRoughness: 0.45,
    });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.receiveShadow = true;
    scene.add(floor);

    // Subtle soft ambient occlusion contact shadow grounding the model
    const aoTex = createContactShadowTexture();
    const aoPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(8.5, 8.5).rotateX(-Math.PI / 2),
      new THREE.MeshBasicMaterial({
        map: aoTex,
        transparent: true,
        depthWrite: false,
        opacity: 0.82,
      })
    );
    aoPlane.position.y = 0.006;
    scene.add(aoPlane);

    // Drafting rings (visible in studio / gallery modes)
    const ringsGroup = new THREE.Group();
    const ringMat = new THREE.MeshBasicMaterial({
      color: '#B8AE9A',
      transparent: true,
      opacity: 0.36,
      side: THREE.DoubleSide,
    });
    for (const radius of [3.6, 6.6, 9.6]) {
      const rGeo = new THREE.RingGeometry(radius - 0.024, radius + 0.024, 72);
      rGeo.rotateX(-Math.PI / 2);
      const rMesh = new THREE.Mesh(rGeo, ringMat);
      rMesh.position.y = 0.01;
      ringsGroup.add(rMesh);
    }
    scene.add(ringsGroup);

    lightingRefs.current = {
      scene,
      renderer,
      hemi,
      keyLight,
      fillLight,
      rimLight,
      floor,
      ringsGroup,
    };

    // Apply initial lighting preset immediately
    const initialPreset = stateRef.current.lightingPreset;
    if (initialPreset === 'woodtable') {
      scene.background = new THREE.Color('#EFE8DA');
      scene.fog = new THREE.Fog('#EFE8DA', 22, 46);
      floorMat.map = getOakTableTexture();
      ringsGroup.visible = false;
    } else if (initialPreset === 'studio') {
      scene.background = new THREE.Color('#F3EFE6');
      scene.fog = new THREE.Fog('#F3EFE6', 24, 50);
      floorMat.color.set('#EAE3D4');
      floorMat.roughness = 0.86;
      ringsGroup.visible = true;
    } else {
      scene.background = new THREE.Color('#20242A');
      scene.fog = new THREE.Fog('#20242A', 22, 46);
      floorMat.color.set('#2B3038');
      floorMat.roughness = 0.48;
      ringsGroup.visible = true;
    }

    // Build model hierarchy
    const modelRoot = new THREE.Group();
    scene.add(modelRoot);

    const groupMap = new Map<string, THREE.Group>();
    const groupDefs = new Map(model.motionGroups.map((g) => [g.id, g]));

    for (const gDef of model.motionGroups) {
      const g = new THREE.Group();
      g.position.set(...gDef.pivot);
      groupMap.set(gDef.id, g);
    }
    for (const gDef of model.motionGroups) {
      const g = groupMap.get(gDef.id)!;
      if (gDef.parentId && groupMap.has(gDef.parentId)) {
        groupMap.get(gDef.parentId)!.add(g);
      } else {
        modelRoot.add(g);
      }
    }

    // Create parts
    const partHandles: PartHandle[] = [];
    const motorButtons: { rev?: THREE.Mesh; stop?: THREE.Mesh; fwd?: THREE.Mesh } = {};
    const sharedMats = getBrioMaterials();

    for (const p of model.parts) {
      const meshObj = createPartMesh(p.partType);
      meshObj.position.set(...p.pos);
      if (p.rot) meshObj.rotation.set(...p.rot);
      if (p.scale) meshObj.scale.set(...p.scale);

      const clonedMats: ClonedMatEntry[] = [];
      meshObj.traverse((child) => {
        if ((child as THREE.Mesh).isMesh) {
          const m = child as THREE.Mesh;
          if (p.partType === 'motor_unit') {
            if (m.name === 'motor_btn_reverse') motorButtons.rev = m;
            if (m.name === 'motor_btn_stop') motorButtons.stop = m;
            if (m.name === 'motor_btn_forward') motorButtons.fwd = m;
          }
          if (m.material && !Array.isArray(m.material)) {
            const cloned = m.material.clone() as THREE.MeshStandardMaterial;
            m.material = cloned;
            clonedMats.push({
              mat: cloned,
              origTransparent: cloned.transparent,
              origOpacity: cloned.opacity,
            });
          }
        }
      });

      const parent = p.groupId && groupMap.has(p.groupId) ? groupMap.get(p.groupId)! : modelRoot;
      parent.add(meshObj);

      partHandles.push({
        step: p.step,
        obj: meshObj,
        basePos: new THREE.Vector3(...p.pos),
        explodeVec: new THREE.Vector3(...(p.explode || [0, 1.0, 0])),
        materials: clonedMats,
      });
    }

    // Build optional 3D dynamic effects
    const effectUpdaters: Array<(phase: number, dt: number, active: boolean, dir: number) => void> = [];

    for (const eff of model.effects || []) {
      if (eff.type === 'road_scroll') {
        const trackGroup = new THREE.Group();
        const stripes: THREE.Mesh[] = [];
        const stripeGeo = new THREE.BoxGeometry(0.95, 0.02, 0.22);
        const stripeMat = new THREE.MeshBasicMaterial({
          color: '#A99272',
          transparent: true,
          opacity: 0.45,
        });
        for (let i = -5; i <= 5; i++) {
          const s = new THREE.Mesh(stripeGeo, stripeMat);
          s.position.set(i * 1.8, 0.014, 0);
          trackGroup.add(s);
          stripes.push(s);
        }
        scene.add(trackGroup);
        let offset = 0;
        effectUpdaters.push((_p, dt, active, dir) => {
          trackGroup.visible = true;
          if (active) {
            offset = (offset - dir * dt * 4.5 * stateRef.current.motorSpeed) % 1.8;
          }
          stripes.forEach((s, idx) => {
            s.position.x = (idx - 5) * 1.8 + offset;
          });
        });
      }

      if (eff.type === 'airflow') {
        const airGroup = new THREE.Group();
        airGroup.position.set(...eff.origin);
        const streaks: Array<{ mesh: THREE.Mesh; offset: number; y: number; x: number }> = [];
        const sGeo = new THREE.CylinderGeometry(0.032, 0.032, 1.35, 10).rotateX(Math.PI / 2);
        const sMat = new THREE.MeshBasicMaterial({
          color: eff.color || '#38BDF8',
          transparent: true,
          opacity: 0.42,
        });
        for (let i = 0; i < 8; i++) {
          const m = new THREE.Mesh(sGeo, sMat.clone());
          const angle = (i / 8) * Math.PI * 2;
          const r = 0.55 + (i % 3) * 0.45;
          const x = Math.cos(angle) * r;
          const y = Math.sin(angle) * r;
          airGroup.add(m);
          streaks.push({ mesh: m, offset: i * 0.65, x, y });
        }
        scene.add(airGroup);
        let flowTime = 0;
        effectUpdaters.push((_p, dt, active, dir) => {
          airGroup.visible = active;
          if (!active) return;
          flowTime += dt * 4.2 * stateRef.current.motorSpeed;
          for (const st of streaks) {
            const t = (flowTime + st.offset) % 3.6;
            st.mesh.position.set(st.x, st.y, dir >= 0 ? t : 3.6 - t);
            const mat = st.mesh.material as THREE.MeshBasicMaterial;
            mat.opacity = Math.sin((t / 3.6) * Math.PI) * 0.5;
          }
        });
      }

      if (eff.type === 'radar_waves') {
        const waveGroup = new THREE.Group();
        waveGroup.position.set(...eff.origin);
        const rings: THREE.Mesh[] = [];
        for (let i = 0; i < 3; i++) {
          const g = new THREE.RingGeometry(0.55, 0.66, 40);
          g.rotateX(-Math.PI / 2);
          const m = new THREE.Mesh(
            g,
            new THREE.MeshBasicMaterial({
              color: eff.color || '#10B981',
              transparent: true,
              opacity: 0.48,
              side: THREE.DoubleSide,
            })
          );
          waveGroup.add(m);
          rings.push(m);
        }
        scene.add(waveGroup);
        let wt = 0;
        effectUpdaters.push((_p, dt, active) => {
          waveGroup.visible = active;
          if (!active) return;
          wt += dt * 1.1 * stateRef.current.motorSpeed;
          rings.forEach((r, idx) => {
            const p = (wt + idx / 3) % 1;
            const sc = 1 + p * 5.2;
            r.scale.set(sc, sc, sc);
            (r.material as THREE.MeshBasicMaterial).opacity = (1 - p) * 0.46;
          });
        });
      }

      if (eff.type === 'drum_beats') {
        const beatGroup = new THREE.Group();
        beatGroup.position.set(...eff.origin);
        const leftRing = new THREE.Mesh(
          new THREE.RingGeometry(0.32, 0.44, 28).rotateX(-Math.PI / 2),
          new THREE.MeshBasicMaterial({
            color: '#F59E0B',
            transparent: true,
            opacity: 0,
            side: THREE.DoubleSide,
          })
        );
        leftRing.position.set(0, 0.14, 0.72);
        const rightRing = leftRing.clone();
        rightRing.material = (leftRing.material as THREE.MeshBasicMaterial).clone();
        rightRing.position.set(0, 0.14, -0.72);
        beatGroup.add(leftRing, rightRing);
        scene.add(beatGroup);

        let lastBeatHalf = -1;
        effectUpdaters.push((phase, _dt, active) => {
          beatGroup.visible = active;
          if (!active) return;
          const beatVal = Math.abs(phase * 4.5);
          const halfIdx = Math.floor(beatVal / Math.PI);
          if (halfIdx !== lastBeatHalf) {
            lastBeatHalf = halfIdx;
            soundEngine.playWoodClick(halfIdx % 2 === 0 ? 440 : 540);
          }
          const frac = (beatVal % Math.PI) / Math.PI;
          const isLeft = halfIdx % 2 === 0;
          const activeRing = isLeft ? leftRing : rightRing;
          const idleRing = isLeft ? rightRing : leftRing;
          const sc = 0.8 + frac * 1.8;
          activeRing.scale.set(sc, sc, sc);
          (activeRing.material as THREE.MeshBasicMaterial).opacity = (1 - frac) * 0.72;
          (idleRing.material as THREE.MeshBasicMaterial).opacity = 0;
        });
      }

      if (eff.type === 'mixer_tumble') {
        const tumbleGroup = new THREE.Group();
        tumbleGroup.position.set(...eff.origin);
        const ringMats = [
          sharedMats.ringPink,
          sharedMats.ringYellow,
          sharedMats.ringBlue,
          sharedMats.greenPlastic,
        ];
        const pieces: Array<{ mesh: THREE.Mesh; seed: number }> = [];
        for (let i = 0; i < 6; i++) {
          const m = new THREE.Mesh(
            new THREE.TorusGeometry(0.19, 0.075, 14, 24),
            ringMats[i % ringMats.length]
          );
          m.castShadow = true;
          tumbleGroup.add(m);
          pieces.push({ mesh: m, seed: i * 1.15 });
        }
        scene.add(tumbleGroup);
        effectUpdaters.push((phase, _dt, active) => {
          for (const pc of pieces) {
            const a = phase * 2.6 + pc.seed;
            const r = 0.42;
            pc.mesh.position.set(
              Math.sin(pc.seed * 2) * 0.72,
              active ? Math.sin(a) * r - 0.18 : -0.52,
              Math.cos(a) * r
            );
            pc.mesh.rotation.set(a, a * 0.7, pc.seed);
          }
        });
      }
    }

    // Animation loop
    let animFrame = 0;
    const clock = new THREE.Clock();
    let motorPhase = 0;
    let explodeLerp = 0;

    const animate = () => {
      animFrame = requestAnimationFrame(animate);
      const dt = Math.min(clock.getDelta(), 0.05);
      const st = stateRef.current;

      const targetExplode = st.exploded ? 1 : 0;
      explodeLerp += (targetExplode - explodeLerp) * Math.min(1, dt * 8);

      if (st.stepFlyProgress > 0) {
        st.stepFlyProgress = Math.max(0, st.stepFlyProgress - dt * 2.4);
      }
      const flyEase = Math.pow(st.stepFlyProgress, 3);

      const motorActive = st.motorDir !== 0 && !st.exploded;
      soundEngine.updateMotor(motorActive, st.motorSpeed);
      if (motorActive) {
        motorPhase += dt * st.motorDir * st.motorSpeed;
      }

      // Depress & glow active button on top of the 3D BRIO motor unit
      if (motorButtons.rev && motorButtons.stop && motorButtons.fwd) {
        motorButtons.rev.material =
          st.motorDir === -1 ? sharedMats.motorButtonActive : sharedMats.motorButtonWhite;
        motorButtons.stop.material =
          st.motorDir === 0 ? sharedMats.motorButtonActive : sharedMats.motorButtonWhite;
        motorButtons.fwd.material =
          st.motorDir === 1 ? sharedMats.motorButtonActive : sharedMats.motorButtonWhite;
        motorButtons.rev.position.y = st.motorDir === -1 ? 0.855 : 0.9;
        motorButtons.stop.position.y = st.motorDir === 0 ? 0.855 : 0.9;
        motorButtons.fwd.position.y = st.motorDir === 1 ? 0.855 : 0.9;
      }

      // Drive kinematic motion groups
      for (const [id, grp] of groupMap.entries()) {
        const def = groupDefs.get(id);
        if (!def) continue;
        const axis = def.axis;
        if (def.type === 'spin' || def.type === 'wheelRoll' || def.type === 'counterSpin') {
          grp.rotation[axis] = motorPhase * def.speed;
        } else if (def.type === 'oscillate') {
          const amp = def.amplitude ?? 0.35;
          const off = def.phaseOffset ?? 0;
          grp.rotation[axis] = Math.sin(motorPhase * def.speed + off) * amp;
        } else if (def.type === 'translateOsc') {
          const amp = def.amplitude ?? 0.3;
          const off = def.phaseOffset ?? 0;
          grp.position[axis] =
            def.pivot[axis === 'x' ? 0 : axis === 'y' ? 1 : 2] +
            Math.sin(motorPhase * def.speed + off) * amp;
        }
      }

      // Update parts visibility, step glow & explode interpolation
      const pulse = (Math.sin(performance.now() * 0.006) * 0.5 + 0.5) * 0.25;
      for (const h of partHandles) {
        const isCurrent = !st.showAllSteps && h.step === st.activeStep;
        const isFuture = !st.showAllSteps && h.step > st.activeStep;

        if (isFuture && !st.showGhostFuture) {
          h.obj.visible = false;
          continue;
        }
        h.obj.visible = true;

        const offsetScale = explodeLerp * 1.05 + (isCurrent ? flyEase * 1.45 : 0);
        h.obj.position.copy(h.basePos).addScaledVector(h.explodeVec, offsetScale);

        for (const entry of h.materials) {
          const { mat, origTransparent, origOpacity } = entry;
          if (isFuture) {
            mat.transparent = true;
            mat.opacity = 0.14;
            mat.emissive.setHex(0x000000);
            mat.emissiveIntensity = 0;
          } else if (isCurrent) {
            mat.transparent = origTransparent;
            mat.opacity = origOpacity;
            mat.emissive.setHex(0xd97706);
            mat.emissiveIntensity = 0.12 + pulse;
          } else {
            mat.transparent = origTransparent;
            mat.opacity = origOpacity;
            mat.emissive.setHex(0x000000);
            mat.emissiveIntensity = 0;
          }
        }
      }

      for (const upd of effectUpdaters) {
        upd(motorPhase, dt, motorActive, st.motorDir);
      }

      controls.autoRotate = st.autoOrbit;
      controls.autoRotateSpeed = 1.4;
      controls.update();

      renderer.render(scene, camera);
    };

    animate();

    const ro = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = Math.max(100, entry.contentRect.width);
        const h = Math.max(100, entry.contentRect.height);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      }
    });
    ro.observe(container);

    return () => {
      cancelAnimationFrame(animFrame);
      ro.disconnect();
      controls.dispose();
      envRT.dispose();
      aoTex.dispose();
      renderer.dispose();
      soundEngine.stopMotor();
    };
  }, [model]);

  return (
    <div
      ref={containerRef}
      className="viewport-canvas-host"
      aria-label={`${model.name} 3D 互動模擬視窗`}
    />
  );
};
