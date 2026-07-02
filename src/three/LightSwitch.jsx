import { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import gsap from "gsap";
import { useTheme } from "../context/ThemeContext.jsx";

export default function LightSwitch({ position }) {
  const { mode, toggle, tokens } = useTheme();
  const toggleRef = useRef();
  const [hovered, setHovered] = useState(false);

  const handleClick = (e) => {
    e.stopPropagation();
    toggle();
    if (toggleRef.current) {
      gsap.to(toggleRef.current.position, {
        x: mode === "dark" ? 0.09 : -0.09,
        duration: 0.35,
        ease: "back.out(2)"
      });
    }
  };

  useFrame(() => {
    if (toggleRef.current) {
      const targetScale = hovered ? 1.15 : 1;
      toggleRef.current.scale.lerp(
        { x: targetScale, y: targetScale, z: targetScale },
        0.2
      );
    }
  });

  return (
    <group
      position={position}
      onClick={handleClick}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
    >
      {/* plate */}
      <RoundedBox args={[0.26, 0.42, 0.05]} radius={0.03} smoothness={4}>
        <meshStandardMaterial
          color={tokens.glassColor}
          metalness={0.4}
          roughness={0.4}
        />
      </RoundedBox>
      {/* toggle nub */}
      <mesh
        ref={toggleRef}
        position={[mode === "dark" ? -0.09 : 0.09, 0, 0.04]}
      >
        <sphereGeometry args={[0.07, 24, 24]} />
        <meshStandardMaterial
          color={tokens.accentCyan}
          emissive={tokens.accentCyan}
          emissiveIntensity={1.4}
          toneMapped={false}
        />
      </mesh>
    </group>
  );
}
