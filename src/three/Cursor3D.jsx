import { useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { useTheme } from "../context/ThemeContext.jsx";

/**
 * Registry that interactive nodes push themselves into so the cursor
 * can magnetically snap toward the nearest one. Simple module-level
 * array keeps this decoupled from React re-renders.
 */
export const magneticNodes = [];

export function registerMagneticNode(getWorldPos) {
  magneticNodes.push(getWorldPos);
  return () => {
    const i = magneticNodes.indexOf(getWorldPos);
    if (i >= 0) magneticNodes.splice(i, 1);
  };
}

export default function Cursor3D() {
  const { tokens } = useTheme();
  const { camera } = useThree();
  const ringRef = useRef();
  const lightRef = useRef();
  const current = useRef(new THREE.Vector3(0, 0.6, 5));

  const raycaster = useMemo(() => new THREE.Raycaster(), []);
  const plane = useMemo(
    () => new THREE.Plane(new THREE.Vector3(0, 0, 1), -5),
    []
  );

  useFrame((state) => {
    plane.constant = -(camera.position.z - 4);
    raycaster.setFromCamera(state.pointer, camera);
    const hit = new THREE.Vector3();
    raycaster.ray.intersectPlane(plane, hit);
    if (!hit) return;

    // magnetic snap toward the nearest registered node within range
    let target = hit;
    let nearestDist = Infinity;
    for (const getPos of magneticNodes) {
      const p = getPos();
      if (!p) continue;
      const d = p.distanceTo(hit);
      if (d < 1.4 && d < nearestDist) {
        nearestDist = d;
        target = p;
      }
    }

    current.current.lerp(target, 0.25);

    if (ringRef.current) {
      ringRef.current.position.copy(current.current);
      const scale = nearestDist < Infinity ? 1.6 : 1;
      ringRef.current.scale.lerp(
        new THREE.Vector3(scale, scale, scale),
        0.2
      );
      ringRef.current.rotation.z += 0.02;
    }
    if (lightRef.current) {
      lightRef.current.position.copy(current.current);
    }
  });

  return (
    <>
      <pointLight
        ref={lightRef}
        color={tokens.accentCyan}
        intensity={2.2}
        distance={4}
        decay={2}
      />
      <mesh ref={ringRef}>
        <torusGeometry args={[0.11, 0.015, 16, 48]} />
        <meshStandardMaterial
          color={tokens.accentCyan}
          emissive={tokens.accentCyan}
          emissiveIntensity={2}
          toneMapped={false}
        />
      </mesh>
    </>
  );
}
