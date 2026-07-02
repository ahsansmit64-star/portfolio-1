import { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Text, RoundedBox, Icosahedron } from "@react-three/drei";
import * as THREE from "three";
import { useTheme } from "../context/ThemeContext.jsx";

const SOCIALS = [
  { label: "GitHub", url: "https://github.com/" },
  { label: "Instagram", url: "https://instagram.com/" },
  { label: "Facebook", url: "https://facebook.com/" },
  { label: "Reddit", url: "https://reddit.com/" },
  { label: "LinkedIn", url: "https://linkedin.com/" },
  { label: "Fiverr", url: "https://fiverr.com/" }
];

function SocialIcon({ social, index, tokens }) {
  const ref = useRef();
  const [hovered, setHovered] = useState(false);
  const spin = useRef(0.01);

  useFrame(() => {
    if (!ref.current) return;
    spin.current += (hovered ? 0.06 : 0.01 - spin.current) * 0.1;
    ref.current.rotation.x += spin.current;
    ref.current.rotation.y += spin.current * 1.3;
  });

  const x = (index - (SOCIALS.length - 1) / 2) * 0.85;
  const color = hovered ? tokens.accentViolet : tokens.accentCyan;

  return (
    <group
      position={[x, 0, 0]}
      onClick={(e) => {
        e.stopPropagation();
        window.open(social.url, "_blank", "noopener,noreferrer");
      }}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
    >
      <Icosahedron ref={ref} args={[0.22, 0]}>
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={hovered ? 2.2 : 1}
          wireframe
          toneMapped={false}
        />
      </Icosahedron>
      <Text
        position={[0, -0.42, 0]}
        fontSize={0.07}
        color={tokens.textColor}
        anchorX="center"
      >
        {social.label}
      </Text>
    </group>
  );
}

export default function TeamFooter() {
  const { tokens } = useTheme();

  return (
    <group position={[80, -0.5, -4]}>
      <group position={[0, 1.4, 2]}>
        <RoundedBox args={[3.6, 1, 0.08]} radius={0.06} smoothness={4}>
          <meshPhysicalMaterial
            color={tokens.glassColor}
            transmission={tokens.transmission}
            roughness={tokens.roughness}
            metalness={tokens.metalness}
            transparent
            opacity={0.8}
          />
        </RoundedBox>
        <Text
          position={[-0.75, 0.15, 0.06]}
          fontSize={0.2}
          color={tokens.accentCyan}
          anchorX="center"
        >
          MAN.DEV
        </Text>
        <Text
          position={[0.9, 0.15, 0.06]}
          fontSize={0.11}
          color={tokens.accentViolet}
          anchorX="center"
        >
          Team Diffusion
        </Text>
        <Text
          position={[0, -0.28, 0.06]}
          fontSize={0.075}
          color={tokens.textColor}
          anchorX="center"
          fillOpacity={0.75}
        >
          Follow Me
        </Text>
      </group>

      <group position={[0, 0.2, 2]}>
        {SOCIALS.map((s, i) => (
          <SocialIcon key={s.label} social={s} index={i} tokens={tokens} />
        ))}
      </group>
    </group>
  );
}
