"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { linkGroups, profile } from "@/lib/links";
import { LinkCard } from "@/components/LinkCard";

export default function HomePage() {
  let cardIndex = 0;

  return (
    <main style={{
      minHeight: "100vh",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      padding: "48px 16px 80px",
      backgroundColor: "var(--background)",
    }}>
      <div style={{ width: "100%", maxWidth: 480, display: "flex", flexDirection: "column", gap: 48 }}>

        {/* Status Badge */}
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          style={{ display: "flex", justifyContent: "center" }}
        >
          <div style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            padding: "8px 16px",
            borderRadius: 99,
            backgroundColor: "var(--card)",
            border: "1px solid var(--border-default)",
            boxShadow: "0 10px 30px rgba(0,0,0,0.05)",
          }}>
            <span style={{
              width: 7,
              height: 7,
              borderRadius: "50%",
              backgroundColor: "#4ade80",
              display: "inline-block",
              boxShadow: "0 0 6px rgba(74,222,128,0.6)",
            }} />
            <span style={{
              fontSize: 11,
              fontWeight: 600,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: "var(--text-muted)",
            }}>
              Verfügbar für neue Projekte
            </span>
          </div>
        </motion.div>

        {/* Hero */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.05 }}
          style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 20, textAlign: "center" }}
        >
          {/* Logo */}
          <div style={{
            width: 80,
            height: 80,
            borderRadius: 18,
            overflow: "hidden",
            backgroundColor: "#111111",
            border: "1px solid rgba(224,184,74,0.25)",
            boxShadow: "0 20px 60px rgba(0,0,0,0.08), 0 0 30px rgba(224,184,74,0.12)",
            flexShrink: 0,
          }}>
            <Image
              src={profile.avatar}
              alt={profile.name}
              width={80}
              height={80}
              style={{ width: 80, height: 80, objectFit: "cover", display: "block" }}
              priority
            />
          </div>

          {/* Headline */}
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <h1 style={{
              fontSize: "clamp(32px, 8vw, 42px)",
              fontWeight: 800,
              lineHeight: 1.1,
              letterSpacing: "-0.03em",
              color: "var(--text-primary)",
              margin: 0,
            }}>
              Web & Digital.{" "}
              <span style={{ color: "var(--gold-500)" }}>Direkt mit mir.</span>
            </h1>
            <p style={{
              fontSize: 15,
              color: "var(--text-muted)",
              lineHeight: 1.6,
              maxWidth: 340,
              margin: "0 auto",
            }}>
              {profile.tagline}
            </p>
          </div>

          {/* Stats row */}
          <div style={{
            display: "flex",
            gap: 0,
            borderRadius: 12,
            overflow: "hidden",
            border: "1px solid var(--border-default)",
            width: "100%",
          }}>
            {[
              { value: "95+", label: "Lighthouse" },
              { value: "Next.js", label: "nativ" },
              { value: "SEO", label: "optimiert" },
            ].map((stat, i) => (
              <div key={i} style={{
                flex: 1,
                padding: "12px 8px",
                textAlign: "center",
                backgroundColor: "var(--card)",
                borderRight: i < 2 ? "1px solid var(--border-default)" : "none",
              }}>
                <div style={{ fontSize: 13, fontWeight: 700, color: "var(--text-primary)" }}>{stat.value}</div>
                <div style={{ fontSize: 11, color: "var(--text-muted)", marginTop: 2 }}>{stat.label}</div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Link groups */}
        <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
          {linkGroups.map((group) => (
            <section key={group.title} style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {group.title && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.4, delay: 0.1 }}
                  style={{ paddingLeft: 2 }}
                >
                  <span style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 6,
                    fontSize: 11,
                    fontWeight: 600,
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    color: "var(--text-soft)",
                    padding: "4px 10px",
                    borderRadius: 99,
                    backgroundColor: "var(--card)",
                    border: "1px solid var(--border-subtle)",
                  }}>
                    {group.title}
                  </span>
                </motion.div>
              )}
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {group.links.map((link) => {
                  const idx = cardIndex++;
                  return <LinkCard key={link.url} link={link} index={idx} />;
                })}
              </div>
            </section>
          ))}
        </div>

        {/* Footer */}
        <motion.footer
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.6 }}
          style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}
        >
          <div style={{ width: "100%", height: 1, backgroundColor: "var(--border-default)", marginBottom: 16 }} />
          <a
            href={profile.website}
            target="_blank"
            rel="noopener noreferrer"
            style={{ fontSize: 12, fontWeight: 600, color: "var(--gold-500)", textDecoration: "none", letterSpacing: "0.02em" }}
          >
            nuviolabs.de
          </a>
          <p style={{ fontSize: 11, color: "var(--text-soft)", margin: 0 }}>
            © {new Date().getFullYear()} NuVioLabs · Axel Schurer
          </p>
        </motion.footer>

      </div>
    </main>
  );
}
