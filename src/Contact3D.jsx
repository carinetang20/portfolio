import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Sparkles, Trail } from "@react-three/drei";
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

function ParticleField({ count = 200 }) {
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
    points.current.rotation.y = t * 0.05;
    points.current.rotation.x = Math.sin(t * 0.15) * 0.1;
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
      <pointsMaterial size={0.034} color="#ffffff" transparent opacity={0.55} sizeAttenuation depthWrite={false} />
    </points>
  );
}

function SignalRing({ radius, color, speed = 0.3, delay = 0 }) {
  const ref = useRef();
  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime * speed + delay;
    const pulse = 0.45 + Math.sin(t * 2.2) * 0.3;
    ref.current.scale.setScalar(1 + Math.sin(t) * 0.12);
    ref.current.rotation.z = t * 0.45;
    ref.current.rotation.x = Math.PI / 2.25 + Math.cos(t * 0.55) * 0.2;
    ref.current.material.opacity = pulse;
    ref.current.material.emissiveIntensity = 1.2 + Math.sin(t * 2) * 0.5;
  });

  return (
    <mesh ref={ref}>
      <torusGeometry args={[radius, 0.028, 14, 128]} />
      <meshStandardMaterial color={color} emissive={color} emissiveIntensity={1.5} transparent opacity={0.7} />
    </mesh>
  );
}

function ExpandingPulse({ color, speed = 0.6, phase = 0 }) {
  const ref = useRef();
  useFrame((state) => {
    if (!ref.current) return;
    const t = (state.clock.elapsedTime * speed + phase) % 3;
    const s = 0.4 + t * 1.1;
    ref.current.scale.setScalar(s);
    ref.current.material.opacity = Math.max(0, 0.55 - t * 0.18);
    ref.current.rotation.x = Math.PI / 2;
  });
  return (
    <mesh ref={ref}>
      <ringGeometry args={[0.9, 1.0, 64]} />
      <meshBasicMaterial color={color} transparent opacity={0.4} side={THREE.DoubleSide} />
    </mesh>
  );
}

function MessageOrb({ position, color, speed = 1 }) {
  const ref = useRef();
  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime * speed;
    ref.current.position.y = position[1] + Math.sin(t) * 0.4;
    ref.current.position.x = position[0] + Math.cos(t * 0.6) * 0.15;
    ref.current.rotation.y = t * 0.7;
    ref.current.rotation.x = Math.sin(t * 0.8) * 0.35;
  });

  return (
    <Float speed={2.2} rotationIntensity={0.7} floatIntensity={1.4}>
      <group ref={ref} position={position}>
        <mesh>
          <sphereGeometry args={[0.38, 28, 28]} />
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={0.85}
            roughness={0.18}
            metalness={0.5}
            transparent
            opacity={0.88}
          />
        </mesh>
        <mesh position={[0, 0, 0.3]}>
          <planeGeometry args={[0.45, 0.3]} />
          <meshBasicMaterial color="#ffffff" transparent opacity={0.6} />
        </mesh>
      </group>
    </Float>
  );
}

function Envelope({ position, color, speed = 1 }) {
  const ref = useRef();
  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime * speed;
    ref.current.rotation.y = Math.sin(t * 0.55) * 0.55;
    ref.current.rotation.z = Math.cos(t * 0.4) * 0.12;
    ref.current.position.y = position[1] + Math.cos(t * 0.95) * 0.28;
    ref.current.position.x = position[0] + Math.sin(t * 0.5) * 0.12;
  });

  return (
    <Float speed={1.7} floatIntensity={1.2} rotationIntensity={0.5}>
      <group ref={ref} position={position}>
        <mesh>
          <boxGeometry args={[0.95, 0.62, 0.08]} />
          <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.4} roughness={0.28} metalness={0.45} />
        </mesh>
        <mesh position={[0, 0.06, 0.05]} rotation={[0.18, 0, 0]}>
          <coneGeometry args={[0.5, 0.36, 3]} />
          <meshStandardMaterial color="#f4f4f5" emissive={color} emissiveIntensity={0.18} transparent opacity={0.78} />
        </mesh>
      </group>
    </Float>
  );
}

function FlyingMessage({ color, radius = 3, speed = 0.45, phase = 0 }) {
  const ref = useRef();
  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime * speed + phase;
    ref.current.position.set(
      Math.cos(t) * radius,
      Math.sin(t * 1.4) * 0.9,
      Math.sin(t) * radius * 0.55
    );
    ref.current.rotation.y = t;
  });

  return (
    <Trail width={0.28} length={7} color={color} attenuation={(w) => w * w} decay={1.15}>
      <mesh ref={ref}>
        <octahedronGeometry args={[0.12, 0]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={2.2} />
      </mesh>
    </Trail>
  );
}

function ParallaxGroup({ children }) {
  const ref = useRef();
  const pointer = usePointer();
  useFrame(() => {
    if (!ref.current) return;
    ref.current.rotation.y += (pointer.current.x * 0.28 - ref.current.rotation.y) * 0.045;
    ref.current.rotation.x += (pointer.current.y * 0.14 - ref.current.rotation.x) * 0.045;
  });
  return <group ref={ref}>{children}</group>;
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.4} />
      <pointLight position={[2, 3, 3]} intensity={1.2} color={CYAN} />
      <pointLight position={[-3, 1, -2]} intensity={1} color={PINK} />
      <pointLight position={[0, 4, -2]} intensity={0.55} color={VIOLET} />

      <ParticleField />
      <Sparkles count={85} scale={[13, 9, 11]} size={3} speed={0.6} opacity={0.48} color="#ffffff" />
      <Sparkles count={35} scale={[9, 6, 8]} size={4.5} speed={0.3} opacity={0.28} color={CYAN} />

      <ParallaxGroup>
        <SignalRing radius={1.5} color={CYAN} speed={0.4} />
        <SignalRing radius={2.15} color={PINK} speed={0.26} delay={0.7} />
        <SignalRing radius={2.85} color={VIOLET} speed={0.18} delay={1.4} />
        <SignalRing radius={3.55} color={CYAN} speed={0.12} delay={2.1} />

        <ExpandingPulse color={CYAN} speed={0.55} phase={0} />
        <ExpandingPulse color={PINK} speed={0.55} phase={1} />
        <ExpandingPulse color={VIOLET} speed={0.55} phase={2} />

        <MessageOrb position={[-2.5, 0.9, -0.4]} color={CYAN} speed={1.15} />
        <MessageOrb position={[2.6, 0.35, -0.9]} color={PINK} speed={0.95} />
        <MessageOrb position={[0.5, 1.55, -1.4]} color={VIOLET} speed={1.3} />
        <MessageOrb position={[-0.8, -1.3, -0.8]} color={PINK} speed={1.05} />

        <Envelope position={[-1.4, -0.85, 0.25]} color={PINK} speed={0.9} />
        <Envelope position={[1.7, -1.05, -0.35]} color={CYAN} speed={1.1} />
        <Envelope position={[0.2, 0.2, -2.2]} color={VIOLET} speed={0.8} />

        <FlyingMessage color={CYAN} radius={3.2} speed={0.48} />
        <FlyingMessage color={PINK} radius={2.6} speed={-0.38} phase={1.8} />
        <FlyingMessage color={VIOLET} radius={3.7} speed={0.3} phase={3.2} />
        <FlyingMessage color={CYAN} radius={2.9} speed={0.55} phase={4.5} />
      </ParallaxGroup>
    </>
  );
}

export default function Contact3D() {
  return (
    <div className="page-3d-canvas" aria-hidden="true">
      <Canvas
        dpr={[1, 1.6]}
        camera={{ position: [0, 0.15, 6.8], fov: 42 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <Suspense fallback={null}>
          <Scene />
        </Suspense>
      </Canvas>
    </div>
  );
}
