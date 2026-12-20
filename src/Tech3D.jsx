import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Sparkles, Trail } from "@react-three/drei";
import { Suspense, useEffect, useMemo, useRef } from "react";
import * as THREE from "three";

const PINK = "#ff66c4";
const CYAN = "#00ffe0";
const VIOLET = "#7b5cff";

function usePointer() {
  const target = useRef({ x: 0, y: 0 });
  useEffect(() => {
    const onMove = (e) => {
      target.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      target.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);
  return target;
}

function ParallaxRig({ children }) {
  const group = useRef();
  const pointer = usePointer();
  useFrame(() => {
    if (!group.current) return;
    group.current.rotation.y += (pointer.current.x * 0.25 - group.current.rotation.y) * 0.04;
    group.current.rotation.x += (pointer.current.y * 0.12 - group.current.rotation.x) * 0.04;
  });
  return <group ref={group}>{children}</group>;
}

function ParticleField({ count = 180 }) {
  const points = useRef();
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      arr[i * 3] = (Math.random() - 0.5) * 14;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 9;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 10;
    }
    return arr;
  }, [count]);

  useFrame((state) => {
    if (!points.current) return;
    const t = state.clock.elapsedTime;
    points.current.rotation.y = t * 0.04;
    points.current.rotation.x = Math.sin(t * 0.12) * 0.08;
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial size={0.035} color="#ffffff" transparent opacity={0.55} sizeAttenuation depthWrite={false} />
    </points>
  );
}

function TechBlock({ position, color, size = [0.7, 0.7, 0.7], speed = 1, shape = "box" }) {
  const ref = useRef();
  const base = useMemo(() => new THREE.Vector3(...position), [position]);

  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime * speed;
    ref.current.rotation.x = t * 0.4;
    ref.current.rotation.y = t * 0.65;
    ref.current.position.y = base.y + Math.sin(t * 1.3) * 0.22;
    ref.current.position.x = base.x + Math.cos(t * 0.7) * 0.08;
  });

  return (
    <Float speed={1.8} rotationIntensity={0.6} floatIntensity={1.3}>
      <mesh ref={ref} position={position}>
        {shape === "octa" ? (
          <octahedronGeometry args={[0.55, 0]} />
        ) : shape === "ico" ? (
          <icosahedronGeometry args={[0.5, 0]} />
        ) : shape === "cyl" ? (
          <cylinderGeometry args={[0.35, 0.35, 0.85, 24]} />
        ) : shape === "torus" ? (
          <torusGeometry args={[0.4, 0.14, 16, 48]} />
        ) : (
          <boxGeometry args={size} />
        )}
        <MeshDistortMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.55}
          roughness={0.18}
          metalness={0.6}
          transparent
          opacity={0.88}
          distort={0.28}
          speed={2.4}
        />
      </mesh>
    </Float>
  );
}

function OrbitNode({ radius, speed, color, size = 0.12, phase = 0, yAmp = 0.5 }) {
  const ref = useRef();
  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime * speed + phase;
    ref.current.position.set(
      Math.cos(t) * radius,
      Math.sin(t * 1.5) * yAmp,
      Math.sin(t) * radius * 0.75
    );
  });
  return (
    <mesh ref={ref}>
      <sphereGeometry args={[size, 16, 16]} />
      <meshStandardMaterial color={color} emissive={color} emissiveIntensity={1.6} roughness={0.2} />
    </mesh>
  );
}

function Comet({ color, radius = 3, speed = 0.55, phase = 0 }) {
  const ref = useRef();
  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime * speed + phase;
    ref.current.position.set(Math.cos(t) * radius, Math.sin(t * 1.3) * 0.7, Math.sin(t) * radius * 0.6);
  });
  return (
    <Trail width={0.32} length={8} color={color} attenuation={(w) => w * w} decay={1.1}>
      <mesh ref={ref}>
        <sphereGeometry args={[0.07, 14, 14]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={2.4} />
      </mesh>
    </Trail>
  );
}

function StackRing({ radius, color, speed = 0.2, tube = 0.018 }) {
  const ref = useRef();
  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime;
    ref.current.rotation.z = t * speed;
    ref.current.rotation.x = Math.PI / 2.5 + Math.sin(t * 0.4) * 0.25;
    ref.current.rotation.y = Math.cos(t * 0.25) * 0.2;
  });
  return (
    <mesh ref={ref}>
      <torusGeometry args={[radius, tube, 14, 120]} />
      <meshStandardMaterial color={color} emissive={color} emissiveIntensity={1.4} transparent opacity={0.72} />
    </mesh>
  );
}

function WireCore() {
  const a = useRef();
  const b = useRef();
  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (a.current) {
      a.current.rotation.y = t * 0.3;
      a.current.rotation.x = t * 0.15;
      a.current.scale.setScalar(1.2 + Math.sin(t * 1.5) * 0.06);
    }
    if (b.current) {
      b.current.rotation.y = -t * 0.22;
      b.current.rotation.z = t * 0.18;
    }
  });
  return (
    <group position={[0, 0.2, -1.2]}>
      <mesh ref={a}>
        <icosahedronGeometry args={[1, 0]} />
        <meshStandardMaterial color={CYAN} emissive={CYAN} emissiveIntensity={0.45} wireframe transparent opacity={0.35} />
      </mesh>
      <mesh ref={b} scale={1.55}>
        <dodecahedronGeometry args={[1, 0]} />
        <meshStandardMaterial color={PINK} emissive={PINK} emissiveIntensity={0.35} wireframe transparent opacity={0.22} />
      </mesh>
    </group>
  );
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.4} />
      <pointLight position={[4, 3, 2]} intensity={1.2} color={CYAN} />
      <pointLight position={[-3, 2, -2]} intensity={1} color={PINK} />
      <pointLight position={[0, -2, 3]} intensity={0.6} color={VIOLET} />

      <ParticleField />
      <Sparkles count={80} scale={[13, 9, 11]} size={2.8} speed={0.55} opacity={0.45} />

      <ParallaxRig>
        <WireCore />
        <StackRing radius={2.2} color={CYAN} speed={0.22} />
        <StackRing radius={2.9} color={PINK} speed={-0.14} />
        <StackRing radius={3.6} color={VIOLET} speed={0.1} tube={0.014} />
        <StackRing radius={1.5} color={CYAN} speed={0.35} tube={0.022} />

        <TechBlock position={[-2.4, 0.9, -0.6]} color={CYAN} size={[0.9, 0.5, 0.5]} />
        <TechBlock position={[2.3, 0.4, -0.3]} color={PINK} shape="octa" speed={1.15} />
        <TechBlock position={[0.3, 1.6, -1.5]} color={VIOLET} shape="ico" speed={0.9} />
        <TechBlock position={[-1.6, -0.9, 0.3]} color={PINK} shape="cyl" speed={1.25} />
        <TechBlock position={[1.7, -1.0, -1.0]} color={CYAN} shape="torus" speed={0.85} />
        <TechBlock position={[-0.4, -1.4, -1.8]} color={VIOLET} size={[0.55, 0.55, 0.55]} speed={1.1} />
        <TechBlock position={[2.6, 1.3, -1.8]} color={CYAN} shape="octa" speed={0.75} />

        <OrbitNode radius={2.6} speed={0.4} color={CYAN} />
        <OrbitNode radius={3.1} speed={-0.28} color={PINK} phase={1.1} size={0.1} />
        <OrbitNode radius={2.0} speed={0.5} color={VIOLET} phase={2.2} size={0.14} yAmp={0.7} />
        <OrbitNode radius={3.5} speed={0.2} color={CYAN} phase={0.5} size={0.09} />
        <OrbitNode radius={2.8} speed={-0.35} color={PINK} phase={3.1} size={0.11} />

        <Comet color={CYAN} radius={3.3} speed={0.5} />
        <Comet color={PINK} radius={2.7} speed={-0.4} phase={2} />
        <Comet color={VIOLET} radius={3.8} speed={0.28} phase={4} />
      </ParallaxRig>
    </>
  );
}

export default function Tech3D() {
  return (
    <div className="page-3d-canvas" aria-hidden="true">
      <Canvas
        dpr={[1, 1.6]}
        camera={{ position: [0, 0.35, 7.2], fov: 42 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <Suspense fallback={null}>
          <Scene />
        </Suspense>
      </Canvas>
    </div>
  );
}
