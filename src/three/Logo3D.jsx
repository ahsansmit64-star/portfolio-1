import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Center, Text3D } from "@react-three/drei";
import { useTheme } from "../context/ThemeContext.jsx";

// Typeface JSON served from the three.js package itself via CDN.
const FONT_URL =
  "https://cdn.jsdelivr.net/npm/three@0.168.0/examples/fonts/helvetiker_bold.typeface.json";

export default function Logo3D() {
  const { tokens } = useTheme();
  const groupRef = useRef();

  useFrame((state) => {
    if (!groupRef.current) return;
    groupRef.current.position.y =
      1.9 + Math.sin(state.clock.elapsedTime * 0.8) * 0.04;
  });

  return (
    <group ref={groupRef} position={[0, 1.9, 4.6]}>
      <Center>
        <Text3D
          font={FONT_URL}
          size={0.28}
          height={0.06}
          curveSegments={6}
          bevelEnabled
          bevelThickness={0.01}
          bevelSize={0.008}
        >
          {"<> MAN.DEV"}
          <meshPhysicalMaterial
            color={tokens.accentCyan}
            emissive={tokens.accentCyan}
            emissiveIntensity={tokens.emissiveIntensity * 0.5}
            metalness={0.6}
            roughness={0.2}
            toneMapped={false}
          />
        </Text3D>
      </Center>
    </group>
  );
}
