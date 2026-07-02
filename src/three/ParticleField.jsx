import { useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { useTheme } from "../context/ThemeContext.jsx";

const COUNT = 1400;
const SPREAD_X = 100;
const SPREAD_Y = 14;
const SPREAD_Z = 30;

export default function ParticleField() {
  const { tokens } = useTheme();
  const pointsRef = useRef();
  const { camera } = useThree();

  const raycaster = useMemo(() => new THREE.Raycaster(), []);
  const plane = useMemo(
    () => new THREE.Plane(new THREE.Vector3(0, 0, 1), 0),
    []
  );
  const pointerWorld = useRef(new THREE.Vector3());

  const { positions, basePositions, velocities } = useMemo(() => {
    const positions = new Float32Array(COUNT * 3);
    const basePositions = new Float32Array(COUNT * 3);
    const velocities = new Float32Array(COUNT * 3);

    for (let i = 0; i < COUNT; i++) {
      const x = (Math.random() - 0.2) * SPREAD_X;
      const y = (Math.random() - 0.5) * SPREAD_Y;
      const z = (Math.random() - 0.5) * SPREAD_Z - 4;
      positions.set([x, y, z], i * 3);
      basePositions.set([x, y, z], i * 3);
      velocities.set([0, 0, 0], i * 3);
    }

    return { positions, basePositions, velocities };
  }, []);

  useFrame((state) => {
    const geo = pointsRef.current?.geometry;
    if (!geo) return;

    // Project pointer onto a world-space plane in front of the camera
    // so the ripple reacts to real 3D space, not just screen UV.
    plane.constant = -camera.position.z + 2;
    raycaster.setFromCamera(state.pointer, camera);
    raycaster.ray.intersectPlane(plane, pointerWorld.current);

    const arr = geo.attributes.position.array;
    const t = state.clock.elapsedTime;

    for (let i = 0; i < COUNT; i++) {
      const ix = i * 3;
      const bx = basePositions[ix];
      const by = basePositions[ix + 1];
      const bz = basePositions[ix + 2];

      // gentle ambient drift
      const driftY = Math.sin(t * 0.4 + i) * 0.15;

      const dx = bx - pointerWorld.current.x;
      const dy = by - pointerWorld.current.y;
      const dz = bz - pointerWorld.current.z;
      const distSq = dx * dx + dy * dy + dz * dz;
      const radius = 6;

      let pushX = 0,
        pushY = 0,
        pushZ = 0;
      if (distSq < radius * radius) {
        const dist = Math.sqrt(distSq) || 0.001;
        const force = (1 - dist / radius) * 1.6;
        pushX = (dx / dist) * force;
        pushY = (dy / dist) * force;
        pushZ = (dz / dist) * force;
      }

      arr[ix] = bx + pushX;
      arr[ix + 1] = by + driftY + pushY;
      arr[ix + 2] = bz + pushZ;
    }

    geo.attributes.position.needsUpdate = true;
  });

  return (
    <points ref={pointsRef} frustumCulled={false}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={COUNT}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.045}
        color={tokens.particleColor}
        transparent
        opacity={0.75}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}
