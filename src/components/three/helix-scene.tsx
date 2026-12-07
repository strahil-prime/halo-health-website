'use client';

/* eslint-disable react-hooks/immutability, react-hooks/purity -- Three.js is
   imperative: scenes are mutated every frame and seeded geometry uses
   Math.random once inside useMemo. */

import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useEffect, useLayoutEffect, useMemo, useRef } from 'react';
import {
  AdditiveBlending,
  BufferAttribute,
  BufferGeometry,
  CatmullRomCurve3,
  Color,
  CylinderGeometry,
  InstancedMesh,
  MathUtils,
  MeshPhysicalMaterial,
  Object3D,
  PMREMGenerator,
  Quaternion,
  SphereGeometry,
  TubeGeometry,
  Vector3,
  type Group,
  type Points,
} from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

/** Shared with the section: where the pointer is, and the scroll spin. */
export interface HelixInput {
  /** Pointer position over the section, -1…1 on each axis. */
  pointer: { x: number; y: number };
  /** Extra turn in radians, from scroll or touch (phones). */
  spin: number;
  /** One-off kicks (a click): added to the spin velocity, then cleared. */
  impulse: number;
}

export interface HelixSceneProps {
  /** Render frames (false while hidden, so it costs nothing). */
  running: boolean;
  input: React.RefObject<HelixInput>;
  onReady: () => void;
  background: string;
}

const helix = { turns: 3.2, radius: 1.25, height: 17, rungs: 34 } as const;

function strandPoint(t: number, strand: 0 | 1) {
  const angle = t * helix.turns * Math.PI * 2 + strand * Math.PI;
  return new Vector3(
    Math.cos(angle) * helix.radius,
    (t - 0.5) * helix.height,
    Math.sin(angle) * helix.radius,
  );
}

function useGlass() {
  return useMemo(
    () =>
      new MeshPhysicalMaterial({
        color: new Color('#e8f1f5'),
        metalness: 0,
        roughness: 0.1,
        // Glass in front of deep navy would read as navy; keep some body
        // colour and a pale sheen so the strands stay luminous.
        transmission: 0.9,
        thickness: 0.5,
        ior: 1.42,
        attenuationColor: new Color('#d3e4ec'),
        attenuationDistance: 6,
        sheen: 0.45,
        sheenColor: new Color('#bfd8e6'),
        sheenRoughness: 0.35,
        clearcoat: 1,
        clearcoatRoughness: 0.04,
        iridescence: 0.55,
        iridescenceIOR: 1.3,
        specularIntensity: 1,
        envMapIntensity: 2.2,
      }),
    [],
  );
}

/** Image-based lighting from a generated studio room: no files to download. */
function Lighting() {
  const { gl, scene } = useThree();
  useEffect(() => {
    const pmrem = new PMREMGenerator(gl);
    const env = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = env;
    return () => {
      env.dispose();
      pmrem.dispose();
    };
  }, [gl, scene]);
  return (
    <>
      <ambientLight intensity={0.25} />
      <directionalLight position={[6, 8, 6]} intensity={2.4} color="#fff6ea" />
      <directionalLight
        position={[-6, -3, -4]}
        intensity={1.6}
        color="#7fa6c0"
      />
    </>
  );
}

function Strands() {
  const glass = useGlass();
  const rungMesh = useRef<InstancedMesh>(null);
  const nodeMesh = useRef<InstancedMesh>(null);

  const tubes = useMemo(
    () =>
      ([0, 1] as const).map((strand) => {
        const points = Array.from({ length: 160 }, (_, i) =>
          strandPoint(i / 159, strand),
        );
        return new TubeGeometry(
          new CatmullRomCurve3(points),
          520,
          0.17,
          28,
          false,
        );
      }),
    [],
  );
  const rungGeometry = useMemo(
    () => new CylinderGeometry(0.075, 0.075, 1, 18, 1),
    [],
  );
  const nodeGeometry = useMemo(() => new SphereGeometry(0.2, 32, 24), []);

  useLayoutEffect(() => {
    const dummy = new Object3D();
    const up = new Vector3(0, 1, 0);
    for (let i = 0; i < helix.rungs; i++) {
      const t = (i + 0.5) / helix.rungs;
      const a = strandPoint(t, 0);
      const b = strandPoint(t, 1);
      const mid = a.clone().add(b).multiplyScalar(0.5);
      const dir = b.clone().sub(a);
      const length = dir.length();
      dummy.position.copy(mid);
      dummy.quaternion.copy(
        new Quaternion().setFromUnitVectors(up, dir.normalize()),
      );
      dummy.scale.set(1, length - 0.3, 1);
      dummy.updateMatrix();
      rungMesh.current?.setMatrixAt(i, dummy.matrix);
      [a, b].forEach((p, j) => {
        dummy.position.copy(p);
        dummy.quaternion.identity();
        dummy.scale.setScalar(1);
        dummy.updateMatrix();
        nodeMesh.current?.setMatrixAt(i * 2 + j, dummy.matrix);
      });
    }
    if (rungMesh.current) rungMesh.current.instanceMatrix.needsUpdate = true;
    if (nodeMesh.current) nodeMesh.current.instanceMatrix.needsUpdate = true;
  }, []);

  return (
    <group>
      {tubes.map((geometry, i) => (
        <mesh key={i} geometry={geometry} material={glass} />
      ))}
      <instancedMesh ref={rungMesh} args={[rungGeometry, glass, helix.rungs]} />
      <instancedMesh
        ref={nodeMesh}
        args={[nodeGeometry, glass, helix.rungs * 2]}
      />
    </group>
  );
}

/** Tiny bright bubbles travelling up inside the glass strands. */
function Bubbles() {
  const mesh = useRef<InstancedMesh>(null);
  const count = 90;
  const seeds = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        strand: (i % 2) as 0 | 1,
        t: Math.random(),
        speed: 0.006 + Math.random() * 0.012,
        size: 0.025 + Math.random() * 0.05,
        wobble: Math.random() * Math.PI * 2,
      })),
    [],
  );
  const dummy = useMemo(() => new Object3D(), []);
  const geometry = useMemo(() => new SphereGeometry(1, 12, 10), []);

  useFrame((state, delta) => {
    if (!mesh.current) return;
    const time = state.clock.elapsedTime;
    seeds.forEach((s, i) => {
      s.t = (s.t + s.speed * delta) % 1;
      const p = strandPoint(s.t, s.strand);
      const w = Math.sin(time * 1.4 + s.wobble) * 0.06;
      dummy.position.set(p.x + w, p.y, p.z - w);
      dummy.scale.setScalar(s.size);
      dummy.updateMatrix();
      mesh.current?.setMatrixAt(i, dummy.matrix);
    });
    mesh.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={mesh} args={[geometry, undefined, count]}>
      <meshBasicMaterial color="#f4fbff" transparent opacity={0.85} />
    </instancedMesh>
  );
}

/** Soft motes of light drifting in the deep water around the helix. */
function Motes() {
  const ref = useRef<Points>(null);
  const geometry = useMemo(() => {
    const count = 260;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 26;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 16;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 10 - 3;
    }
    const g = new BufferGeometry();
    g.setAttribute('position', new BufferAttribute(positions, 3));
    return g;
  }, []);
  useFrame((_, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y += delta * 0.01;
    ref.current.position.y = (ref.current.position.y + delta * 0.08) % 2;
  });
  return (
    <points ref={ref} geometry={geometry}>
      <pointsMaterial
        size={0.045}
        color="#cfe3ee"
        transparent
        opacity={0.55}
        depthWrite={false}
        blending={AdditiveBlending}
        sizeAttenuation
      />
    </points>
  );
}

/**
 * Motion with weight: the helix leans toward the pointer through a damped
 * spring, keeps a slow idle turn, and takes a click as a gentle push.
 */
function Rig({ input }: { input: React.RefObject<HelixInput> }) {
  const tilt = useRef<Group>(null);
  const spin = useRef<Group>(null);
  const state = useRef({
    rx: 0,
    ry: 0,
    vx: 0,
    vy: 0,
    turn: 0,
    turnV: 0,
    scroll: 0,
  });

  useFrame((_, rawDelta) => {
    const delta = Math.min(rawDelta, 1 / 30);
    const s = state.current;
    const io = input.current;
    if (!io || !tilt.current || !spin.current) return;

    // Spring toward the pointer (stiffness k, damping c).
    const k = 14;
    const c = 6.5;
    const tx = io.pointer.y * 0.32;
    const ty = io.pointer.x * 0.55;
    s.vx += ((tx - s.rx) * k - s.vx * c) * delta;
    s.vy += ((ty - s.ry) * k - s.vy * c) * delta;
    s.rx += s.vx * delta;
    s.ry += s.vy * delta;
    tilt.current.rotation.x = s.rx;
    tilt.current.rotation.y = s.ry;

    // Idle turn plus click impulses, eased back to the idle speed.
    if (io.impulse) {
      s.turnV += io.impulse;
      io.impulse = 0;
    }
    s.turnV = MathUtils.damp(s.turnV, 0.16, 1.6, delta);
    s.turn += s.turnV * delta;
    s.scroll = MathUtils.damp(s.scroll, io.spin, 5, delta);
    spin.current.rotation.y = s.turn + s.scroll;
  });

  return (
    <group rotation={[0, 0, -0.62]} position={[3.2, 0, -1.5]}>
      <group ref={tilt}>
        <group ref={spin}>
          <Strands />
          <Bubbles />
        </group>
      </group>
    </group>
  );
}

/** Compiles shaders and paints one frame before the section asks for it. */
function Warmup({ onReady }: { onReady: () => void }) {
  const { gl, scene, camera } = useThree();
  useEffect(() => {
    gl.compile(scene, camera);
    gl.render(scene, camera);
    const id = requestAnimationFrame(onReady);
    return () => cancelAnimationFrame(id);
  }, [gl, scene, camera, onReady]);
  return null;
}

/** The live glass helix. Loaded on demand; never import directly. */
export default function HelixScene({
  running,
  input,
  onReady,
  background,
}: HelixSceneProps) {
  return (
    <Canvas
      frameloop={running ? 'always' : 'never'}
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 13], fov: 38 }}
      gl={{
        antialias: true,
        alpha: false,
        powerPreference: 'high-performance',
      }}
      aria-hidden="true"
    >
      <color attach="background" args={[background]} />
      <fog attach="fog" args={[background, 12, 26]} />
      <Lighting />
      <Motes />
      <Rig input={input} />
      <Warmup onReady={onReady} />
    </Canvas>
  );
}
