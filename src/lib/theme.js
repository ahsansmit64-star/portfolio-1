// Physical lighting + material tokens for the two scene states.
// Everything here maps to actual Three.js light intensities and
// material props, not CSS — the "theme switch" is a relighting of the scene.

export const themes = {
  dark: {
    name: "dark",
    background: "#0f172a",
    backgroundFar: "#1e293b",
    fog: "#0b1220",
    ambientIntensity: 0.35,
    keyLightIntensity: 1.1,
    keyLightColor: "#8b9cff",
    rimLightColor: "#8b5cf6",
    accentCyan: "#06b6d4",
    accentViolet: "#8b5cf6",
    textColor: "#e2e8f0",
    glassColor: "#1e293b",
    glassOpacity: 0.55,
    metalness: 0.15,
    roughness: 0.12,
    transmission: 0.92,
    emissiveIntensity: 1.6,
    particleColor: "#06b6d4",
    starfield: true
  },
  light: {
    name: "light",
    background: "#f8fafc",
    backgroundFar: "#e2e8f0",
    fog: "#eef2f7",
    ambientIntensity: 0.9,
    keyLightIntensity: 1.4,
    keyLightColor: "#ffffff",
    rimLightColor: "#1e3a8a",
    accentCyan: "#0d9488",
    accentViolet: "#1e3a8a",
    textColor: "#1e293b",
    glassColor: "#ffffff",
    glassOpacity: 0.35,
    metalness: 0.05,
    roughness: 0.35,
    transmission: 0.85,
    emissiveIntensity: 0.6,
    particleColor: "#1e3a8a",
    starfield: false
  }
};

export const SECTIONS = [
  { id: "intro", label: "Introduction", position: [0, 0, 0] },
  { id: "about", label: "About", position: [16, 0.5, -6] },
  { id: "projects", label: "Projects", position: [32, -0.5, -2] },
  { id: "experience", label: "Experience", position: [48, 0.5, -8] },
  { id: "contact", label: "Contact & Location", position: [64, 0, 0] },
  { id: "team", label: "About Team", position: [80, -0.5, -4] }
];

export const CAMERA_OFFSETS = {
  intro: { pos: [0, 1.4, 9], look: [0, 0.6, 0] },
  about: { pos: [16, 2.2, 5.5], look: [16, 0.8, -6] },
  projects: { pos: [32, 1.6, 8], look: [32, 0, -2] },
  experience: { pos: [48, 2.5, 6], look: [48, 0.5, -8] },
  contact: { pos: [64, 1.4, 7], look: [64, 0.3, 0] },
  team: { pos: [80, 1.2, 6.5], look: [80, -0.2, -4] }
};
