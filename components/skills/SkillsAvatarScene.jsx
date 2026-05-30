"use client";

import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import SafAvatarModel from "@/components/skills/SafAvatarModel";

// Front-facing yaw, calibrated via the temporary FRONT TEST panel.
// Applied once on the outermost parent group that contains the avatar.
const AVATAR_YAW = -Math.PI / 2;

// FIX 5: thin flat brass ring with a soft moss/brass glow halo underneath
// — sits below the feet, shoulder-span wide, no chunky cylinder.
function Pedestal() {
  return (
    <group position={[0, 0, 0]}>
      {/* outer soft brass glow (acts as the box-shadow halo) */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.002, 0]}>
        <circleGeometry args={[0.72, 64]} />
        <meshBasicMaterial color="#C0A66A" transparent opacity={0.09} />
      </mesh>
      {/* moss inner glow */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.006, 0]}>
        <circleGeometry args={[0.58, 64]} />
        <meshBasicMaterial color="#8FAF91" transparent opacity={0.12} />
      </mesh>
      {/* thin brass ring — the visible pedestal edge */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.012, 0]}>
        <ringGeometry args={[0.55, 0.585, 64]} />
        <meshBasicMaterial color="#C0A66A" transparent opacity={0.62} />
      </mesh>
    </group>
  );
}

function LoadingRecord() {
  return (
    <Html center>
      <div className="whitespace-nowrap border border-[rgba(216,226,203,0.18)] bg-[#050807]/95 px-4 py-3 font-mono text-[10px] uppercase tracking-[0.24em] text-[#B9B09D]">
        Loading avatar record
      </div>
    </Html>
  );
}

export default function SkillsAvatarScene() {
  return (
    <Canvas
      // Camera nudged back slightly from the spec [0, 1.35, 4.5] → [0, 1.35, 5.1]
      camera={{ fov: 35, near: 0.1, far: 80, position: [0, 1.35, 5.1] }}
      dpr={[1, 1.5]}
      gl={{ alpha: true, antialias: false, powerPreference: "low-power" }}
      shadows={false}
      // Static scene — render only when something invalidates (resize,
      // window focus). Zero idle GPU/CPU cost while user reads the page.
      frameloop="demand"
      onCreated={({ camera, gl, invalidate }) => {
        gl.setClearColor("#000000", 0);
        camera.lookAt(0, 1.15, 0);
        // ensure first paint after camera settles
        invalidate();
      }}
    >
      <fog attach="fog" args={["#050807", 7, 14]} />
      <ambientLight intensity={0.78} />
      <hemisphereLight args={["#F3EBDD", "#0B1410", 1.35]} />
      <directionalLight color="#F3EBDD" intensity={1.7} position={[-3, 4.5, 3]} />
      <pointLight color="#8FAF91" intensity={1.2} position={[2.4, 1.55, 2.2]} />
      <pointLight color="#C0A66A" intensity={0.72} position={[-2.2, 0.2, 1.6]} />

      <Suspense fallback={<LoadingRecord />}>
        <Pedestal />
        {/* Single outermost parent group carries the avatar yaw.
            No rotation on child meshes, camera, or pedestal. */}
        <group rotation={[0, AVATAR_YAW, 0]}>
          <SafAvatarModel floorY={0.045} targetHeight={2.56} />
        </group>
      </Suspense>

      {/* Avatar is fully static. OrbitControls was disabled-on-every-axis,
          so it added a render listener and helper geometry without doing
          anything visible — removed to keep the scene truly demand-only. */}
    </Canvas>
  );
}
