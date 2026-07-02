import { useRef, useState } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Text, RoundedBox } from "@react-three/drei";
import { useTheme } from "../context/ThemeContext.jsx";

const PROJECTS = [
  { title: "Business Websites", desc: "Conversion-focused sites for local & national brands" },
  { title: "Work Portals", desc: "Internal dashboards & staff management systems" },
  { title: "Student Systems", desc: "Enrollment, grading & campus portal platforms" },
  { title: "Creative Portfolios", desc: "Motion-driven showcases for designers & artists" }
];

function ShowcaseBox({ project, angle, radius, tokens }) {
  return (
    <group
      position={[Math.sin(angle) * radius, 0, Math.cos(angle) * radius]}
      rotation={[0, angle, 0]}
    >
      <RoundedBox args={[1.7, 1.05, 0.12]} radius={0.05} smoothness={4}>
        <meshPhysicalMaterial
          color={tokens.glassColor}
          transmission={tokens.transmission}
          roughness={tokens.roughness}
          metalness={tokens.metalness}
          transparent
          opacity={0.88}
        />
      </RoundedBox>
      <Text
        position={[0, 0.22, 0.08]}
        fontSize={0.11}
        maxWidth={1.4}
        textAlign="center"
        color={tokens.accentCyan}
        anchorX="center"
      >
        {project.title}
      </Text>
      <Text
        position={[0, -0.15, 0.08]}
        fontSize={0.06}
        maxWidth={1.4}
        textAlign="center"
        color={tokens.textColor}
        anchorX="center"
        fillOpacity={0.75}
      >
        {project.desc}
      </Text>
    </group>
  );
}

export default function Projects() {
  const { tokens } = useTheme();
  const { gl } = useThree();
  const groupRef = useRef();
  const dragging = useRef(false);
  const lastX = useRef(0);
  const velocity = useRef(0);
  const [, setTick] = useState(0);

  useFrame(() => {
    if (!groupRef.current) return;
    if (!dragging.current) {
      groupRef.current.rotation.y += velocity.current;
      velocity.current *= 0.94;
      // gentle ambient rotation when idle
      if (Math.abs(velocity.current) < 0.0006) {
        groupRef.current.rotation.y += 0.0015;
      }
    }
  });

  const onPointerDown = (e) => {
    dragging.current = true;
    lastX.current = e.clientX;
    gl.domElement.setPointerCapture?.(e.pointerId);
  };
  const onPointerMove = (e) => {
    if (!dragging.current || !groupRef.current) return;
    const dx = e.clientX - lastX.current;
    lastX.current = e.clientX;
    const delta = dx * 0.005;
    groupRef.current.rotation.y += delta;
    velocity.current = delta;
  };
  const onPointerUp = () => {
    dragging.current = false;
  };

  return (
    <group position={[32, -0.5, -2]}>
      <Text
        position={[0, 1.6, 2]}
        fontSize={0.18}
        color={tokens.accentCyan}
        anchorX="center"
      >
        Projects
      </Text>
      <group
        ref={groupRef}
        position={[0, 0.4, 0]}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerOut={onPointerUp}
      >
        {PROJECTS.map((p, i) => (
          <ShowcaseBox
            key={p.title}
            project={p}
            angle={(i / PROJECTS.length) * Math.PI * 2}
            radius={2.2}
            tokens={tokens}
          />
        ))}
      </group>
    </group>
  );
}
