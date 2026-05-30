"use client";

import { Suspense, useEffect, useLayoutEffect, useRef, useState } from "react";
import * as THREE from "three";
import { Canvas, useThree } from "@react-three/fiber";
import {
  Bounds,
  ContactShadows,
  Environment,
  Html,
  OrbitControls,
  SoftShadows,
  useGLTF,
  useProgress
} from "@react-three/drei";
import { EffectComposer, N8AO } from "@react-three/postprocessing";

const MOBILE_QUERY = "(max-width: 767px), (pointer: coarse)";
const MODEL_URL = "/Models/residential_walkthrough_lite.glb";
const HDRI_URL = "/HDRI/kiara_interior_1k.exr";
const MODEL_DISPLAY_SPAN = 18;
const SAFE_CAMERA_POSITION = new THREE.Vector3(10, 7, 10);

function useMobileFallback() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return undefined;
    const query = window.matchMedia(MOBILE_QUERY);
    const update = () => setIsMobile(query.matches);
    update();
    query.addEventListener?.("change", update);
    return () => query.removeEventListener?.("change", update);
  }, []);

  return isMobile;
}

function ViewerProgress() {
  const { progress } = useProgress();

  return (
    <Html center>
      <div className="walkthrough-viewer__loader">
        <span>Loading walkthrough</span>
        <strong>{Math.round(progress)}%</strong>
      </div>
    </Html>
  );
}

/**
 * Convert non-lit materials (MeshBasicMaterial — typical of SketchUp /
 * Blender FBX-→-glTF exports) to MeshStandardMaterial so they actually
 * respond to lights, shadows, and the HDRI environment map. This was
 * the real source of the "plastic / SketchUp" look — Basic materials
 * ignore every light in the scene, so previous HDRI / tone-mapping
 * fixes had no visible effect on those surfaces.
 *
 * For materials that are already MeshStandard / MeshPhysical, just
 * normalise the texture color space + clamp roughness for a believable
 * matte interior, and detect metal / glass by name so brass and chrome
 * keep their reflectivity.
 */
function fixMaterial(material) {
  if (!material) return material;

  const name = `${material.name || ""}`.toLowerCase();
  const isMetal =
    name.includes("metal") ||
    name.includes("steel") ||
    name.includes("brass") ||
    name.includes("chrome");
  const isGlass = name.includes("glass") || name.includes("window");

  if (material.type === "MeshBasicMaterial") {
    const standard = new THREE.MeshStandardMaterial({
      map: material.map ?? null,
      color: material.color ? material.color.clone() : new THREE.Color("#ffffff"),
      transparent: material.transparent,
      opacity: material.opacity ?? 1,
      side: material.side ?? THREE.DoubleSide,
      roughness: isMetal ? 0.32 : 0.78,
      metalness: isMetal ? 0.6 : 0,
      envMapIntensity: isMetal ? 0.95 : 0.65
    });
    standard.name = material.name;
    if (standard.map) {
      standard.map.colorSpace = THREE.SRGBColorSpace;
      standard.map.anisotropy = 8;
      standard.map.needsUpdate = true;
    }
    return standard;
  }

  if (material.map) {
    material.map.colorSpace = THREE.SRGBColorSpace;
    material.map.anisotropy = 8;
    material.map.needsUpdate = true;
  }

  if (material.emissiveMap) {
    material.emissiveMap.colorSpace = THREE.SRGBColorSpace;
    material.emissiveMap.needsUpdate = true;
  }

  if ("roughness" in material && "metalness" in material) {
    if (isMetal) {
      material.metalness = Math.max(material.metalness ?? 0.6, 0.45);
      material.roughness = Math.max(material.roughness ?? 0.38, 0.28);
    } else if (!isGlass) {
      material.metalness = 0;
      material.roughness = Math.max(material.roughness ?? 0.72, 0.6);
    }
  }

  if ("envMapIntensity" in material) {
    material.envMapIntensity = isMetal ? 0.95 : 0.7;
  }

  material.side = THREE.DoubleSide;
  material.needsUpdate = true;
  return material;
}

function ResidenceModel({ controlsRef }) {
  const camera = useThree((state) => state.camera);
  const invalidate = useThree((state) => state.invalidate);
  const { scene } = useGLTF(MODEL_URL, true, true);

  useLayoutEffect(() => {
    scene.position.set(0, 0, 0);
    scene.scale.setScalar(1);
    scene.updateMatrixWorld(true);

    const bounds = new THREE.Box3().setFromObject(scene);
    const center = new THREE.Vector3();
    const size = new THREE.Vector3();
    bounds.getCenter(center);
    bounds.getSize(size);

    const displayScale =
      MODEL_DISPLAY_SPAN / Math.max(size.x, size.z, MODEL_DISPLAY_SPAN);

    scene.scale.setScalar(displayScale);
    scene.position.set(
      -center.x * displayScale,
      -bounds.min.y * displayScale,
      -center.z * displayScale
    );
    scene.updateMatrixWorld(true);

    scene.traverse((child) => {
      if (!child.isMesh) return;

      child.castShadow = true;
      child.receiveShadow = true;
      child.frustumCulled = true;

      if (Array.isArray(child.material)) {
        child.material = child.material.map((m) => fixMaterial(m));
      } else {
        child.material = fixMaterial(child.material);
      }
    });

    const target = new THREE.Vector3(
      0,
      Math.max(size.y * displayScale * 0.42, 0.9),
      0
    );
    const raf = requestAnimationFrame(() => {
      camera.position.copy(SAFE_CAMERA_POSITION);
      camera.lookAt(target);
      const controls = controlsRef.current;
      if (controls) {
        controls.target.copy(target);
        controls.update();
      }
      invalidate();
    });

    return () => cancelAnimationFrame(raf);
  }, [camera, controlsRef, invalidate, scene]);

  return <primitive object={scene} dispose={null} />;
}

function StableOrbitControls({ controlsRef }) {
  const invalidate = useThree((state) => state.invalidate);

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      autoRotate={false}
      dampingFactor={0.06}
      enableDamping
      enablePan
      enableZoom
      maxDistance={30}
      minDistance={2}
      onChange={invalidate}
    />
  );
}

function ResidenceScene() {
  const controlsRef = useRef(null);

  return (
    <>
      <ambientLight intensity={0.22} />
      <directionalLight
        castShadow
        color="#f7e2b8"
        intensity={2.8}
        position={[6, 10, 6]}
        shadow-bias={-0.0001}
        shadow-mapSize={[2048, 2048]}
      />
      <directionalLight color="#b9c8ff" intensity={0.55} position={[-5, 4, -5]} />
      <directionalLight color="#f2d6a0" intensity={0.35} position={[0, 5, -8]} />

      <Environment
        files={HDRI_URL}
        background={false}
        environmentIntensity={1.0}
      />
      <SoftShadows size={22} samples={12} focus={0.45} />
      <StableOrbitControls controlsRef={controlsRef} />

      <Bounds fit clip observe margin={1.15}>
        <ResidenceModel controlsRef={controlsRef} />
      </Bounds>

      {/* Invisible plane that only catches shadows — gives architectural
          shadows somewhere to land when the GLB has no floor mesh of
          its own, without painting a visible ground. */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -0.02, 0]}
        receiveShadow
      >
        <planeGeometry args={[30, 30]} />
        <shadowMaterial transparent opacity={0.28} />
      </mesh>

      <ContactShadows
        blur={2.5}
        far={6}
        frames={1}
        opacity={0.55}
        position={[0, -0.015, 0]}
        scale={25}
      />

      {/* Screen-space AO — darkens wall/floor junctions and inside
          corners so the interior reads with depth rather than as a
          uniformly lit volume. multisampling=0 because the renderer
          already handles MSAA via antialias=true on the Canvas. */}
      <EffectComposer multisampling={0}>
        <N8AO aoRadius={1.2} intensity={2.4} distanceFalloff={0.35} />
      </EffectComposer>
    </>
  );
}

export default function ResidentialWalkthroughViewer({
  className = "",
  title
}) {
  const useFallback = useMobileFallback();

  if (useFallback) {
    return (
      <div className={`walkthrough-viewer walkthrough-viewer--fallback ${className}`}>
        <div className="walkthrough-viewer__fallback-copy">
          <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#C0A66A]">
            Live walkthrough
          </p>
          <h2 className="mt-2 font-serif text-[clamp(1.7rem,4vw,2.6rem)] font-light leading-tight text-[#F3EBDD]">
            {title}
          </h2>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-[#B9B09D]">
            The optimized 3D model is held back on mobile to keep navigation and
            scrolling responsive.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className={`walkthrough-viewer ${className}`}>
      <Canvas
        camera={{ fov: 42, near: 0.1, far: 1000, position: [7, 4.5, 7] }}
        dpr={[1, 1.5]}
        frameloop="demand"
        gl={{
          antialias: true,
          powerPreference: "high-performance"
        }}
        shadows
        onCreated={({ gl, scene, invalidate }) => {
          gl.outputColorSpace = THREE.SRGBColorSpace;
          gl.toneMapping = THREE.ACESFilmicToneMapping;
          gl.toneMappingExposure = 1.15;
          gl.shadowMap.enabled = true;
          gl.shadowMap.type = THREE.PCFSoftShadowMap;
          scene.background = new THREE.Color("#07110d");
          invalidate();
        }}
      >
        <Suspense fallback={<ViewerProgress />}>
          <ResidenceScene />
        </Suspense>
      </Canvas>

      <div className="walkthrough-viewer__hud">
        <span>Orbit</span>
        <span>Pan</span>
        <span>Zoom</span>
      </div>
    </div>
  );
}

useGLTF.preload(MODEL_URL, true, true);
