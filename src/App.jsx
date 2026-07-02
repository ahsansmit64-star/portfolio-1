import { Suspense, useState, useEffect } from "react";
import { Canvas } from "@react-three/fiber";
import { PerformanceMonitor } from "@react-three/drei";
import { ThemeProvider, useTheme } from "./context/ThemeContext.jsx";
import { NavProvider } from "./context/NavContext.jsx";
import Scene from "./three/Scene.jsx";

function BootLoader({ visible }) {
  if (!visible) return null;
  return (
    <div className="boot-loader">
      <div>ENTERING MAN.DEV</div>
      <div className="bar" />
    </div>
  );
}

function CanvasRoot() {
  const { tokens } = useTheme();
  const [dpr, setDpr] = useState(1.5);

  return (
    <Canvas
      shadows
      dpr={dpr}
      gl={{ antialias: true, powerPreference: "high-performance" }}
      camera={{ position: [0, 1.4, 9], fov: 45, near: 0.1, far: 200 }}
      style={{ background: tokens.background }}
    >
      <PerformanceMonitor
        onIncline={() => setDpr(2)}
        onDecline={() => setDpr(1)}
      />
      <Suspense fallback={null}>
        <Scene />
      </Suspense>
    </Canvas>
  );
}

export default function App() {
  const [booting, setBooting] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setBooting(false), 900);
    return () => clearTimeout(t);
  }, []);

  return (
    <ThemeProvider>
      <NavProvider>
        <BootLoader visible={booting} />
        <CanvasRoot />
      </NavProvider>
    </ThemeProvider>
  );
}
