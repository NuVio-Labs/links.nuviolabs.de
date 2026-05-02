"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export function BackgroundGlow() {
  const { theme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const isDark = !mounted || theme === "dark";

  if (!isDark) return null;

  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 0, pointerEvents: "none", overflow: "hidden" }}>
      <div style={{
        position: "absolute", top: "-10%", left: "50%",
        transform: "translateX(-50%)", width: "70vw", height: "50vh",
        borderRadius: "50%",
        background: "radial-gradient(ellipse, rgba(224,184,74,0.07) 0%, transparent 70%)",
        filter: "blur(40px)",
      }} />
      <div style={{
        position: "absolute", bottom: "10%", left: "-10%",
        width: "40vw", height: "40vh", borderRadius: "50%",
        background: "radial-gradient(ellipse, rgba(224,184,74,0.04) 0%, transparent 70%)",
        filter: "blur(60px)",
      }} />
      <div style={{
        position: "absolute", inset: 0, opacity: 0.025,
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        backgroundSize: "128px 128px",
      }} />
    </div>
  );
}
