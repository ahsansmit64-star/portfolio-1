import { useRef } from "react";
import { useTheme } from "../context/ThemeContext.jsx";
import CameraRig from "./CameraRig.jsx";
import ParticleField from "./ParticleField.jsx";
import Cursor3D from "./Cursor3D.jsx";
import Logo3D from "./Logo3D.jsx";
import SpatialMenu from "./SpatialMenu.jsx";
import LightSwitch from "./LightSwitch.jsx";
import Introduction from "../sections/Introduction.jsx";
import About from "../sections/About.jsx";
import Projects from "../sections/Projects.jsx";
import Experience from "../sections/Experience.jsx";
import Contact from "../sections/Contact.jsx";
import TeamFooter from "../sections/TeamFooter.jsx";

export default function Scene() {
  const { tokens } = useTheme();
  const groundRef = useRef();

  return (
    <>
      <color attach="background" args={[tokens.background]} />
      <fog attach="fog" args={[tokens.fog, 12, 60]} />

      {/* --- Lighting rig: relit entirely by theme tokens --- */}
      <ambientLight intensity={tokens.ambientIntensity} />
      <directionalLight
        position={[6, 10, 6]}
        intensity={tokens.keyLightIntensity}
        color={tokens.keyLightColor}
        castShadow
        shadow-mapSize={[1024, 1024]}
      />
      <pointLight
        position={[-8, 4, -4]}
        intensity={0.8}
        color={tokens.rimLightColor}
      />

      <CameraRig />
      <ParticleField />
      <Cursor3D />

      <Logo3D />
      <SpatialMenu />
      <LightSwitch position={[3.2, 1.6, 1.5]} />

      <Introduction />
      <About />
      <Projects />
      <Experience />
      <Contact />
      <TeamFooter />
    </>
  );
}
