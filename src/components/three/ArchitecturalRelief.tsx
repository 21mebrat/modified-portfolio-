"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

import type { ThemeMode } from "@/components/PreferencesProvider";
import type { SystemTierId } from "@/components/three/ArchitecturalReliefFallback";

const VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  uniform vec2 uPointer;
  uniform float uTier;

  varying vec2 vUv;
  varying float vElevation;
  varying float vStep;
  varying vec3 vNormalDir;

  float waveField(vec2 p, float t, float tier) {
    float freqA = 2.6 + tier * 0.55;
    float freqB = 3.4 - tier * 0.35;
    float a = sin(p.x * freqA + t * 0.65) * cos(p.y * freqB - t * 0.45);
    float b = sin((p.x + p.y) * 4.2 - t * 0.5 + tier * 1.4) * 0.45;
    return (a + b) * 0.24;
  }

  void main() {
    vUv = uv;
    vec3 pos = position;

    float dPointer = distance(uv, uPointer * 0.5 + 0.5);
    float ripple = exp(-dPointer * 4.5) * sin(dPointer * 18.0 - uTime * 3.0) * 0.14;

    float raw = waveField(pos.xy, uTime, uTier) + ripple;
    // Architectural terraced quantization blended with smooth flow
    float stepped = floor(raw * 14.0) / 14.0;
    float elevation = mix(raw, stepped, 0.62);

    pos.z += elevation;
    vElevation = elevation;
    vStep = stepped;

    // Finite-difference normal approximation for crisp sculptural lighting
    float eps = 0.04;
    float ex = waveField(pos.xy + vec2(eps, 0.0), uTime, uTier);
    float ey = waveField(pos.xy + vec2(0.0, eps), uTime, uTier);
    vec3 n = normalize(vec3((raw - ex) * 5.0, (raw - ey) * 5.0, 1.0));
    vNormalDir = n;

    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const FRAGMENT_SHADER = /* glsl */ `
  uniform vec3 uBaseColor;
  uniform vec3 uSurfaceColor;
  uniform vec3 uAccentColor;
  uniform vec3 uHighlightColor;
  uniform vec2 uPointer;
  uniform float uTier;

  varying vec2 vUv;
  varying float vElevation;
  varying float vStep;
  varying vec3 vNormalDir;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  void main() {
    // Directional studio key + warm rim light
    vec3 lightDir = normalize(vec3(0.45 + uPointer.x * 0.35, 0.65 + uPointer.y * 0.35, 0.85));
    float diff = clamp(dot(vNormalDir, lightDir), 0.0, 1.0);

    // Subtle architectural contour lines along terraced steps
    float contour = abs(fract(vElevation * 14.0) - 0.5);
    float lineMask = 1.0 - smoothstep(0.02, 0.09, contour);

    // Active tier horizontal stratum band
    float tierCenter = 0.78 - uTier * 0.28;
    float bandMask = smoothstep(0.22, 0.02, abs(vUv.y - tierCenter));

    // Fine mineral paper grain
    float grain = (hash(vUv * 420.0) - 0.5) * 0.032;

    vec3 col = mix(uBaseColor, uSurfaceColor, clamp(vElevation * 2.2 + 0.5, 0.0, 1.0));
    col = mix(col, uHighlightColor, diff * 0.38);
    col = mix(col, uAccentColor, bandMask * 0.72 * (0.55 + diff * 0.45));
    col = mix(col, uAccentColor, lineMask * (0.18 + bandMask * 0.45));

    // Soft vignette framing toward slab edges
    float edgeFade = smoothstep(0.0, 0.06, vUv.x) * smoothstep(1.0, 0.94, vUv.x)
                   * smoothstep(0.0, 0.06, vUv.y) * smoothstep(1.0, 0.94, vUv.y);
    col = mix(uBaseColor * 0.88, col, edgeFade);
    col += grain;

    gl_FragColor = vec4(col, 1.0);
  }
`;

const TIER_INDEX: Record<SystemTierId, number> = {
  client: 0,
  service: 1,
  persistence: 2,
};

const SHADER_PALETTES = {
  light: {
    base: "#DDD4C6",
    surface: "#F5F1EA",
    accent: "#A4381B",
    highlight: "#FFFFFF",
    wire: "#7C756A",
  },
  dark: {
    base: "#171513",
    surface: "#2D2924",
    accent: "#C94A25",
    highlight: "#EDE5D8",
    wire: "#8A8276",
  },
} as const;

function SculptedShaderRelief({
  activeTier,
  theme,
  pointer,
  isPaused,
}: {
  activeTier: SystemTierId;
  theme: ThemeMode;
  pointer: React.RefObject<{ x: number; y: number }>;
  isPaused: boolean;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const frameRef = useRef<THREE.LineSegments>(null);
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const smoothedTier = useRef(0);
  const smoothedPointer = useRef(new THREE.Vector2(0, 0));

  const palette = SHADER_PALETTES[theme];

  const initialUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPointer: { value: new THREE.Vector2(0, 0) },
      uTier: { value: 0 },
      uBaseColor: { value: new THREE.Color(SHADER_PALETTES.light.base) },
      uSurfaceColor: { value: new THREE.Color(SHADER_PALETTES.light.surface) },
      uAccentColor: { value: new THREE.Color(SHADER_PALETTES.light.accent) },
      uHighlightColor: { value: new THREE.Color(SHADER_PALETTES.light.highlight) },
    }),
    []
  );

  useEffect(() => {
    const mat = materialRef.current;
    if (!mat) return;
    mat.uniforms.uBaseColor?.value.set(palette.base);
    mat.uniforms.uSurfaceColor?.value.set(palette.surface);
    mat.uniforms.uAccentColor?.value.set(palette.accent);
    mat.uniforms.uHighlightColor?.value.set(palette.highlight);
  }, [palette]);

  const { planeGeo, frameGeo } = useMemo(() => {
    const plane = new THREE.PlaneGeometry(5.6, 4.1, 110, 84);
    const box = new THREE.BoxGeometry(5.75, 4.25, 0.28);
    const edges = new THREE.EdgesGeometry(box);
    box.dispose();
    return { planeGeo: plane, frameGeo: edges };
  }, []);

  useEffect(() => {
    return () => {
      planeGeo.dispose();
      frameGeo.dispose();
    };
  }, [planeGeo, frameGeo]);

  useFrame((_, delta) => {
    if (isPaused) return;
    const dt = Math.min(delta, 0.05);
    const mat = materialRef.current;

    const targetPointerX = pointer.current?.x ?? 0;
    const targetPointerY = pointer.current?.y ?? 0;
    smoothedPointer.current.x = THREE.MathUtils.lerp(
      smoothedPointer.current.x,
      targetPointerX,
      dt * 5
    );
    smoothedPointer.current.y = THREE.MathUtils.lerp(
      smoothedPointer.current.y,
      targetPointerY,
      dt * 5
    );

    const targetTier = TIER_INDEX[activeTier];
    smoothedTier.current = THREE.MathUtils.lerp(
      smoothedTier.current,
      targetTier,
      dt * 4
    );

    if (mat) {
      if (mat.uniforms.uTime) {
        mat.uniforms.uTime.value += dt;
      }
      if (mat.uniforms.uPointer) {
        mat.uniforms.uPointer.value.copy(smoothedPointer.current);
      }
      if (mat.uniforms.uTier) {
        mat.uniforms.uTier.value = smoothedTier.current;
      }
    }

    if (groupRef.current) {
      const targetRotY = smoothedPointer.current.x * 0.18 - 0.16;
      const targetRotX = -smoothedPointer.current.y * 0.12 + 0.14;
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        targetRotY,
        dt * 4
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        targetRotX,
        dt * 4
      );
    }

    if (frameRef.current && mat?.uniforms.uTime) {
      frameRef.current.position.z =
        0.08 + Math.sin(mat.uniforms.uTime.value * 0.8) * 0.02;
    }
  });

  return (
    <group ref={groupRef} position={[0, 0, -0.25]}>
      <mesh geometry={planeGeo}>
        <shaderMaterial
          ref={materialRef}
          vertexShader={VERTEX_SHADER}
          fragmentShader={FRAGMENT_SHADER}
          uniforms={initialUniforms}
        />
      </mesh>
      <lineSegments ref={frameRef} geometry={frameGeo} position={[0, 0, 0.08]}>
        <lineBasicMaterial color={palette.wire} transparent opacity={0.45} />
      </lineSegments>
    </group>
  );
}

interface ArchitecturalReliefProps {
  activeTier: SystemTierId;
  theme: ThemeMode;
  onReady: () => void;
  onWebGLError: () => void;
}

export default function ArchitecturalRelief({
  activeTier,
  theme,
  onReady,
  onWebGLError,
}: ArchitecturalReliefProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const pointerRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const [inView, setInView] = useState(true);
  const [tabVisible, setTabVisible] = useState(true);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setInView(entry.isIntersecting);
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleVisibility = () => {
      setTabVisible(document.visibilityState === "visible");
    };
    document.addEventListener("visibilitychange", handleVisibility);
    return () => document.removeEventListener("visibilitychange", handleVisibility);
  }, []);

  const isPaused = !inView || !tabVisible;

  return (
    <div
      ref={containerRef}
      className="relative h-full w-full overflow-hidden"
      onPointerMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
        pointerRef.current = { x: nx, y: ny };
      }}
      onPointerLeave={() => {
        pointerRef.current = { x: 0, y: 0 };
      }}
    >
      <Canvas
        dpr={[1, 1.75]}
        frameloop={isPaused ? "never" : "always"}
        camera={{ position: [0, 0, 5.2], fov: 38 }}
        gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
        onCreated={({ gl }) => {
          onReady();
          gl.domElement.addEventListener("webglcontextlost", (e) => {
            e.preventDefault();
            onWebGLError();
          });
        }}
      >
        <SculptedShaderRelief
          activeTier={activeTier}
          theme={theme}
          pointer={pointerRef}
          isPaused={isPaused}
        />
      </Canvas>
    </div>
  );
}
