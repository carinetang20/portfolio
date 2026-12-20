import { Canvas, useFrame } from "@react-three/fiber";
import { Float, RoundedBox, Sparkles, Trail } from "@react-three/drei";
import { Suspense, useEffect, useMemo, useRef } from "react";
import * as THREE from "three";

const PINK = "#ff66c4";
const CYAN = "#00ffe0";
const VIOLET = "#a78bfa";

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

function ParticleField({ count = 160 }) {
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
    points.current.rotation.y = state.clock.elapsedTime * 0.045;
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
      <pointsMaterial size={0.032} color="#ffffff" transparent opacity={0.5} sizeAttenuation depthWrite={false} />
    </points>
  );
}

function ProjectPanel3D({
  position,
  rotation = [0, 0, 0],
  color,
  scale = 1,
  speed = 1,
}) {
  const group = useRef();
  const base = useMemo(() => new THREE.Vector3(...position), [position]);

  useFrame((state) => {
    if (!group.current) return;
    const t = state.clock.elapsedTime * speed;
    group.current.position.y = base.y + Math.sin(t) * 0.28;
    group.current.position.x = base.x + Math.cos(t * 0.55) * 0.1;
    group.current.rotation.y = rotation[1] + Math.sin(t * 0.45) * 0.18;
    group.current.rotation.x = rotation[0] + Math.cos(t * 0.35) * 0.08;
  });

  return (
    <Float speed={1.6} rotationIntensity={0.45} floatIntensity={1.1}>
      <group ref={group} position={position} rotation={rotation} scale={scale}>
        <RoundedBox args={[1.65, 1.1, 0.12]} radius={0.08} smoothness={4}>
          <meshStandardMaterial
            color="#14141c"
            emissive={color}
            emissiveIntensity={0.22}
            metalness={0.45}
            roughness={0.3}
          />
        </RoundedBox>
        <mesh position={[0, 0.06, 0.07]}>
          <planeGeometry args={[1.3, 0.58]} />
          <meshBasicMaterial color={color} transparent opacity={0.4} />
        </mesh>
        {[-0.48, -0.3, -0.12].map((x, i) => (
          <mesh key={x} position={[x, 0.38, 0.08]}>
            <circleGeometry args={[0.05, 12]} />
            <meshBasicMaterial color={["#ff5f57", "#febc2e", "#28c840"][i]} />
          </mesh>
        ))}
        {[0.14, -0.04, -0.22, -0.38].map((y, i) => (
          <mesh key={y} position={[0.08, y, 0.08]}>
            <planeGeometry args={[1.0 - i * 0.12, 0.075]} />
            <meshBasicMaterial
              color={[CYAN, PINK, VIOLET, CYAN][i]}
              transparent
              opacity={0.9}
            />
          </mesh>
        ))}
      </group>
    </Float>
  );
}

function OrbitChip({ radius, speed, color, phase = 0, shape = "octa" }) {
  const ref = useRef();
  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime * speed + phase;
    ref.current.position.set(
      Math.cos(t) * radius,
      0.15 + Math.sin(t * 1.6) * 0.7,
      Math.sin(t) * radius * 0.7 - 1
    );
    ref.current.rotation.x = t * 1.2;
    ref.current.rotation.z = t * 0.8;
  });

  return (
    <Trail width={0.18} length={5} color={color} attenuation={(w) => w} decay={1.4}>
      <mesh ref={ref}>
        {shape === "tetra" ? (
          <tetrahedronGeometry args={[0.2, 0]} />
        ) : (
          <octahedronGeometry args={[0.18, 0]} />
        )}
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={1.4}
          roughness={0.18}
          metalness={0.65}
        />
      </mesh>
    </Trail>
  );
}

function Carousel({ children }) {
  const ref = useRef();
  const pointer = usePointer();
  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.y = state.clock.elapsedTime * 0.08 + pointer.current.x * 0.2;
    ref.current.rotation.x = pointer.current.y * 0.08;
  });
  return <group ref={ref}>{children}</group>;
}

function EnergyRing({ radius, color, speed }) {
  const ref = useRef();
  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime;
    ref.current.rotation.z = t * speed;
    ref.current.rotation.x = Math.PI / 2.4 + Math.sin(t * 0.4) * 0.2;
  });
  return (
    <mesh ref={ref}>
      <torusGeometry args={[radius, 0.016, 12, 100]} />
      <meshStandardMaterial color={color} emissive={color} emissiveIntensity={1.3} transparent opacity={0.65} />
    </mesh>
  );
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.45} />
      <pointLight position={[3, 4, 2]} intensity={1.15} color={CYAN} />
      <pointLight position={[-4, 1, 1]} intensity={0.95} color={PINK} />
      <pointLight position={[0, -2, 2]} intensity={0.5} color={VIOLET} />

      <ParticleField />
      <Sparkles count={90} scale={[14, 9, 12]} size={3} speed={0.45} opacity={0.5} color="#ffffff" />
      <Sparkles count={40} scale={[10, 6, 8]} size={4} speed={0.25} opacity={0.3} color={PINK} />

      <EnergyRing radius={2.4} color={CYAN} speed={0.2} />
      <EnergyRing radius={3.2} color={PINK} speed={-0.14} />
      <EnergyRing radius={3.9} color={VIOLET} speed={0.09} />

      <Carousel>
        <ProjectPanel3D position={[-2.5, 0.7, -1]} rotation={[0.1, 0.5, -0.05]} color={PINK} scale={1.05} />
        <ProjectPanel3D position={[2.3, 0.95, -1.4]} rotation={[-0.08, -0.55, 0.08]} color={CYAN} scale={0.95} speed={1.15} />
        <ProjectPanel3D position={[0.15, -1.0, -0.6]} rotation={[0.16, 0.12, 0]} color={VIOLET} scale={1.12} speed={0.85} />
        <ProjectPanel3D position={[-1.8, -0.5, -2.2]} rotation={[0.05, 0.7, 0.05]} color={CYAN} scale={0.75} speed={1.3} />
        <ProjectPanel3D position={[1.9, -0.3, -2.4]} rotation={[-0.1, -0.65, -0.04]} color={PINK} scale={0.7} speed={0.95} />
      </Carousel>

      <OrbitChip radius={3.1} speed={0.32} color={CYAN} />
      <OrbitChip radius={2.5} speed={-0.26} color={PINK} phase={1.4} shape="tetra" />
      <OrbitChip radius={3.6} speed={0.18} color={VIOLET} phase={2.6} />
      <OrbitChip radius={2.9} speed={-0.38} color={CYAN} phase={3.5} shape="tetra" />
      <OrbitChip radius={3.4} speed={0.24} color={PINK} phase={0.7} />
    </>
  );
}

export default function Projects3D() {
  return (
    <div className="page-3d-canvas" aria-hidden="true">
      <Canvas
        dpr={[1, 1.6]}
        camera={{ position: [0, 0.25, 7], fov: 42 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <Suspense fallback={null}>
          <Scene />
        </Suspense>
      </Canvas>
    </div>
  );
}
