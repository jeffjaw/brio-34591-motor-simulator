import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { BrioModelDef, MotorDirection } from '../types/brio';
import { createPartMesh } from '../engine/partGeometries';
import { getBrioMaterials } from '../engine/materials';
import { soundEngine } from '../engine/sound';

interface BrioViewport3DProps {
  model: BrioModelDef;
  activeStep: number;
  showAllSteps: boolean;
  showGhostFuture: boolean;
  motorDir: MotorDirection;
  motorSpeed: number;
  exploded: boolean;
  autoOrbit: boolean;
  resetSignal: number;
}

interface PartHandle {
  step: number;
  obj: THREE.Object3D;
  basePos: THREE.Vector3;
  explodeVec: THREE.Vector3;
  materials: THREE.MeshStandardMaterial[];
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
  resetSignal,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);

  // Live animation refs to avoid recreating WebGL scene on UI control changes
  const stateRef = useRef({
    activeStep,
    showAllSteps,
    showGhostFuture,
    motorDir,
    motorSpeed,
    exploded,
    autoOrbit,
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
  }, [activeStep, showAllSteps, showGhostFuture, motorDir, motorSpeed, exploded, autoOrbit]);

  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);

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

    // Scene & warm Scandinavian studio backdrop
    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#F3EFE6');
    scene.fog = new THREE.Fog('#F3EFE6', 24, 52);

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(...model.cameraPos);
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.07;
    controls.minDistance = 4.2;
    controls.maxDistance = 24;
    controls.maxPolarAngle = Math.PI / 2 - 0.03;
    controls.target.set(...model.cameraTarget);
    controls.update();
    controlsRef.current = controls;

    // Warm studio 3-point lighting
    const hemi = new THREE.HemisphereLight('#FFFDF8', '#D8CCB8', 0.95);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight('#FFF7EA', 1.45);
    keyLight.position.set(10, 16, 12);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.width = 1024;
    keyLight.shadow.mapSize.height = 1024;
    keyLight.shadow.camera.near = 2;
    keyLight.shadow.camera.far = 38;
    const d = 10;
    keyLight.shadow.camera.left = -d;
    keyLight.shadow.camera.right = d;
    keyLight.shadow.camera.top = d;
    keyLight.shadow.camera.bottom = -d;
    keyLight.shadow.bias = -0.0005;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight('#D6EBFF', 0.55);
    rimLight.position.set(-10, 8, -10);
    scene.add(rimLight);

    // Drafting mat workbench floor
    const floorGeo = new THREE.CircleGeometry(18, 64);
    floorGeo.rotateX(-Math.PI / 2);
    const floorMat = new THREE.MeshStandardMaterial({
      color: '#EAE3D4',
      roughness: 0.92,
      metalness: 0.0,
    });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.receiveShadow = true;
    scene.add(floor);

    // Subtle concentric workbench reference rings
    const ringMat = new THREE.MeshBasicMaterial({
      color: '#D5CBB8',
      transparent: true,
      opacity: 0.55,
      side: THREE.DoubleSide,
    });
    for (const radius of [3.5, 6.5, 9.5]) {
      const rGeo = new THREE.RingGeometry(radius - 0.03, radius + 0.03, 64);
      rGeo.rotateX(-Math.PI / 2);
      const rMesh = new THREE.Mesh(rGeo, ringMat);
      rMesh.position.y = 0.008;
      scene.add(rMesh);
    }

    // Build model hierarchy
    const modelRoot = new THREE.Group();
    scene.add(modelRoot);

    const groupMap = new Map<string, THREE.Group>();
    const groupDefs = new Map(model.motionGroups.map((g) => [g.id, g]));

    // Pass 1: create groups
    for (const gDef of model.motionGroups) {
      const g = new THREE.Group();
      g.position.set(...gDef.pivot);
      groupMap.set(gDef.id, g);
    }
    // Pass 2: attach to parent or root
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
    let motorButtons: { rev?: THREE.Mesh; stop?: THREE.Mesh; fwd?: THREE.Mesh } = {};
    const sharedMats = getBrioMaterials();

    for (const p of model.parts) {
      const meshObj = createPartMesh(p.partType);
      meshObj.position.set(...p.pos);
      if (p.rot) meshObj.rotation.set(...p.rot);
      if (p.scale) meshObj.scale.set(...p.scale);

      // Clone materials per part so step highlight & ghosting don't bleed across instances
      const clonedMats: THREE.MeshStandardMaterial[] = [];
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
            clonedMats.push(cloned);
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
        const stripeGeo = new THREE.BoxGeometry(0.9, 0.02, 0.24);
        const stripeMat = new THREE.MeshBasicMaterial({ color: '#C2B49A', transparent: true, opacity: 0.7 });
        for (let i = -5; i <= 5; i++) {
          const s = new THREE.Mesh(stripeGeo, stripeMat);
          s.position.set(i * 1.8, 0.015, 0);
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
        const sGeo = new THREE.CylinderGeometry(0.035, 0.035, 1.3, 8).rotateX(Math.PI / 2);
        const sMat = new THREE.MeshBasicMaterial({
          color: eff.color || '#38BDF8',
          transparent: true,
          opacity: 0.45,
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
            mat.opacity = Math.sin((t / 3.6) * Math.PI) * 0.55;
          }
        });
      }

      if (eff.type === 'radar_waves') {
        const waveGroup = new THREE.Group();
        waveGroup.position.set(...eff.origin);
        const rings: THREE.Mesh[] = [];
        for (let i = 0; i < 3; i++) {
          const g = new THREE.RingGeometry(0.55, 0.68, 36);
          g.rotateX(-Math.PI / 2);
          const m = new THREE.Mesh(
            g,
            new THREE.MeshBasicMaterial({
              color: eff.color || '#10B981',
              transparent: true,
              opacity: 0.5,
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
            (r.material as THREE.MeshBasicMaterial).opacity = (1 - p) * 0.48;
          });
        });
      }

      if (eff.type === 'drum_beats') {
        const beatGroup = new THREE.Group();
        beatGroup.position.set(...eff.origin);
        const leftRing = new THREE.Mesh(
          new THREE.RingGeometry(0.32, 0.44, 24).rotateX(-Math.PI / 2),
          new THREE.MeshBasicMaterial({ color: '#F59E0B', transparent: true, opacity: 0, side: THREE.DoubleSide })
        );
        leftRing.position.set(0, 0.12, 0.72);
        const rightRing = leftRing.clone();
        rightRing.material = (leftRing.material as THREE.MeshBasicMaterial).clone();
        rightRing.position.set(0, 0.12, -0.72);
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
          (activeRing.material as THREE.MeshBasicMaterial).opacity = (1 - frac) * 0.7;
          (idleRing.material as THREE.MeshBasicMaterial).opacity = 0;
        });
      }

      if (eff.type === 'mixer_tumble') {
        const tumbleGroup = new THREE.Group();
        tumbleGroup.position.set(...eff.origin);
        const colors = ['#EE4689', '#F5C418', '#2478B8', '#43AA4F'];
        const pieces: Array<{ mesh: THREE.Mesh; seed: number }> = [];
        for (let i = 0; i < 6; i++) {
          const m = new THREE.Mesh(
            new THREE.TorusGeometry(0.19, 0.075, 10, 18),
            new THREE.MeshStandardMaterial({ color: colors[i % colors.length], roughness: 0.35 })
          );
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
    let clock = new THREE.Clock();
    let motorPhase = 0;
    let explodeLerp = 0;

    const animate = () => {
      animFrame = requestAnimationFrame(animate);
      const dt = Math.min(clock.getDelta(), 0.05);
      const st = stateRef.current;

      // Smooth explode view transition
      const targetExplode = st.exploded ? 1 : 0;
      explodeLerp += (targetExplode - explodeLerp) * Math.min(1, dt * 8);

      // Step fly-in decay
      if (st.stepFlyProgress > 0) {
        st.stepFlyProgress = Math.max(0, st.stepFlyProgress - dt * 2.4);
      }
      const flyEase = Math.pow(st.stepFlyProgress, 3);

      // Update motor sound & phase
      const motorActive = st.motorDir !== 0 && !st.exploded;
      soundEngine.updateMotor(motorActive, st.motorSpeed);
      if (motorActive) {
        motorPhase += dt * st.motorDir * st.motorSpeed;
      }

      // Update 3D motor top buttons visual highlight
      if (motorButtons.rev && motorButtons.stop && motorButtons.fwd) {
        motorButtons.rev.material =
          st.motorDir === -1 ? sharedMats.motorButtonActive : sharedMats.motorButtonWhite;
        motorButtons.stop.material =
          st.motorDir === 0 ? sharedMats.motorButtonActive : sharedMats.motorButtonWhite;
        motorButtons.fwd.material =
          st.motorDir === 1 ? sharedMats.motorButtonActive : sharedMats.motorButtonWhite;
        motorButtons.rev.position.y = st.motorDir === -1 ? 0.87 : 0.93;
        motorButtons.stop.position.y = st.motorDir === 0 ? 0.87 : 0.92;
        motorButtons.fwd.position.y = st.motorDir === 1 ? 0.87 : 0.93;
      }

      // Update kinematic motion groups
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

      // Update parts visibility, highlight & explode interpolation
      const pulse = (Math.sin(performance.now() * 0.006) * 0.5 + 0.5) * 0.28;
      for (const h of partHandles) {
        const isCurrent = !st.showAllSteps && h.step === st.activeStep;
        const isFuture = !st.showAllSteps && h.step > st.activeStep;

        if (isFuture && !st.showGhostFuture) {
          h.obj.visible = false;
          continue;
        }
        h.obj.visible = true;

        // Compute exploded + fly-in position
        const offsetScale = explodeLerp * 1.05 + (isCurrent ? flyEase * 1.45 : 0);
        h.obj.position
          .copy(h.basePos)
          .addScaledVector(h.explodeVec, offsetScale);

        // Apply material highlight or ghost opacity
        for (const mat of h.materials) {
          if (isFuture) {
            mat.transparent = true;
            mat.opacity = 0.16;
            mat.emissive.setHex(0x000000);
            mat.emissiveIntensity = 0;
          } else if (isCurrent) {
            // Preserve translucent caps natural opacity
            const isCap = mat.type === 'MeshPhysicalMaterial';
            mat.transparent = isCap;
            mat.opacity = isCap ? 0.9 : 1.0;
            mat.emissive.setHex(0xd97706);
            mat.emissiveIntensity = 0.12 + pulse;
          } else {
            const isCap = mat.type === 'MeshPhysicalMaterial';
            mat.transparent = isCap;
            mat.opacity = isCap ? 0.86 : 1.0;
            mat.emissive.setHex(0x000000);
            mat.emissiveIntensity = 0;
          }
        }
      }

      // Update visual effects
      for (const upd of effectUpdaters) {
        upd(motorPhase, dt, motorActive, st.motorDir);
      }

      // Auto orbit
      controls.autoRotate = st.autoOrbit;
      controls.autoRotateSpeed = 1.4;
      controls.update();

      renderer.render(scene, camera);
    };

    animate();

    // Responsive resize observer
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
      renderer.dispose();
      soundEngine.stopMotor();
    };
  }, [model]);

  return <div ref={containerRef} className="viewport-canvas-host" aria-label={`${model.name} 3D 互動模擬視窗`} />;
};
