"use client";

import { useTheme } from "next-themes";
import { Sun, Moon } from "lucide-react";
import { useEffect, useState } from "react";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  // Render placeholder until mounted to avoid hydration mismatch
  if (!mounted) {
    return (
      <div style={{
        width: 36, height: 36, borderRadius: "50%",
        border: "1px solid transparent",
      }} />
    );
  }

  const isDark = resolvedTheme === "dark";

  return (
    <button
      aria-label={isDark ? "Light Mode aktivieren" : "Dark Mode aktivieren"}
      onClick={() => setTheme(isDark ? "light" : "dark")}
      style={{
        width: 36, height: 36, borderRadius: "50%",
        border: "1px solid var(--nv-border-soft)",
        backgroundColor: "var(--nv-surface)",
        display: "flex", alignItems: "center", justifyContent: "center",
        cursor: "pointer", flexShrink: 0,
        position: "relative", overflow: "hidden",
        transition: "background-color 0.2s ease, border-color 0.2s ease",
        boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
      }}
    >
      <Sun
        size={15}
        strokeWidth={1.8}
        style={{
          color: "var(--nv-text-muted)",
          position: "absolute",
          transition: "opacity 0.25s ease, transform 0.25s ease",
          opacity: isDark ? 0 : 1,
          transform: isDark ? "rotate(-45deg) scale(0.5)" : "rotate(0deg) scale(1)",
        }}
      />
      <Moon
        size={15}
        strokeWidth={1.8}
        style={{
          color: "var(--nv-text-muted)",
          position: "absolute",
          transition: "opacity 0.25s ease, transform 0.25s ease",
          opacity: isDark ? 1 : 0,
          transform: isDark ? "rotate(0deg) scale(1)" : "rotate(45deg) scale(0.5)",
        }}
      />
    </button>
  );
}
