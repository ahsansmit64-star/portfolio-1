import { useRef, useEffect, useMemo } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Text, RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import { useNav } from "../context/NavContext.jsx";
import { useTheme } from "../context/ThemeContext.jsx";
import { registerMagneticNode } from "./Cursor3D.jsx";

function MenuNode({ section, index, total }) {
  const { active, goTo } = useNav();
  const { tokens } = useTheme();
  const meshRef = useRef();
  const worldPos = useRef(new THREE.Vector3());
  const isActive = active === section.id;

  const angle = (index / total) * Math.PI * 2;
  const radius = 1.35;
  const localX = Math.cos(angle) * radius;
  const localY = Math.sin(angle) * radius * 0.35;

  useEffect(() => {
    const getPos = () => {
      if (!meshRef.current) return null;
      meshRef.current.getWorldPosition(worldPos.current);
      return worldPos.current;
    };
    return registerMagneticNode(getPos);
  }, []);

  useFrame((state) => {
    if (!meshRef.current) return;
    const targetScale = isActive ? 1.15 : 1;
    meshRef.current.scale.lerp(
      new THREE.Vector3(targetScale, targetScale, targetScale),
      0.15
    );
    meshRef.current.position.z =
      Math.sin(state.clock.elapsedTime + index) * 0.03;
  });

  return (
    <group
      position={[localX, localY, 0]}
      onClick={(e) => {
        e.stopPropagation();
        goTo(section.id);
      }}
    >
      <RoundedBox
        ref={meshRef}
        args={[0.9, 0.22, 0.06]}
        radius={0.04}
        smoothness={4}
        onPointerOver={() => (document.body.style.cursor = "none")}
      >
        <meshPhysicalMaterial
          color={isActive ? tokens.accentCyan : tokens.glassColor}
          emissive={isActive ? tokens.accentCyan : "#000000"}
          emissiveIntensity={isActive ? 1.2 : 0}
          transmission={tokens.transmission}
          roughness={tokens.roughness}
          metalness={tokens.metalness}
          transparent
          opacity={0.9}
        />
      </RoundedBox>
      <Text
        position={[0, 0, 0.05]}
        fontSize={0.075}
        color={isActive ? "#0f172a" : tokens.textColor}
        anchorX="center"
        anchorY="middle"
        font={undefined}
      >
        {section.label}
      </Text>
    </group>
  );
}

export default function SpatialMenu() {
  const { sections, flying } = useNav();
  const { camera } = useThree();
  const rigRef = useRef();
  const targetPos = useRef(new THREE.Vector3());
  const targetQuat = useRef(new THREE.Quaternion());

  const arranged = useMemo(() => sections, [sections]);

  // The menu is a holographic control deck that follows the camera like a
  // HUD, anchored low-and-forward so it never blocks the section in view.
  useFrame(() => {
    if (!rigRef.current) return;
    const forward = new THREE.Vector3(0, 0, -1)
      .applyQuaternion(camera.quaternion)
      .multiplyScalar(2.6);
    const down = new THREE.Vector3(0, -1, 0).multiplyScalar(0.75);
    targetPos.current.copy(camera.position).add(forward).add(down);
    targetQuat.current.copy(camera.quaternion);

    rigRef.current.position.lerp(targetPos.current, flying ? 0.06 : 0.12);
    rigRef.current.quaternion.slerp(targetQuat.current, flying ? 0.06 : 0.12);
  });

  return (
    <group ref={rigRef}>
      {arranged.map((section, i) => (
        <MenuNode
          key={section.id}
          section={section}
          index={i}
          total={arranged.length}
        />
      ))}
    </group>
  );
}
