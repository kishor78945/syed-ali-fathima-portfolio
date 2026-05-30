"use client";

import { useLayoutEffect, useRef } from "react";
import { useGLTF } from "@react-three/drei";
import { Box3, Vector3 } from "three";

export const AVATAR_MODEL_PATH =
  "/avatar/1b70bc64-c2d7-44cb-b385-ded4159a122c.glb";

export default function SafAvatarModel({
  floorY = 0.04,
  targetHeight = 2.72,
  ...props
}) {
  const fitRef = useRef(null);
  const { nodes, materials } = useGLTF(AVATAR_MODEL_PATH);
  const geometry =
    nodes?.["tripo_node_10e0e58b-cbe1-467e-a4e1-98083b4e1e73"]?.geometry;
  const material =
    materials?.["tripo_material_10e0e58b-cbe1-467e-a4e1-98083b4e1e73"];

  useLayoutEffect(() => {
    if (!fitRef.current || !geometry) return;

    geometry.computeBoundingBox();
    const box = new Box3().copy(geometry.boundingBox);
    const size = new Vector3();
    const center = new Vector3();

    box.getSize(size);
    box.getCenter(center);

    const scale = targetHeight / Math.max(size.y, 0.001);

    fitRef.current.scale.setScalar(scale);
    fitRef.current.position.set(
      -center.x * scale,
      floorY - box.min.y * scale,
      -center.z * scale
    );
  }, [floorY, geometry, targetHeight]);

  if (!geometry || !material) {
    return null;
  }

  return (
    <group {...props} dispose={null}>
      <group ref={fitRef}>
        <mesh geometry={geometry} material={material} />
      </group>
    </group>
  );
}

useGLTF.preload(AVATAR_MODEL_PATH);
