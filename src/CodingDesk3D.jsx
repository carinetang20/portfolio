import { Canvas, useFrame } from "@react-three/fiber";
import {
  ContactShadows,
  Float,
  OrbitControls,
  RoundedBox,
  Sparkles,
} from "@react-three/drei";
import { Suspense, useEffect, useMemo, useRef } from "react";
import * as THREE from "three";

const PINK = "#ff66c4";
const PURPLE = "#7b5cff";
const CYAN = "#00ffe0";
const YELLOW = "#f5d76e";
const HAIR = "#6b3f2a";
const DESK = "#d4a574";
const BRICK = "#b8896a";
const MONITOR = "#a8b0ba";
const SCREEN = "#121826";

function plastic(color, extras = {}) {
  return (
    <meshPhysicalMaterial
      color={color}
      roughness={0.28}
      metalness={0.05}
      clearcoat={0.65}
      clearcoatRoughness={0.28}
      {...extras}
    />
  );
}

function Stud({ position = [0, 0, 0], color = BRICK, scale = 1 }) {
  return (
    <group position={position} scale={scale}>
      <mesh castShadow>
        <cylinderGeometry args={[0.08, 0.08, 0.07, 20]} />
        {plastic(color)}
      </mesh>
    </group>
  );
}

function LegoBrick({
  args = [1, 0.4, 0.8],
  position = [0, 0, 0],
  color = BRICK,
  studs = true,
  rotation = [0, 0, 0],
}) {
  const [w, h, d] = args;
  const studCols = Math.max(1, Math.round(w / 0.4));
  const studRows = Math.max(1, Math.round(d / 0.4));

  return (
    <group position={position} rotation={rotation}>
      <RoundedBox args={args} radius={0.03} smoothness={3} castShadow receiveShadow>
        {plastic(color)}
      </RoundedBox>
      {studs &&
        Array.from({ length: studCols }).flatMap((_, ix) =>
          Array.from({ length: studRows }).map((_, iz) => {
            const x = -((studCols - 1) * 0.28) / 2 + ix * 0.28;
            const z = -((studRows - 1) * 0.28) / 2 + iz * 0.28;
            return (
              <Stud
                key={`${ix}-${iz}`}
                position={[x, h / 2 + 0.035, z]}
                color={color}
              />
            );
          })
        )}
    </group>
  );
}

function AnimatedBackdrop() {
  const ringA = useRef();
  const ringB = useRef();
  const ringC = useRef();
  const glowA = useRef();
  const glowB = useRef();

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (ringA.current) {
      ringA.current.rotation.y = t * 0.35;
      ringA.current.rotation.x = Math.sin(t * 0.4) * 0.25;
    }
    if (ringB.current) {
      ringB.current.rotation.y = -t * 0.22;
      ringB.current.rotation.z = Math.cos(t * 0.35) * 0.2;
    }
    if (ringC.current) {
      ringC.current.rotation.y = t * 0.15;
      ringC.current.rotation.x = 0.75 + Math.sin(t * 0.5) * 0.12;
    }
    if (glowA.current) {
      glowA.current.position.x = Math.sin(t * 0.35) * 2.2;
      glowA.current.position.z = Math.cos(t * 0.35) * 2.2;
      glowA.current.position.y = 0.4 + Math.cos(t * 0.45) * 0.5;
      glowA.current.material.opacity = 0.16 + Math.sin(t * 1.2) * 0.05;
    }
    if (glowB.current) {
      glowB.current.position.x = Math.cos(t * 0.28) * 2.4;
      glowB.current.position.z = Math.sin(t * 0.28) * 2.4;
      glowB.current.position.y = 0.15 + Math.sin(t * 0.5) * 0.55;
      glowB.current.material.opacity = 0.12 + Math.cos(t * 1.1) * 0.04;
    }
  });

  return (
    <group position={[0, 0.35, -1.4]}>
      <mesh ref={ringA}>
        <torusGeometry args={[3.1, 0.016, 12, 100]} />
        <meshStandardMaterial
          color={CYAN}
          emissive={CYAN}
          emissiveIntensity={0.85}
          transparent
          opacity={0.4}
        />
      </mesh>
      <mesh ref={ringB}>
        <torusGeometry args={[3.55, 0.014, 12, 100]} />
        <meshStandardMaterial
          color={PINK}
          emissive={PINK}
          emissiveIntensity={0.8}
          transparent
          opacity={0.35}
        />
      </mesh>
      <mesh ref={ringC}>
        <torusGeometry args={[4.0, 0.012, 12, 100]} />
        <meshStandardMaterial
          color={PURPLE}
          emissive={PURPLE}
          emissiveIntensity={0.7}
          transparent
          opacity={0.28}
        />
      </mesh>

      <mesh ref={glowA}>
        <sphereGeometry args={[0.85, 24, 24]} />
        <meshBasicMaterial color={PINK} transparent opacity={0.08} depthWrite={false} />
      </mesh>
      <mesh ref={glowB}>
        <sphereGeometry args={[1.0, 24, 24]} />
        <meshBasicMaterial color={CYAN} transparent opacity={0.06} depthWrite={false} />
      </mesh>
    </group>
  );
}

function BackgroundParticles() {
  const points = useRef();
  const count = 220;
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      arr[i * 3] = (Math.random() - 0.5) * 14;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 9;
      arr[i * 3 + 2] = -2.5 - Math.random() * 5;
    }
    return arr;
  }, []);

  useFrame((state) => {
    if (!points.current) return;
    const t = state.clock.elapsedTime;
    points.current.rotation.y = t * 0.04;
    points.current.rotation.z = Math.sin(t * 0.15) * 0.05;
    points.current.position.y = Math.sin(t * 0.25) * 0.15;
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
        size={0.035}
        color="#ffffff"
        transparent
        opacity={0.28}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

function FloatingOrbs() {
  const group = useRef();
  const orbs = useMemo(
    () =>
      Array.from({ length: 10 }, (_, i) => ({
        color: i % 2 === 0 ? PINK : CYAN,
        radius: 2.4 + (i % 4) * 0.35,
        speed: 0.2 + i * 0.04,
        size: 0.05 + (i % 3) * 0.02,
        phase: i * 0.7,
        yAmp: 0.35 + (i % 3) * 0.12,
      })),
    []
  );

  useFrame((state) => {
    if (!group.current) return;
    const t = state.clock.elapsedTime;
    group.current.children.forEach((child, i) => {
      const o = orbs[i];
      const a = t * o.speed + o.phase;
      child.position.set(
        Math.cos(a) * o.radius,
        Math.sin(a * 1.3) * o.yAmp + 0.3,
        -2.2 + Math.sin(a * 0.8) * 0.6
      );
    });
  });

  return (
    <group ref={group}>
      {orbs.map((o, i) => (
        <mesh key={i}>
          <sphereGeometry args={[o.size, 16, 16]} />
          <meshStandardMaterial
            color={o.color}
            emissive={o.color}
            emissiveIntensity={0.9}
          />
        </mesh>
      ))}
    </group>
  );
}

function Desk() {
  return (
    <group position={[0, -1.05, 0.1]}>
      <LegoBrick args={[3.6, 0.28, 1.5]} color={DESK} position={[0, 0, 0]} />
      <LegoBrick args={[0.36, 1.1, 0.36]} color={BRICK} position={[-1.4, -0.7, 0.45]} studs={false} />
      <LegoBrick args={[0.36, 1.1, 0.36]} color={BRICK} position={[1.4, -0.7, 0.45]} studs={false} />
      <LegoBrick args={[0.36, 1.1, 0.36]} color={BRICK} position={[-1.4, -0.7, -0.45]} studs={false} />
      <LegoBrick args={[0.36, 1.1, 0.36]} color={BRICK} position={[1.4, -0.7, -0.45]} studs={false} />
    </group>
  );
}

function wrapText(ctx, text, maxWidth) {
  const words = String(text || "").split(/\s+/).filter(Boolean);
  const lines = [];
  let line = "";

  for (const word of words) {
    const next = line ? `${line} ${word}` : word;
    if (ctx.measureText(next).width > maxWidth && line) {
      lines.push(line);
      line = word;
    } else {
      line = next;
    }
  }
  if (line) lines.push(line);
  return lines;
}

function getScreenControlsLayout(width, height, projectCount) {
  const pad = Math.round(width * 0.045);
  const rowH = Math.round(height * 0.11);
  const cy = height - pad - rowH / 2;
  const arrowR = Math.round(rowH * 0.38);
  const prev = { x: pad + arrowR, y: cy, r: arrowR };
  const next = { x: width - pad - arrowR, y: cy, r: arrowR };

  const count = Math.max(1, projectCount || 1);
  const gap = Math.round(width * 0.028);
  const dotR = Math.round(rowH * 0.14);
  const pillPadX = Math.round(width * 0.035);
  const pillPadY = Math.round(rowH * 0.22);
  const pillW = count * dotR * 2 + (count - 1) * gap + pillPadX * 2;
  const pillH = dotR * 2 + pillPadY * 2;
  const pillX = (width - pillW) / 2;
  const pillY = cy - pillH / 2;

  const hitPad = Math.round(width * 0.013);
  const dots = Array.from({ length: count }, (_, i) => ({
    x: pillX + pillPadX + dotR + i * (dotR * 2 + gap),
    y: cy,
    r: dotR + hitPad,
    index: i,
  }));

  return {
    pad,
    chromeH: Math.round(height * 0.1),
    contentBottom: height - pad - rowH - Math.round(height * 0.02),
    prev,
    next,
    pill: { x: pillX, y: pillY, w: pillW, h: pillH },
    dots,
    dotR,
  };
}

function hitScreenControl(uv, width, height, layout) {
  if (!uv || !layout) return { type: "open" };
  const x = uv.x * width;
  const y = (1 - uv.y) * height;

  const inCircle = (c) => {
    const dx = x - c.x;
    const dy = y - c.y;
    return dx * dx + dy * dy <= c.r * c.r;
  };

  if (inCircle(layout.prev)) return { type: "prev" };
  if (inCircle(layout.next)) return { type: "next" };
  for (const dot of layout.dots) {
    if (inCircle(dot)) return { type: "dot", index: dot.index };
  }
  return { type: "open" };
}

function drawMonitorScreen(
  ctx,
  width,
  height,
  project,
  accent,
  activeIndex = 0,
  projectCount = 1
) {
  const pink = accent === "cyan" ? "#3d6bff" : "#ff66c4";
  const soft = accent === "cyan" ? "#9ec2ff" : "#ff9ad8";
  const layout = getScreenControlsLayout(width, height, projectCount);
  const { pad, chromeH, contentBottom, prev, next, pill, dots, dotR } = layout;
  const s = width / 768;

  ctx.clearRect(0, 0, width, height);

  const bg = ctx.createLinearGradient(0, 0, 0, height);
  bg.addColorStop(0, "#24101f");
  bg.addColorStop(0.45, "#120c18");
  bg.addColorStop(1, "#09060e");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, width, height);

  const glow = ctx.createRadialGradient(
    width * 0.5,
    height * 0.08,
    10 * s,
    width * 0.5,
    height * 0.2,
    width * 0.7
  );
  glow.addColorStop(0, `${pink}55`);
  glow.addColorStop(1, `${pink}00`);
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, width, height);

  // Chrome bar
  ctx.fillStyle = `${pink}22`;
  ctx.fillRect(0, 0, width, chromeH);
  ctx.fillStyle = `${pink}44`;
  ctx.fillRect(0, chromeH, width, 2 * s);

  const traffic = ["#ff5f57", "#febc2e", "#28c840"];
  traffic.forEach((color, i) => {
    ctx.beginPath();
    ctx.fillStyle = color;
    ctx.arc(pad + 8 * s + i * 26 * s, chromeH / 2, 7 * s, 0, Math.PI * 2);
    ctx.fill();
  });

  ctx.fillStyle = "rgba(244,244,245,0.55)";
  ctx.font = `500 ${Math.round(width * 0.028)}px Outfit, system-ui, sans-serif`;
  ctx.fillText(
    `~/projects/${project?.id || "featured"}`,
    pad + 90 * s,
    chromeH / 2 + 5 * s
  );

  // Copy
  let y = chromeH + Math.round(height * 0.07);
  ctx.fillStyle = soft;
  ctx.font = `700 ${Math.round(width * 0.026)}px Outfit, system-ui, sans-serif`;
  ctx.fillText("FEATURED", pad, y);

  y += Math.round(height * 0.075);
  ctx.fillStyle = "#ffffff";
  ctx.font = `800 ${Math.round(width * 0.066)}px Syne, Outfit, sans-serif`;
  const titleLines = wrapText(ctx, project?.label || "Project", width - pad * 2).slice(0, 2);
  titleLines.forEach((line) => {
    ctx.fillText(line, pad, y);
    y += Math.round(height * 0.078);
  });

  y += Math.round(height * 0.008);
  ctx.fillStyle = "rgba(228,228,231,0.78)";
  ctx.font = `400 ${Math.round(width * 0.03)}px Outfit, system-ui, sans-serif`;
  const descLines = wrapText(ctx, project?.blurb || "", width - pad * 2).slice(0, 2);
  descLines.forEach((line) => {
    ctx.fillText(line, pad, y);
    y += Math.round(height * 0.045);
  });

  y += Math.round(height * 0.025);
  const tags = project?.tags || [];
  let tagX = pad;
  const tagFont = Math.round(width * 0.024);
  ctx.font = `500 ${tagFont}px Outfit, system-ui, sans-serif`;
  tags.slice(0, 4).forEach((tag) => {
    const tw = ctx.measureText(tag).width + 26 * s;
    if (tagX + tw > width - pad || y > contentBottom - 20 * s) return;
    ctx.strokeStyle = "rgba(255,255,255,0.18)";
    ctx.fillStyle = "rgba(255,255,255,0.06)";
    roundRect(ctx, tagX, y - 16 * s, tw, 30 * s, 15 * s);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "rgba(244,244,245,0.9)";
    ctx.fillText(tag, tagX + 13 * s, y + 4 * s);
    tagX += tw + 10 * s;
  });

  // Swiper controls (inside the glass)
  const drawArrowButton = (cx, cy, r, dir) => {
    ctx.beginPath();
    ctx.strokeStyle = "rgba(255,255,255,0.28)";
    ctx.lineWidth = 2.5 * s;
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.stroke();

    ctx.beginPath();
    ctx.strokeStyle = "rgba(255,255,255,0.92)";
    ctx.lineWidth = 3.2 * s;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    const arrow = r * 0.32;
    if (dir < 0) {
      ctx.moveTo(cx + arrow * 0.35, cy - arrow);
      ctx.lineTo(cx - arrow * 0.55, cy);
      ctx.lineTo(cx + arrow * 0.35, cy + arrow);
    } else {
      ctx.moveTo(cx - arrow * 0.35, cy - arrow);
      ctx.lineTo(cx + arrow * 0.55, cy);
      ctx.lineTo(cx - arrow * 0.35, cy + arrow);
    }
    ctx.stroke();
  };

  drawArrowButton(prev.x, prev.y, prev.r, -1);
  drawArrowButton(next.x, next.y, next.r, 1);

  ctx.beginPath();
  roundRect(ctx, pill.x, pill.y, pill.w, pill.h, pill.h / 2);
  ctx.strokeStyle = "rgba(255,255,255,0.18)";
  ctx.lineWidth = 2 * s;
  ctx.stroke();

  dots.forEach((dot, i) => {
    ctx.beginPath();
    if (i === activeIndex) {
      ctx.shadowColor = pink;
      ctx.shadowBlur = 14 * s;
      ctx.fillStyle = pink;
    } else {
      ctx.shadowBlur = 0;
      ctx.fillStyle = "rgba(120,120,128,0.85)";
    }
    ctx.arc(dot.x, dot.y, dotR, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;
  });

  // Inner glass edge
  ctx.strokeStyle = `${pink}aa`;
  ctx.lineWidth = 5 * s;
  ctx.strokeRect(2 * s, 2 * s, width - 4 * s, height - 4 * s);

  return layout;
}

function roundRect(ctx, x, y, w, h, r) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

function MonitorScreen({
  project,
  accent = "pink",
  activeIndex = 0,
  projectCount = 1,
  onOpen,
  onPrev,
  onNext,
  onSelect,
}) {
  const meshRef = useRef();
  const layoutRef = useRef(null);
  const texture = useMemo(() => {
    const canvas = document.createElement("canvas");
    // 2.5× design size keeps text crisp on retina when mapped to the glass
    canvas.width = 1920;
    canvas.height = 1680;
    const map = new THREE.CanvasTexture(canvas);
    map.colorSpace = THREE.SRGBColorSpace;
    map.anisotropy = 16;
    map.minFilter = THREE.LinearMipmapLinearFilter;
    map.magFilter = THREE.LinearFilter;
    map.generateMipmaps = true;
    return map;
  }, []);

  useEffect(() => {
    const canvas = texture.image;
    const ctx = canvas.getContext("2d");
    if (!ctx || !project) return;
    layoutRef.current = drawMonitorScreen(
      ctx,
      canvas.width,
      canvas.height,
      project,
      accent,
      activeIndex,
      projectCount
    );
    texture.needsUpdate = true;
  }, [texture, project, accent, activeIndex, projectCount]);

  useEffect(
    () => () => {
      texture.dispose();
    },
    [texture]
  );

  const handleClick = (event) => {
    event.stopPropagation();
    const canvas = texture.image;
    const hit = hitScreenControl(
      event.uv,
      canvas.width,
      canvas.height,
      layoutRef.current
    );

    if (hit.type === "prev") {
      onPrev?.();
      return;
    }
    if (hit.type === "next") {
      onNext?.();
      return;
    }
    if (hit.type === "dot") {
      onSelect?.(hit.index);
      return;
    }
    onOpen?.();
  };

  return (
    <mesh
      ref={meshRef}
      position={[0.14, 0.88, 0.06]}
      onPointerDown={(event) => event.stopPropagation()}
      onClick={handleClick}
      onPointerOver={() => {
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        document.body.style.cursor = "auto";
      }}
    >
      <planeGeometry args={[1.34, 1.16]} />
      <meshBasicMaterial map={texture} toneMapped={false} />
    </mesh>
  );
}

function Monitor({
  accent = "pink",
  project,
  activeIndex,
  projectCount,
  onOpen,
  onPrev,
  onNext,
  onSelect,
}) {
  const screenW = 1.34;
  const screenH = 1.16;

  return (
    <group position={[-0.95, -0.3, 0.25]} rotation={[0, 0.08, 0]}>
      {/* Back panel only — front face must stay behind the glass (z < 0.06) */}
      <LegoBrick
        args={[1.55, 1.45, 0.22]}
        color={MONITOR}
        position={[0.14, 0.88, -0.16]}
      />
      <LegoBrick args={[0.32, 0.32, 0.32]} color="#7f8792" position={[0.14, -0.02, 0]} studs={false} />
      <LegoBrick args={[0.65, 0.16, 0.65]} color="#6d7580" position={[0.14, -0.24, 0]} />

      {/* Outer Lego bezel — glass sits flush inside */}
      <mesh position={[0.14, 0.88, 0.03]}>
        <planeGeometry args={[screenW + 0.18, screenH + 0.18]} />
        <meshStandardMaterial color="#8a929c" roughness={0.42} metalness={0.1} />
      </mesh>
      <mesh position={[0.14, 0.88, 0.045]}>
        <planeGeometry args={[screenW + 0.05, screenH + 0.05]} />
        <meshStandardMaterial color="#151820" roughness={0.65} />
      </mesh>

      {project && (
        <MonitorScreen
          project={project}
          accent={accent}
          activeIndex={activeIndex}
          projectCount={projectCount}
          onOpen={onOpen}
          onPrev={onPrev}
          onNext={onNext}
          onSelect={onSelect}
        />
      )}
    </group>
  );
}

function Face({ blinkRef, smileRef }) {
  return (
    <group position={[0, 0, 0.27]}>
      {/* brows */}
      <mesh position={[-0.11, 0.12, 0.01]} rotation={[0, 0, 0.18]}>
        <boxGeometry args={[0.12, 0.03, 0.02]} />
        {plastic(HAIR)}
      </mesh>
      <mesh position={[0.11, 0.12, 0.01]} rotation={[0, 0, -0.18]}>
        <boxGeometry args={[0.12, 0.03, 0.02]} />
        {plastic(HAIR)}
      </mesh>

      {/* eyes */}
      <group ref={blinkRef}>
        <mesh position={[-0.1, 0.03, 0.02]}>
          <sphereGeometry args={[0.055, 20, 20]} />
          <meshStandardMaterial color="#1b1b1b" />
        </mesh>
        <mesh position={[0.1, 0.03, 0.02]}>
          <sphereGeometry args={[0.055, 20, 20]} />
          <meshStandardMaterial color="#1b1b1b" />
        </mesh>
        <mesh position={[-0.085, 0.045, 0.06]}>
          <sphereGeometry args={[0.018, 12, 12]} />
          <meshStandardMaterial color="#ffffff" />
        </mesh>
        <mesh position={[0.115, 0.045, 0.06]}>
          <sphereGeometry args={[0.018, 12, 12]} />
          <meshStandardMaterial color="#ffffff" />
        </mesh>
      </group>

      {/* cheeks */}
      <mesh position={[-0.16, -0.08, 0.02]}>
        <circleGeometry args={[0.05, 16]} />
        <meshBasicMaterial color="#ff9ec8" transparent opacity={0.55} />
      </mesh>
      <mesh position={[0.16, -0.08, 0.02]}>
        <circleGeometry args={[0.05, 16]} />
        <meshBasicMaterial color="#ff9ec8" transparent opacity={0.55} />
      </mesh>

      {/* smile */}
      <group ref={smileRef} position={[0, -0.1, 0.03]}>
        <mesh rotation={[0, 0, Math.PI]}>
          <torusGeometry args={[0.1, 0.02, 10, 28, Math.PI]} />
          <meshStandardMaterial color="#c45c3a" roughness={0.4} />
        </mesh>
      </group>
    </group>
  );
}

function LegoCoder() {
  const root = useRef();
  const leftArm = useRef();
  const rightArm = useRef();
  const blinkRef = useRef();
  const smileRef = useRef();
  const head = useRef();

  useFrame((state) => {
    const t = state.clock.elapsedTime;

    if (root.current) {
      root.current.position.y = Math.sin(t * 1.6) * 0.012;
    }

    // typing
    if (leftArm.current) {
      leftArm.current.rotation.x = -0.85 + Math.sin(t * 9) * 0.18;
      leftArm.current.rotation.z = 0.35;
    }
    if (rightArm.current) {
      rightArm.current.rotation.x = -0.75 + Math.sin(t * 9 + 1.1) * 0.2;
      rightArm.current.rotation.z = -0.25;
    }

    // blink every ~3.2s
    if (blinkRef.current) {
      const cycle = t % 3.2;
      const closed = cycle > 3.05 && cycle < 3.18 ? 0.08 : 1;
      blinkRef.current.scale.y = THREE.MathUtils.lerp(
        blinkRef.current.scale.y,
        closed,
        0.35
      );
    }

    // happy smile pulse
    if (smileRef.current) {
      const s = 1 + Math.sin(t * 2.2) * 0.04;
      smileRef.current.scale.set(s, s, 1);
    }

    // subtle head look toward monitor
    if (head.current) {
      head.current.rotation.y = -0.35 + Math.sin(t * 0.7) * 0.08;
      head.current.rotation.x = 0.08 + Math.sin(t * 1.1) * 0.03;
    }
  });

  return (
    <group ref={root} position={[0.7, -0.55, 0.4]}>
      {/* legs */}
      <LegoBrick args={[0.28, 0.55, 0.32]} color="#3d4450" position={[-0.16, 0.1, 0]} studs={false} />
      <LegoBrick args={[0.28, 0.55, 0.32]} color="#3d4450" position={[0.16, 0.1, 0]} studs={false} />
      <LegoBrick args={[0.7, 0.18, 0.4]} color="#2f3540" position={[0, 0.38, 0]} studs={false} />

      {/* torso */}
      <RoundedBox args={[0.78, 0.72, 0.42]} radius={0.05} position={[0, 0.85, 0]} castShadow>
        {plastic(PINK)}
      </RoundedBox>
      {/* torso print stripe */}
      <mesh position={[0, 0.9, 0.22]}>
        <planeGeometry args={[0.45, 0.18]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.85} />
      </mesh>
      <mesh position={[0, 0.9, 0.23]}>
        <planeGeometry args={[0.28, 0.08]} />
        <meshBasicMaterial color={PURPLE} />
      </mesh>

      {/* neck / head joint */}
      <mesh position={[0, 1.25, 0]} castShadow>
        <cylinderGeometry args={[0.12, 0.12, 0.12, 20]} />
        {plastic(YELLOW)}
      </mesh>

      {/* head */}
      <group ref={head} position={[0, 1.55, 0]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.32, 0.32, 0.42, 32]} />
          {plastic(YELLOW)}
        </mesh>
        {/* head stud */}
        <Stud position={[0, 0.24, 0]} color={YELLOW} scale={1.15} />
        <Face blinkRef={blinkRef} smileRef={smileRef} />

        {/* hair / ponytail brick style */}
        <mesh position={[0, 0.18, -0.08]}>
          <cylinderGeometry args={[0.34, 0.34, 0.16, 28]} />
          {plastic(HAIR)}
        </mesh>
        <mesh position={[0.28, -0.05, -0.22]} rotation={[0.5, 0.4, 0.3]}>
          <capsuleGeometry args={[0.09, 0.28, 6, 12]} />
          {plastic(HAIR)}
        </mesh>
        {/* scrunchie */}
        <mesh position={[0.38, -0.18, -0.28]}>
          <torusGeometry args={[0.07, 0.028, 12, 24]} />
          {plastic("#4f7cff", { emissive: "#4f7cff", emissiveIntensity: 0.15 })}
        </mesh>
      </group>

      {/* left arm */}
      <group ref={leftArm} position={[-0.5, 1.05, 0]}>
        <mesh castShadow>
          <capsuleGeometry args={[0.11, 0.38, 6, 14]} />
          {plastic(PINK)}
        </mesh>
        {/* C-hand */}
        <mesh position={[0, -0.38, 0.08]} rotation={[0.4, 0, 0]}>
          <torusGeometry args={[0.09, 0.035, 12, 20, Math.PI * 1.4]} />
          {plastic(YELLOW)}
        </mesh>
      </group>

      {/* right arm */}
      <group ref={rightArm} position={[0.5, 1.05, 0]}>
        <mesh castShadow>
          <capsuleGeometry args={[0.11, 0.38, 6, 14]} />
          {plastic(PINK)}
        </mesh>
        <mesh position={[0, -0.38, 0.08]} rotation={[0.35, 0, 0]}>
          <torusGeometry args={[0.09, 0.035, 12, 20, Math.PI * 1.4]} />
          {plastic(YELLOW)}
        </mesh>
      </group>
    </group>
  );
}

function Accessories() {
  return (
    <group>
      {/* plant pot */}
      <group position={[-1.55, -0.72, 0.4]}>
        <LegoBrick args={[0.4, 0.35, 0.4]} color="#8d6b4a" />
        {[0, 1, 2, 3].map((i) => {
          const a = (i / 4) * Math.PI * 2;
          return (
            <mesh
              key={i}
              position={[Math.cos(a) * 0.1, 0.35, Math.sin(a) * 0.1]}
              castShadow
            >
              <sphereGeometry args={[0.12, 18, 18]} />
              {plastic("#36c976")}
            </mesh>
          );
        })}
      </group>

      {/* mug */}
      <group position={[1.05, -0.72, 0.42]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.14, 0.12, 0.32, 24]} />
          {plastic("#f5c542")}
        </mesh>
        <mesh position={[0.16, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <torusGeometry args={[0.09, 0.025, 12, 24]} />
          {plastic("#f5c542")}
        </mesh>
      </group>

      {/* pencil cup */}
      <group position={[1.5, -0.7, 0.15]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.16, 0.14, 0.36, 20]} />
          {plastic("#e45757")}
        </mesh>
        {[
          ["#2ec4b6", -0.04, 0.03],
          ["#ff9f1c", 0.04, -0.02],
          ["#5c4dff", 0.0, 0.05],
        ].map(([color, x, z]) => (
          <mesh key={color} position={[x, 0.32, z]} rotation={[0.12, 0, 0.08]} castShadow>
            <cylinderGeometry args={[0.025, 0.025, 0.5, 10]} />
            {plastic(color)}
          </mesh>
        ))}
      </group>

      {/* keyboard brick */}
      <LegoBrick
        args={[1.05, 0.14, 0.42]}
        color="#2a2e36"
        position={[0.25, -0.82, 0.48]}
      />
    </group>
  );
}

function CodeBubble() {
  return (
    <Float speed={2.4} floatIntensity={0.7} rotationIntensity={0.2}>
      <group position={[-1.7, 1.35, 0.15]} scale={0.72}>
        <RoundedBox args={[0.85, 0.65, 0.18]} radius={0.12} castShadow>
          {plastic(PURPLE, { emissive: PURPLE, emissiveIntensity: 0.25 })}
        </RoundedBox>
        <mesh position={[0, 0.04, 0.1]}>
          <planeGeometry args={[0.5, 0.28]} />
          <meshBasicMaterial color="#ffffff" />
        </mesh>
        {/* fake </> using bars */}
        <mesh position={[-0.12, 0.04, 0.11]} rotation={[0, 0, 0.5]}>
          <boxGeometry args={[0.06, 0.22, 0.02]} />
          <meshBasicMaterial color={PURPLE} />
        </mesh>
        <mesh position={[0.12, 0.04, 0.11]} rotation={[0, 0, -0.5]}>
          <boxGeometry args={[0.06, 0.22, 0.02]} />
          <meshBasicMaterial color={PURPLE} />
        </mesh>
        <mesh position={[0.22, -0.38, 0]} rotation={[0, 0, Math.PI / 4]}>
          <boxGeometry args={[0.18, 0.18, 0.1]} />
          {plastic(PURPLE)}
        </mesh>
      </group>
    </Float>
  );
}

function Scene({
  accent,
  autoRotate,
  project,
  activeIndex,
  projectCount,
  onOpen,
  onPrev,
  onNext,
  onSelect,
}) {
  return (
    <>
      {/* no scene fog — keeps section backgrounds seamless */}

      <ambientLight intensity={0.5} />
      <directionalLight
        castShadow
        position={[4, 6, 3]}
        intensity={1.25}
        shadow-mapSize={[1024, 1024]}
        color="#ffffff"
      />
      <pointLight position={[-3, 2.5, 2]} intensity={1.2} color={PURPLE} />
      <pointLight position={[3, 1.5, 2.5]} intensity={1} color={PINK} />
      <pointLight position={[0, 3, -3]} intensity={0.7} color={CYAN} />
      <spotLight
        position={[0, 5, 4]}
        angle={0.55}
        penumbra={0.65}
        intensity={0.85}
        color="#ffffff"
      />

      <BackgroundParticles />
      <FloatingOrbs />
      <AnimatedBackdrop />
      <Sparkles
        count={48}
        scale={[14, 9, 14]}
        size={2.4}
        speed={0.55}
        opacity={0.28}
        color="#ffffff"
      />
      <Sparkles
        count={24}
        scale={[10, 6, 10]}
        size={3}
        speed={0.35}
        opacity={0.2}
        color={PINK}
      />
      <Sparkles
        count={18}
        scale={[12, 7, 12]}
        size={2.2}
        speed={0.4}
        opacity={0.16}
        color={CYAN}
      />

      <group position={[0.05, 0.05, 0]} scale={0.92}>
        <Desk />
        <Monitor
          accent={accent}
          project={project}
          activeIndex={activeIndex}
          projectCount={projectCount}
          onOpen={onOpen}
          onPrev={onPrev}
          onNext={onNext}
          onSelect={onSelect}
        />
        <LegoCoder />
        <Accessories />
        <CodeBubble />
      </group>

      <ContactShadows
        position={[0, -1.15, 0]}
        opacity={0.2}
        scale={10}
        blur={3.2}
        far={4}
      />

      <OrbitControls
        makeDefault
        enablePan={false}
        enableZoom={false}
        minPolarAngle={0.55}
        maxPolarAngle={Math.PI / 2.05}
        autoRotate={autoRotate}
        autoRotateSpeed={0.55}
        target={[0.15, 0.15, 0]}
        dampingFactor={0.06}
        enableDamping
      />
    </>
  );
}

export default function CodingDesk3D({
  accent = "pink",
  autoRotate = true,
  project,
  activeIndex = 0,
  projectCount = 1,
  onOpen,
  onPrev,
  onNext,
  onSelect,
}) {
  return (
    <div className="coding-desk-canvas">
      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{ position: [0.2, 0.85, 5.8], fov: 42 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.05,
        }}
        onCreated={({ gl }) => {
          gl.setClearColor(0x09090b, 0);
        }}
      >
        <Suspense fallback={null}>
          <Scene
            accent={accent}
            autoRotate={autoRotate}
            project={project}
            activeIndex={activeIndex}
            projectCount={projectCount}
            onOpen={onOpen}
            onPrev={onPrev}
            onNext={onNext}
            onSelect={onSelect}
          />
        </Suspense>
      </Canvas>
    </div>
  );
}
