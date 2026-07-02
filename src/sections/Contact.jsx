import { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Text, RoundedBox, Html } from "@react-three/drei";
import * as THREE from "three";
import { useTheme } from "../context/ThemeContext.jsx";
import { submitContactForm } from "../lib/supabaseClient.js";

function SubmitButton({ tokens, onSubmit }) {
  const ref = useRef();
  const [pressed, setPressed] = useState(false);

  useFrame(() => {
    if (!ref.current) return;
    const targetZ = pressed ? -0.04 : 0;
    ref.current.position.z = THREE.MathUtils.lerp(
      ref.current.position.z,
      targetZ,
      0.35
    );
  });

  return (
    <group
      position={[0, -1.05, 0]}
      onClick={(e) => {
        e.stopPropagation();
        setPressed(true);
        setTimeout(() => setPressed(false), 160);
        onSubmit();
      }}
    >
      <RoundedBox ref={ref} args={[0.9, 0.28, 0.08]} radius={0.04} smoothness={4}>
        <meshPhysicalMaterial
          color={tokens.accentCyan}
          emissive={tokens.accentCyan}
          emissiveIntensity={0.9}
          roughness={0.2}
          metalness={0.3}
          toneMapped={false}
        />
      </RoundedBox>
      <Text
        position={[0, 0, 0.06]}
        fontSize={0.09}
        color="#0f172a"
        anchorX="center"
        anchorY="middle"
      >
        SUBMIT
      </Text>
    </group>
  );
}

export default function Contact() {
  const { tokens } = useTheme();
  const [form, setForm] = useState({ name: "", contact: "", message: "" });
  const [status, setStatus] = useState("idle");

  const handleSubmit = async () => {
    if (!form.name || !form.contact || !form.message) {
      setStatus("missing");
      return;
    }
    setStatus("sending");
    const res = await submitContactForm(form);
    setStatus(res.ok ? "sent" : "error");
  };

  const statusLabel = {
    idle: "",
    missing: "Please fill every field",
    sending: "Sending…",
    sent: "Message received — thank you",
    error: "Couldn't send — try again"
  }[status];

  return (
    <group position={[64, 0, 0]}>
      <Text
        position={[-1.8, 1.5, 3]}
        fontSize={0.18}
        color={tokens.accentCyan}
        anchorX="center"
      >
        Contact & Location
      </Text>

      <group position={[-1.8, 0.8, 3]}>
        <Text fontSize={0.1} color={tokens.textColor} anchorX="center">
          ahsansmit64@gmail.com
        </Text>
        <Text
          position={[0, -0.25, 0]}
          fontSize={0.1}
          color={tokens.textColor}
          anchorX="center"
        >
          WhatsApp: +92 335 0541023
        </Text>
        <Text
          position={[0, -0.5, 0]}
          fontSize={0.1}
          color={tokens.textColor}
          anchorX="center"
        >
          Quetta, Balochistan, Pakistan
        </Text>
      </group>

      {/* Spatial glass form panel */}
      <group position={[1.6, 0.5, 3]}>
        <RoundedBox args={[3, 2.6, 0.08]} radius={0.06} smoothness={4}>
          <meshPhysicalMaterial
            color={tokens.glassColor}
            transmission={tokens.transmission}
            roughness={tokens.roughness}
            metalness={tokens.metalness}
            transparent
            opacity={0.85}
          />
        </RoundedBox>

        {/*
          Real keyboard input requires a DOM node — pure WebGL text meshes
          can't capture typing. drei's <Html transform> portals a small DOM
          form onto this glass panel's surface so it moves, scales and
          rotates with the mesh, keeping it visually inside the 3D world.
        */}
        <Html
          transform
          position={[0, 0.05, 0.05]}
          style={{
            "--field-accent": tokens.accentCyan,
            "--field-text": tokens.textColor,
            display: "flex",
            flexDirection: "column",
            gap: "14px",
            alignItems: "center"
          }}
          distanceFactor={1.55}
        >
          <input
            className="spatial-field"
            placeholder="Your Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
          <input
            className="spatial-field"
            placeholder="Your Email or Number"
            value={form.contact}
            onChange={(e) => setForm({ ...form, contact: e.target.value })}
          />
          <textarea
            className="spatial-textarea"
            placeholder="Message to the Person"
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
          />
        </Html>

        <SubmitButton tokens={tokens} onSubmit={handleSubmit} />

        {statusLabel && (
          <Text
            position={[0, -1.35, 0.06]}
            fontSize={0.075}
            color={status === "error" ? "#f87171" : tokens.accentCyan}
            anchorX="center"
          >
            {statusLabel}
          </Text>
        )}
      </group>
    </group>
  );
}
