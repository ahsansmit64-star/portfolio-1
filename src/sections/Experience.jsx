import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Text, Line } from "@react-three/drei";
import * as THREE from "three";
import { useTheme } from "../context/ThemeContext.jsx";
import { useNav } from "../context/NavContext.jsx";

export default function Experience() {
  const { tokens } = useTheme();
  const { active } = useNav();
  const travelRef = useRef();
  const lightRef = useRef();

  const curve = useMemo(() => {
    return new THREE.CatmullRomCurve3([
      new THREE.Vector3(-2.4, -0.6, 1.5),
      new THREE.Vector3(-1, 0.2, 0.5),
      new THREE.Vector3(0.3, -0.3, -0.3),
      new THREE.Vector3(1.8, 0.4, -1.2),
      new THREE.Vector3(3.2, -0.1, -2)
    ]);
  }, []);

  const points = useMemo(() => curve.getPoints(80), [curve]);

  useFrame((state) => {
    const t = (Math.sin(state.clock.elapsedTime * 0.35) + 1) / 2;
    const p = curve.getPointAt(t);
    if (travelRef.current) travelRef.current.position.copy(p);
    if (lightRef.current) lightRef.current.position.copy(p);
  });

  const isActive = active === "experience";

  return (
    <group position={[48, 0.5, -8]}>
      <Text
        position={[0.5, 1.5, 0]}
        fontSize={0.18}
        color={tokens.accentCyan}
        anchorX="center"
      >
        Experience
      </Text>

      <Line
        points={points}
        color={tokens.accentViolet}
        lineWidth={2}
        transparent
        opacity={0.6}
      />

      {isActive && (
        <>
          <mesh ref={travelRef}>
            <sphereGeometry args={[0.06, 16, 16]} />
            <meshStandardMaterial
              color={tokens.accentCyan}
              emissive={tokens.accentCyan}
              emissiveIntensity={2.5}
              toneMapped={false}
            />
          </mesh>
          <pointLight ref={lightRef} color={tokens.accentCyan} intensity={2} distance={3} />
        </>
      )}

      <Text
        position={[-1.4, 0.55, 1.5]}
        fontSize={0.09}
        maxWidth={2.2}
        color={tokens.textColor}
        anchorX="center"
        textAlign="center"
      >
        1.5+ Years of Professional Experience
      </Text>
      <Text
        position={[2.6, 0.75, -2]}
        fontSize={0.09}
        maxWidth={2.4}
        color={tokens.textColor}
        anchorX="center"
        textAlign="center"
      >
        Web Developer & Designer on Fiverr
      </Text>
    </group>
  );
}
