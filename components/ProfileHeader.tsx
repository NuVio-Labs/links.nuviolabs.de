"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export function ProfileHeader() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 16, textAlign: "center" }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.88 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        style={{
          width: 72, height: 72, borderRadius: 16, overflow: "hidden",
          backgroundColor: "var(--nv-surface-soft)",
          border: "1px solid var(--nv-border-soft)",
          boxShadow: "0 0 32px rgba(224,184,74,0.08), 0 16px 40px rgba(0,0,0,0.15)",
        }}
      >
        <Image src="/logo-icon.webp" alt="NuVioLabs" width={72} height={72}
          style={{ width: "100%", height: "auto", display: "block" }} priority />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.18 }}
        style={{ display: "flex", flexDirection: "column", gap: 6 }}
      >
        <span style={{
          fontSize: 11, fontWeight: 500, letterSpacing: "0.1em",
          textTransform: "uppercase", color: "var(--nv-accent)",
        }}>
          Axel Schurer
        </span>
        <h1 style={{
          fontSize: "clamp(22px, 5.5vw, 28px)", fontWeight: 700,
          letterSpacing: "-0.02em", lineHeight: 1.2,
          color: "var(--nv-text-primary)", margin: 0,
        }}>
          NuVioLabs
        </h1>
        <p style={{ fontSize: 12, color: "var(--nv-text-muted)", letterSpacing: "0.02em", margin: 0 }}>
          Webdesign · Digitale Lösungen · SaaS Experimente
        </p>
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.25 }}
        style={{
          fontSize: 13, color: "var(--nv-text-secondary)",
          lineHeight: 1.75, maxWidth: 300, margin: 0,
        }}
      >
        Moderne Websites, digitale Produkte und visuelle Systeme für
        Selbstständige, kleine Unternehmen und kreative Marken.
      </motion.p>

      <motion.div
        initial={{ scaleX: 0, opacity: 0 }}
        animate={{ scaleX: 1, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        style={{ width: 32, height: 1, backgroundColor: "var(--nv-accent)", opacity: 0.35, transformOrigin: "center" }}
      />
    </motion.div>
  );
}
