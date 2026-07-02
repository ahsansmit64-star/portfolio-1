import { useRef, useEffect, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Text, RoundedBox, useTexture } from "@react-three/drei";
import * as THREE from "three";
import { useTheme } from "../context/ThemeContext.jsx";
import { registerMagneticNode } from "../three/Cursor3D.jsx";

function CTAButton({ label, url, position, tokens }) {
  const ref = useRef();
  const worldPos = useRef(new THREE.Vector3());
  const [pressed, setPressed] = useState(false);

  useEffect(() => {
    const getPos = () => {
      if (!ref.current) return null;
      ref.current.getWorldPosition(worldPos.current);
      return worldPos.current;
    };
    return registerMagneticNode(getPos);
  }, []);

  useFrame(() => {
    if (!ref.current) return;
    const targetZ = pressed ? -0.03 : 0;
    ref.current.position.z = THREE.MathUtils.lerp(
      ref.current.position.z,
      targetZ,
      0.3
    );
  });

  return (
    <group
      position={position}
      onClick={(e) => {
        e.stopPropagation();
        setPressed(true);
        setTimeout(() => setPressed(false), 180);
        window.open(url, "_blank", "noopener,noreferrer");
      }}
    >
      <RoundedBox ref={ref} args={[1.5, 0.42, 0.1]} radius={0.05} smoothness={4}>
        <meshPhysicalMaterial
          color={tokens.glassColor}
          transmission={tokens.transmission}
          roughness={tokens.roughness}
          metalness={tokens.metalness}
          transparent
          opacity={0.85}
        />
      </RoundedBox>
      <Text
        position={[0, 0, 0.08]}
        fontSize={0.13}
        color={tokens.accentCyan}
        anchorX="center"
        anchorY="middle"
      >
        {label}
      </Text>
    </group>
  );
}

function PhotoFrame({ tokens }) {
  const texture = useTexture("/assets/profile.jpg");

  return (
    <group position={[-2.6, 0.4, 0]}>
      <RoundedBox args={[1.9, 2.4, 0.08]} radius={0.04} smoothness={4}>
        <meshPhysicalMaterial
          color={tokens.glassColor}
          transmission={0.15}
          metalness={0.3}
          roughness={0.3}
        />
      </RoundedBox>
      <mesh position={[0, 0, 0.05]}>
        <planeGeometry args={[1.65, 2.1]} />
        <meshStandardMaterial map={texture} roughness={0.5} />
      </mesh>
    </group>
  );
}

export default function Introduction() {
  const { tokens } = useTheme();

  return (
    <group position={[0, 0, 0]}>
      <PhotoFrame tokens={tokens} />

      <Text
        position={[0.3, 1.05, 0]}
        fontSize={0.34}
        maxWidth={5}
        color={tokens.textColor}
        anchorX="center"
        anchorY="middle"
      >
        Mohammad Ahsan Naseer
      </Text>

      <Text
        position={[0.3, 0.55, 0]}
        fontSize={0.15}
        color={tokens.accentCyan}
        anchorX="center"
        anchorY="middle"
      >
        Professional Web Developer & Web Designer
      </Text>

      <Text
        position={[0.3, 0.15, 0]}
        fontSize={0.12}
        color={tokens.textColor}
        anchorX="center"
        anchorY="middle"
        fillOpacity={0.7}
      >
        Based in Quetta, Pakistan
      </Text>

      <CTAButton
        label="FIVERR PROFILE"
        url="https://www.fiverr.com/"
        position={[-0.5, -0.55, 0]}
        tokens={tokens}
      />
      <CTAButton
        label="LINKEDIN"
        url="https://www.linkedin.com/"
        position={[1.15, -0.55, 0]}
        tokens={tokens}
      />
    </group>
  );
}
