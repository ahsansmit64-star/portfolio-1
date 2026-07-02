import { useEffect, useRef } from "react";
import { useThree } from "@react-three/fiber";
import gsap from "gsap";
import { useNav } from "../context/NavContext.jsx";
import { CAMERA_OFFSETS } from "../lib/theme";

/**
 * Physically flies the camera through world space to the target section's
 * coordinates using GSAP, tweening a proxy object and applying it to the
 * real camera + a lookAt target each tick.
 */
export default function CameraRig() {
  const { camera } = useThree();
  const { active, setFlying } = useNav();
  const look = useRef({ x: 0, y: 0.6, z: 0 });
  const tweenGroup = useRef(null);

  useEffect(() => {
    const target = CAMERA_OFFSETS[active];
    if (!target) return;

    setFlying(true);

    if (tweenGroup.current) tweenGroup.current.kill();

    const tl = gsap.timeline({
      defaults: { duration: 1.6, ease: "power3.inOut" },
      onUpdate: () => {
        camera.lookAt(look.current.x, look.current.y, look.current.z);
      },
      onComplete: () => setFlying(false)
    });

    tl.to(
      camera.position,
      { x: target.pos[0], y: target.pos[1], z: target.pos[2] },
      0
    );
    tl.to(
      look.current,
      { x: target.look[0], y: target.look[1], z: target.look[2] },
      0
    );

    tweenGroup.current = tl;

    return () => tl.kill();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active]);

  return null;
}
