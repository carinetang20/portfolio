import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Sparkles, Trail } from "@react-three/drei";
import { useEffect, useMemo, useRef, Suspense } from "react";
import * as THREE from "three";

const PINK = "#ff66c4";
const CYAN = "#00ffe0";

function usePointerParallax(strength = 0.4) {
  const target = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (event) => {
      target.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      target.current.y = -((event.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return { target, strength };
}

function FloatingCrystal({
  position,
  color,
  scale = 1,
  speed = 1,
  geometry = "icosahedron",
  bob = 0.25,
}) {
  const mesh = useRef();
  const base = useMemo(() => new THREE.Vector3(...position), [position]);

  useFrame((state) => {
    if (!mesh.current) return;
    const t = state.clock.elapsedTime * speed;
    mesh.current.rotation.x = t * 0.45;
    mesh.current.rotation.y = t * 0.7;
    mesh.current.rotation.z = t * 0.25;
    mesh.current.position.x = base.x + Math.sin(t * 0.8) * bob;
    mesh.current.position.y = base.y + Math.cos(t * 1.1) * bob;
    mesh.current.position.z = base.z + Math.sin(t * 0.6) * (bob * 0.5);
  });

  return (
    <Float speed={1.8 + speed} rotationIntensity={0.7} floatIntensity={1.5}>
      <mesh ref={mesh} position={position} scale={scale}>
        {geometry === "octahedron" ? (
          <octahedronGeometry args={[1, 0]} />
        ) : geometry === "torus" ? (
          <torusGeometry args={[0.75, 0.22, 24, 64]} />
        ) : geometry === "box" ? (
          <boxGeometry args={[1, 1, 1]} />
        ) : geometry === "tetra" ? (
          <tetrahedronGeometry args={[1, 0]} />
        ) : (
          <icosahedronGeometry args={[1, 0]} />
        )}
        <MeshDistortMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.55}
          roughness={0.14}
          metalness={0.6}
          transparent
          opacity={0.9}
          distort={0.34}
          speed={2.6}
        />
      </mesh>
    </Float>
  );
}

function EnergyRing({
  radius = 2.2,
  color = CYAN,
  speed = 0.25,
  tilt = [Math.PI / 2.4, 0.2, 0],
  tube = 0.018,
}) {
  const ref = useRef();

  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime;
    ref.current.rotation.z = t * speed;
    ref.current.rotation.x = tilt[0] + Math.sin(t * 0.4) * 0.28;
    ref.current.rotation.y = tilt[1] + Math.cos(t * 0.3) * 0.18;
  });

  return (
    <mesh ref={ref} rotation={tilt}>
      <torusGeometry args={[radius, tube, 16, 140]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={1.5}
        transparent
        opacity={0.78}
        roughness={0.2}
        metalness={0.85}
      />
    </mesh>
  );
}

function TwistingKnot() {
  const ref = useRef();

  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime;
    ref.current.rotation.x = t * 0.35;
    ref.current.rotation.y = t * 0.55;
    ref.current.position.y = Math.sin(t * 0.9) * 0.2;
  });

  return (
    <Float speed={2.2} rotationIntensity={0.8} floatIntensity={1.2}>
      <mesh ref={ref} position={[2.9, 0.2, -1.6]} scale={0.28}>
        <torusKnotGeometry args={[1, 0.28, 128, 24]} />
        <MeshDistortMaterial
          color={CYAN}
          emissive={PINK}
          emissiveIntensity={0.4}
          roughness={0.15}
          metalness={0.7}
          distort={0.2}
          speed={1.8}
          transparent
          opacity={0.85}
        />
      </mesh>
    </Float>
  );
}

function ParticleField() {
  const points = useRef();
  const count = 240;

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      arr[i * 3] = (Math.random() - 0.5) * 12;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 9;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 9;
    }
    return arr;
  }, []);

  useFrame((state) => {
    if (!points.current) return;
    const t = state.clock.elapsedTime;
    points.current.rotation.y = t * 0.055;
    points.current.rotation.x = Math.sin(t * 0.15) * 0.1;
    points.current.rotation.z = Math.cos(t * 0.1) * 0.04;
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
      <pointsMaterial
        size={0.038}
        color="#ffffff"
        transparent
        opacity={0.6}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

function OrbitingOrbs({ count = 7, radius = 2.55, speed = 0.28, tilt = 0.45 }) {
  const group = useRef();

  useFrame((state) => {
    if (!group.current) return;
    const t = state.clock.elapsedTime;
    group.current.rotation.y = t * speed;
    group.current.rotation.x = Math.sin(t * 0.35) * 0.12;
  });

  return (
    <group ref={group} rotation={[tilt, 0, 0.15]}>
      {Array.from({ length: count }).map((_, i) => {
        const angle = (i / count) * Math.PI * 2;
        const color = i % 2 === 0 ? PINK : CYAN;
        const r = radius + (i % 3) * 0.08;
        return (
          <mesh
            key={i}
            position={[
              Math.cos(angle) * r,
              Math.sin(angle * 1.6) * 0.35,
              Math.sin(angle) * r,
            ]}
          >
            <sphereGeometry args={[0.08 + (i % 3) * 0.015, 24, 24]} />
            <meshStandardMaterial
              color={color}
              emissive={color}
              emissiveIntensity={2}
            />
          </mesh>
        );
      })}
    </group>
  );
}

function Comet({ color = CYAN, radius = 2.7, speed = 0.7, offset = 0 }) {
  const ref = useRef();

  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime * speed + offset;
    ref.current.position.set(
      Math.cos(t) * radius,
      Math.sin(t * 1.4) * 0.55,
      Math.sin(t) * radius
    );
  });

  return (
    <Trail
      width={0.35}
      length={7}
      color={color}
      attenuation={(w) => w * w}
      decay={1.2}
    >
      <mesh ref={ref}>
        <sphereGeometry args={[0.07, 16, 16]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={2.5}
        />
      </mesh>
    </Trail>
  );
}

function PulsingLight({ position, color, base = 1.4, pulse = 0.8 }) {
  const light = useRef();

  useFrame((state) => {
    if (!light.current) return;
    light.current.intensity =
      base + Math.sin(state.clock.elapsedTime * 2.2 + pulse) * 0.7;
  });

  return (
    <pointLight
      ref={light}
      position={position}
      color={color}
      intensity={base}
      distance={14}
    />
  );
}

function CoreOrb() {
  const shell = useRef();
  const shellB = useRef();
  const shellC = useRef();

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (shell.current) {
      shell.current.rotation.y = t * 0.28;
      shell.current.rotation.x = t * 0.14;
      shell.current.scale.setScalar(1.55 + Math.sin(t * 1.6) * 0.06);
    }
    if (shellB.current) {
      shellB.current.rotation.y = -t * 0.22;
      shellB.current.rotation.z = t * 0.14;
      shellB.current.scale.setScalar(1.85 + Math.cos(t * 1.2) * 0.05);
    }
    if (shellC.current) {
      shellC.current.rotation.x = t * 0.3;
      shellC.current.rotation.y = t * 0.18;
    }
  });

  return (
    <group>
      <mesh ref={shell}>
        <icosahedronGeometry args={[1, 0]} />
        <meshStandardMaterial
          color={CYAN}
          emissive={CYAN}
          emissiveIntensity={0.5}
          wireframe
          transparent
          opacity={0.34}
        />
      </mesh>
      <mesh ref={shellB} scale={1.85}>
        <dodecahedronGeometry args={[1, 0]} />
        <meshStandardMaterial
          color={PINK}
          emissive={PINK}
          emissiveIntensity={0.4}
          wireframe
          transparent
          opacity={0.22}
        />
      </mesh>
      <mesh ref={shellC} scale={2.2}>
        <octahedronGeometry args={[1, 0]} />
        <meshStandardMaterial
          color={CYAN}
          emissive={CYAN}
          emissiveIntensity={0.25}
          wireframe
          transparent
          opacity={0.12}
        />
      </mesh>
    </group>
  );
}

function Scene() {
  const rig = useRef();
  const { target, strength } = usePointerParallax(0.45);

  useFrame((state) => {
    if (!rig.current) return;
    const t = state.clock.elapsedTime;
    rig.current.rotation.y = THREE.MathUtils.lerp(
      rig.current.rotation.y,
      target.current.x * strength,
      0.05
    );
    rig.current.rotation.x = THREE.MathUtils.lerp(
      rig.current.rotation.x,
      target.current.y * (strength * 0.55),
      0.05
    );
    rig.current.position.y = Math.sin(t * 0.6) * 0.1;
    rig.current.position.x = 1.7 + Math.sin(t * 0.25) * 0.08;

    state.camera.position.x = THREE.MathUtils.lerp(
      state.camera.position.x,
      target.current.x * 0.35,
      0.03
    );
    state.camera.position.y = THREE.MathUtils.lerp(
      state.camera.position.y,
      target.current.y * 0.2,
      0.03
    );
    state.camera.lookAt(1.4, 0, 0);
  });

  return (
    <>
      <ambientLight intensity={0.32} />
      <PulsingLight position={[4, 3, 2]} color={PINK} base={2.1} pulse={0} />
      <PulsingLight position={[-4, -2, 3]} color={CYAN} base={1.7} pulse={1.2} />
      <spotLight
        position={[0, 6, 4]}
        angle={0.45}
        penumbra={0.7}
        intensity={1.15}
        color="#ffffff"
      />

      <group ref={rig} position={[1.7, 0.05, 0]} scale={1.08}>
        <CoreOrb />
        <EnergyRing radius={1.85} color={CYAN} speed={0.38} />
        <EnergyRing
          radius={2.35}
          color={PINK}
          speed={-0.24}
          tilt={[Math.PI / 2.8, -0.35, 0.4]}
        />
        <EnergyRing
          radius={2.9}
          color={CYAN}
          speed={0.16}
          tilt={[1.1, 0.55, -0.2]}
          tube={0.014}
        />
        <OrbitingOrbs count={7} radius={2.5} speed={0.3} />
        <OrbitingOrbs count={5} radius={3.15} speed={-0.18} tilt={-0.55} />

        <Comet color={CYAN} radius={2.75} speed={0.75} offset={0} />
        <Comet color={PINK} radius={3.2} speed={-0.55} offset={1.5} />
        <Comet color={CYAN} radius={3.6} speed={0.4} offset={3.2} />
        <Comet color={PINK} radius={2.4} speed={-0.85} offset={4.1} />

        <TwistingKnot />

        <FloatingCrystal
          position={[-2.2, 1.3, -0.35]}
          color={CYAN}
          scale={0.42}
          speed={0.9}
          geometry="octahedron"
        />
        <FloatingCrystal
          position={[2.4, -1.0, 0.55]}
          color={PINK}
          scale={0.48}
          speed={1.15}
        />
        <FloatingCrystal
          position={[1.9, 1.55, -0.9]}
          color={CYAN}
          scale={0.36}
          speed={0.75}
          geometry="torus"
        />
        <FloatingCrystal
          position={[-1.7, -1.4, 0.8]}
          color={PINK}
          scale={0.34}
          speed={1.05}
          geometry="tetra"
        />
        <FloatingCrystal
          position={[-2.8, 0.2, -1.5]}
          color={CYAN}
          scale={0.3}
          speed={1.4}
          geometry="torus"
        />
        <FloatingCrystal
          position={[2.8, 0.8, 0.2]}
          color={PINK}
          scale={0.32}
          speed={0.95}
          geometry="octahedron"
        />
        <FloatingCrystal
          position={[0.4, 2.15, -1.2]}
          color={CYAN}
          scale={0.28}
          speed={1.3}
          geometry="box"
        />
        <FloatingCrystal
          position={[2.85, 0.6, -1.35]}
          color={PINK}
          scale={0.24}
          speed={1.4}
          geometry="torus"
        />
        <FloatingCrystal
          position={[-2.6, 0.1, 1.1]}
          color={CYAN}
          scale={0.22}
          speed={1.55}
          geometry="box"
          bob={0.35}
        />
        <FloatingCrystal
          position={[1.1, -1.85, -0.4]}
          color={PINK}
          scale={0.26}
          speed={0.95}
          geometry="octahedron"
          bob={0.3}
        />
      </group>

      <ParticleField />
      <Sparkles
        count={80}
        scale={[10, 7, 7]}
        size={2.8}
        speed={0.55}
        opacity={0.6}
        color="#ffffff"
      />
      <Sparkles
        count={35}
        scale={[6, 4, 4]}
        size={4}
        speed={0.25}
        opacity={0.4}
        color={PINK}
        position={[1.8, 0, 0]}
      />
    </>
  );
}

export default function Hero3D() {
  return (
    <div className="hero-canvas" aria-hidden="true">
      <Canvas
        dpr={[1, 1.6]}
        camera={{ position: [0, 0, 7.2], fov: 42 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        }}
      >
        <Suspense fallback={null}>
          <Scene />
        </Suspense>
      </Canvas>
    </div>
  );
}
