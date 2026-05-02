"use client";

import { motion } from "framer-motion";
import { BackgroundGlow } from "@/components/BackgroundGlow";
import { ProfileHeader } from "@/components/ProfileHeader";
import { LinkCard } from "@/components/LinkCard";
import { ThemeToggle } from "@/components/ThemeToggle";
import { linkGroups } from "@/lib/links";

export default function LinksPage() {
  return (
    <div style={{ position: "relative", minHeight: "100vh" }}>
      <BackgroundGlow />

      {/* Theme toggle — top right */}
      <div style={{ position: "fixed", top: 16, right: 16, zIndex: 50 }}>
        <ThemeToggle />
      </div>

      <main style={{
        position: "relative", zIndex: 1,
        display: "flex", flexDirection: "column", alignItems: "center",
        padding: "64px 20px 96px",
      }}>
        <div style={{ width: "100%", maxWidth: 440, display: "flex", flexDirection: "column", gap: 32 }}>

          {/* Status badge */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            style={{ display: "flex", justifyContent: "center" }}
          >
            <div style={{
              display: "inline-flex", alignItems: "center", gap: 8,
              padding: "6px 14px", borderRadius: 99,
              backgroundColor: "var(--nv-surface)",
              border: "1px solid var(--nv-border-subtle)",
            }}>
              <span style={{
                width: 6, height: 6, borderRadius: "50%",
                backgroundColor: "#4ade80",
                boxShadow: "0 0 8px rgba(74,222,128,0.65)",
                display: "inline-block",
              }} />
              <span style={{
                fontSize: 11, fontWeight: 500, letterSpacing: "0.1em",
                textTransform: "uppercase", color: "var(--nv-text-muted)",
              }}>
                Verfügbar für neue Projekte
              </span>
            </div>
          </motion.div>

          {/* Profile */}
          <ProfileHeader />

          {/* Links */}
          <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
            {linkGroups.map((group) => (
              <div key={group.label} style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                <span style={{
                  fontSize: 10,
                  fontWeight: 600,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  color: "var(--nv-text-muted)",
                  paddingLeft: 4,
                }}>
                  {group.label}
                </span>
                <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                  {group.links.map((link, i) => (
                    <LinkCard key={link.href} link={link} index={i} />
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Footer */}
          <motion.footer
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.8 }}
            style={{
              display: "flex", flexDirection: "column", alignItems: "center",
              gap: 6, paddingTop: 16,
              borderTop: "1px solid var(--nv-border-subtle)",
            }}
          >
            <a href="https://www.nuviolabs.de" target="_blank" rel="noopener noreferrer"
              style={{ fontSize: 12, fontWeight: 500, color: "var(--nv-accent)", textDecoration: "none" }}>
              nuviolabs.de
            </a>
            <p style={{ fontSize: 11, color: "var(--nv-text-muted)", margin: 0 }}>
              © {new Date().getFullYear()} NuVioLabs · Axel Schurer
            </p>
            <p style={{
              fontSize: 10, color: "var(--nv-text-muted)", margin: "6px 0 0",
              textAlign: "center", lineHeight: 1.6, opacity: 0.7, maxWidth: 320,
            }}>
              * Mit „Affiliate" markierte Links sind Empfehlungslinks. Wenn du darüber kaufst,
              erhalte ich ggf. eine Provision — für dich entstehen keine Mehrkosten.
            </p>
          </motion.footer>

        </div>
      </main>
    </div>
  );
}
