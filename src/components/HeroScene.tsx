import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { Canvas, useFrame, useLoader, useThree } from "@react-three/fiber";
import { Float, useGLTF } from "@react-three/drei";

/**
 * One fixed 3D canvas for the whole page (pointer-events none, sits behind the text).
 * Neon-style centre avatar: a cut-out of Vladimir stands in front of glowing rings and light.
 * The layers sit at different depths, so they shift against each other with the mouse (parallax)
 * and with the scroll (the whole group drifts to the side, turns, shrinks and fades out).
 *
 * A real 3D model can be added at public/models/avatar.glb and appears automatically.
 */

const SIZE = 3.0; // world units, height of the figure and diameter of the rings
const CYAN = "#00f0ff";
const VIOLET = "#8b5cf6";
const AVATAR_IMG = "/images/avatar-neon.png";
const AVATAR_ASPECT = 638 / 940;

// Mouse position in -1..1, shared by the scene (the canvas itself ignores pointer events).
const mouse = { x: 0, y: 0 };

const smooth = (a: number, b: number, v: number) => {
  const t = Math.min(1, Math.max(0, (v - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

// Soft radial glow texture (white centre fading to nothing), tinted by the material colour.
const makeGlow = () => {
  const size = 256;
  const c = document.createElement("canvas");
  c.width = c.height = size;
  const ctx = c.getContext("2d")!;
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  g.addColorStop(0, "rgba(255,255,255,1)");
  g.addColorStop(0.35, "rgba(255,255,255,0.45)");
  g.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  return new THREE.CanvasTexture(c);
};

type Fade = { value: number };

// A ring that turns slowly; opacity follows the shared fade.
const Ring = ({ radius, width, color, base, z, speed, fade, tilt = 0 }: {
  radius: number; width: number; color: string; base: number; z: number; speed: number; fade: Fade; tilt?: number;
}) => {
  const mesh = useRef<THREE.Mesh>(null);
  useFrame((_, dt) => {
    const m = mesh.current;
    if (!m) return;
    m.rotation.z += dt * speed;
    (m.material as THREE.MeshBasicMaterial).opacity = base * fade.value;
  });
  return (
    <mesh ref={mesh} position={[0, 0, z]} rotation={[tilt, 0, 0]}>
      <ringGeometry args={[radius, radius + width, 128]} />
      <meshBasicMaterial color={color} transparent opacity={base} side={THREE.DoubleSide} depthWrite={false} blending={THREE.AdditiveBlending} />
    </mesh>
  );
};

// Dashed ring made of short arcs, like the tech circles behind the Neon avatar.
const DashedRing = ({ radius, color, z, speed, fade }: { radius: number; color: string; z: number; speed: number; fade: Fade }) => {
  const group = useRef<THREE.Group>(null);
  const arcs = useMemo(() => Array.from({ length: 18 }, (_, i) => i), []);
  useFrame((_, dt) => {
    const g = group.current;
    if (!g) return;
    g.rotation.z += dt * speed;
    g.children.forEach((c) => ((c as THREE.Mesh).material as THREE.MeshBasicMaterial).opacity = 0.55 * fade.value);
  });
  return (
    <group ref={group} position={[0, 0, z]}>
      {arcs.map((i) => (
        <mesh key={i} rotation={[0, 0, (i / arcs.length) * Math.PI * 2]}>
          <ringGeometry args={[radius, radius + 0.012, 24, 1, 0, (Math.PI * 2) / arcs.length * 0.55]} />
          <meshBasicMaterial color={color} transparent opacity={0.55} side={THREE.DoubleSide} depthWrite={false} blending={THREE.AdditiveBlending} />
        </mesh>
      ))}
    </group>
  );
};

// Thin glowing UI card floating beside the figure (adds depth when the group turns).
const GlassCard = ({ position, size, color, fade }: { position: [number, number, number]; size: [number, number]; color: string; fade: Fade }) => {
  const lines = useMemo(() => new THREE.EdgesGeometry(new THREE.PlaneGeometry(size[0], size[1])), [size]);
  const mat = useRef<THREE.LineBasicMaterial>(null);
  const fill = useRef<THREE.MeshBasicMaterial>(null);
  useFrame(() => {
    if (mat.current) mat.current.opacity = 0.8 * fade.value;
    if (fill.current) fill.current.opacity = 0.1 * fade.value;
  });
  return (
    <Float speed={1.6} floatIntensity={0.6} rotationIntensity={0.1}>
      <group position={position}>
        <mesh>
          <planeGeometry args={size} />
          <meshBasicMaterial ref={fill} color={color} transparent opacity={0.1} depthWrite={false} blending={THREE.AdditiveBlending} />
        </mesh>
        <lineSegments geometry={lines}>
          <lineBasicMaterial ref={mat} color={color} transparent opacity={0.8} />
        </lineSegments>
        {[0.28, 0, -0.28].map((k) => (
          <mesh key={k} position={[-size[0] * 0.12, size[1] * k, 0.001]}>
            <planeGeometry args={[size[0] * 0.55, 0.018]} />
            <meshBasicMaterial color={color} transparent opacity={0.5} depthWrite={false} />
          </mesh>
        ))}
      </group>
    </Float>
  );
};

const Figure = ({ fade }: { fade: Fade }) => {
  const tex = useLoader(THREE.TextureLoader, AVATAR_IMG);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  const body = useRef<THREE.MeshBasicMaterial>(null);
  const h = SIZE * 1.18;
  const w = h * AVATAR_ASPECT;

  useFrame(() => {
    if (body.current) body.current.opacity = fade.value;
  });

  return (
    <group position={[0, -0.12, 0.2]}>
      <mesh>
        <planeGeometry args={[w, h]} />
        <meshBasicMaterial ref={body} map={tex} transparent toneMapped={false} depthWrite={false} />
      </mesh>
    </group>
  );
};

// Real 3D model slot: drop a file at public/models/avatar.glb and it appears automatically.
const ModelAvatar = ({ fade }: { fade: Fade }) => {
  const { scene } = useGLTF("/models/avatar.glb");
  const model = useMemo(() => {
    const s = scene.clone(true);
    const box = new THREE.Box3().setFromObject(s);
    const size = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());
    const k = (SIZE * 1.1) / Math.max(size.y, 0.001);
    s.scale.setScalar(k);
    s.position.set(-center.x * k, -center.y * k, 0);
    s.traverse((o) => {
      const mesh = o as THREE.Mesh;
      if (mesh.isMesh) {
        const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
        mats.forEach((m) => (m.transparent = true));
      }
    });
    return s;
  }, [scene]);

  useFrame(() => {
    model.traverse((o) => {
      const mesh = o as THREE.Mesh;
      if (mesh.isMesh) {
        const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
        mats.forEach((m) => (m.opacity = fade.value));
      }
    });
  });

  return (
    <group position={[0, 0, 0.5]}>
      <primitive object={model} />
    </group>
  );
};

const useModelExists = () => {
  const [exists, setExists] = useState(false);
  useEffect(() => {
    let alive = true;
    fetch("/models/avatar.glb", { method: "HEAD" })
      .then((r) => {
        const type = r.headers.get("content-type") || "";
        if (alive && r.ok && !type.includes("text/html")) setExists(true);
      })
      .catch(() => undefined);
    return () => {
      alive = false;
    };
  }, []);
  return exists;
};

const Scene = ({ fade }: { fade: Fade }) => {
  const glowTex = useMemo(makeGlow, []);
  const glowA = useRef<THREE.MeshBasicMaterial>(null);
  const glowB = useRef<THREE.MeshBasicMaterial>(null);
  const hasModel = useModelExists();

  useFrame(() => {
    if (glowA.current) glowA.current.opacity = 0.5 * fade.value;
    if (glowB.current) glowB.current.opacity = 0.35 * fade.value;
  });

  return (
    <>
      {/* deep violet and cyan light pools behind everything */}
      <mesh position={[0, 0.1, -1.6]}>
        <planeGeometry args={[SIZE * 2.4, SIZE * 2.4]} />
        <meshBasicMaterial ref={glowA} map={glowTex} color={VIOLET} transparent opacity={0.5} depthWrite={false} blending={THREE.AdditiveBlending} />
      </mesh>
      <mesh position={[0, -0.2, -1.2]}>
        <planeGeometry args={[SIZE * 1.6, SIZE * 1.6]} />
        <meshBasicMaterial ref={glowB} map={glowTex} color={CYAN} transparent opacity={0.35} depthWrite={false} blending={THREE.AdditiveBlending} />
      </mesh>


      <Suspense fallback={null}>
        <Figure fade={fade} />
      </Suspense>
      {hasModel && (
        <Suspense fallback={null}>
          <ModelAvatar fade={fade} />
        </Suspense>
      )}
    </>
  );
};

const Rig = () => {
  const group = useRef<THREE.Group>(null);
  const fade = useRef<Fade>({ value: 1 }).current;
  const { viewport } = useThree();

  useFrame((_, dt) => {
    const g = group.current;
    if (!g) return;
    const h = window.innerHeight;
    const s = Math.min(1, window.scrollY / (h * 1.3)); // 0 at top, 1 after ~1.3 screens
    const narrow = viewport.width < 5.2;
    // fit the composition into the centre third of the screen (about 70% of the width on phones)
    const baseScale = Math.min(1, Math.max(0.35, (viewport.width * (narrow ? 0.7 : 0.4)) / (SIZE * 1.15)));

    const tx = s * viewport.width * (narrow ? 0.0 : 0.3);
    const ty = (narrow ? 0.7 : -0.05) - s * 1.1;
    const trx = -mouse.y * 0.1;
    const try_ = mouse.x * 0.22 + s * 1.1;
    const ts = baseScale * (1 - s * 0.45);

    const k = 1 - Math.exp(-dt * 5);
    g.position.x += (tx - g.position.x) * k;
    g.position.y += (ty - g.position.y) * k;
    g.rotation.x += (trx - g.rotation.x) * k;
    g.rotation.y += (try_ - g.rotation.y) * k;
    g.scale.setScalar(g.scale.x + (ts - g.scale.x) * k);

    fade.value = 1 - smooth(0.3, 0.7, s);
    g.visible = fade.value > 0.01; // hides the sparkles too once the avatar has faded out
  });

  return (
    <group ref={group} scale={0.001}>
      <Scene fade={fade} />
    </group>
  );
};

const HeroScene = () => {
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <div aria-hidden="true" className="fixed inset-0 z-[5] pointer-events-none">
      <Canvas
        dpr={[1, 1.6]}
        camera={{ position: [0, 0, 6], fov: 40 }}
        gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
        style={{ pointerEvents: "none" }}
      >
        <Rig />
      </Canvas>
    </div>
  );
};

export default HeroScene;
