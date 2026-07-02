import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { Text, RoundedBox } from "@react-three/drei";
import { useTheme } from "../context/ThemeContext.jsx";
import { useNav } from "../context/NavContext.jsx";

const SKILLS = [
  { label: "HTML & JS", value: 0.99 },
  { label: "UI/UX", value: 0.97 },
  { label: "React", value: 0.95 },
  { label: "Node.js", value: 0.9 },
  { label: "TypeScript", value: 0.9 },
  { label: "Database", value: 0.89 },
  { label: "Python", value: 0.85 },
  { label: "Automation", value: 0.85 },
  { label: "Chatbot", value: 0.8 }
];

const COURSES = [
  "DIT",
  "ADIT",
  "Typing",
  "Generative AI & Chatbots",
  "Agentic AI",
  "Web Development"
];

function SkillCylinder({ skill, index, active, tokens }) {
  const fillRef = useRef();
  const maxHeight = 1.4;

  useFrame(() => {
    if (!fillRef.current) return;
    const targetHeight = active ? skill.value * maxHeight : 0.02;
    fillRef.current.scale.y +=
      (targetHeight - fillRef.current.scale.y) * 0.08;
    fillRef.current.position.y = fillRef.current.scale.y / 2;
  });

  const x = (index - (SKILLS.length - 1) / 2) * 0.62;

  return (
    <group position={[x, -0.6, 0]}>
      {/* glass tube */}
      <mesh position={[0, maxHeight / 2, 0]}>
        <cylinderGeometry args={[0.16, 0.16, maxHeight, 24, 1, true]} />
        <meshPhysicalMaterial
          color={tokens.glassColor}
          transmission={0.85}
          roughness={0.15}
          metalness={0.1}
          transparent
          opacity={0.35}
          side={2}
        />
      </mesh>
      {/* fill (scaled cylinder from base) */}
      <mesh ref={fillRef} scale={[1, 0.02, 1]}>
        <cylinderGeometry args={[0.12, 0.12, 1, 24]} />
        <meshStandardMaterial
          color={tokens.accentViolet}
          emissive={tokens.accentViolet}
          emissiveIntensity={1.2}
          toneMapped={false}
        />
      </mesh>
      <Text
        position={[0, -0.18, 0]}
        fontSize={0.075}
        color={tokens.textColor}
        anchorX="center"
        anchorY="middle"
        rotation={[0, 0, Math.PI / 10]}
      >
        {skill.label}
      </Text>
      <Text
        position={[0, maxHeight * skill.value + 0.18, 0]}
        fontSize={0.09}
        color={tokens.accentCyan}
        anchorX="center"
        anchorY="middle"
      >
        {Math.round(skill.value * 100)}%
      </Text>
    </group>
  );
}

export default function About() {
  const { tokens } = useTheme();
  const { active } = useNav();
  const isActive = active === "about";

  const courseText = useMemo(() => COURSES.join("   •   "), []);

  return (
    <group position={[16, 0.5, -6]}>
      {/* Qualifications glass panel */}
      <group position={[-3.4, 0.6, 3]}>
        <RoundedBox args={[3.4, 2.6, 0.08]} radius={0.06} smoothness={4}>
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
          position={[0, 1.0, 0.06]}
          fontSize={0.15}
          color={tokens.accentCyan}
          anchorX="center"
        >
          Qualification
        </Text>
        <Text
          position={[0, 0.65, 0.06]}
          fontSize={0.1}
          color={tokens.textColor}
          anchorX="center"
        >
          Metric: 84%
        </Text>
        <Text
          position={[0, 0.4, 0.06]}
          fontSize={0.1}
          color={tokens.textColor}
          anchorX="center"
        >
          Intermediate (ICS): 82%
        </Text>
        <Text
          position={[0, 0.15, 0.06]}
          fontSize={0.1}
          color={tokens.textColor}
          anchorX="center"
        >
          Currently: Enrolled in Bachelor's Degree
        </Text>
        <Text
          position={[0, -0.25, 0.06]}
          fontSize={0.085}
          color={tokens.accentViolet}
          anchorX="center"
        >
          Courses
        </Text>
        <Text
          position={[0, -0.6, 0.06]}
          fontSize={0.07}
          maxWidth={3}
          textAlign="center"
          color={tokens.textColor}
          anchorX="center"
          fillOpacity={0.85}
        >
          {courseText}
        </Text>
      </group>

      {/* Skills — holographic fill cylinders */}
      <group position={[1.4, 0, 3]}>
        <Text
          position={[0, 1.9, 0]}
          fontSize={0.16}
          color={tokens.accentCyan}
          anchorX="center"
        >
          Skills
        </Text>
        {SKILLS.map((skill, i) => (
          <SkillCylinder
            key={skill.label}
            skill={skill}
            index={i}
            active={isActive}
            tokens={tokens}
          />
        ))}
      </group>
    </group>
  );
}
