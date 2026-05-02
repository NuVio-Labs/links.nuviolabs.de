"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { LinkItem } from "@/lib/links";

type Props = {
  link: LinkItem;
  index: number;
};

export function LinkCard({ link, index }: Props) {
  return (
    <motion.a
      href={link.url}
      target={link.external ? "_blank" : undefined}
      rel={link.external ? "noopener noreferrer" : undefined}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.06, ease: "easeOut" }}
      whileHover={{ y: -2, boxShadow: "0 8px 40px rgba(0,0,0,0.08), 0 0 0 1px rgba(224,184,74,0.35)" }}
      whileTap={{ scale: 0.99 }}
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        width: "100%",
        borderRadius: 14,
        padding: "16px 20px",
        cursor: "pointer",
        textDecoration: "none",
        backgroundColor: "var(--card)",
        border: "1px solid var(--border-default)",
        boxShadow: "0 10px 30px rgba(0,0,0,0.04)",
        transition: "box-shadow 0.2s ease, transform 0.2s ease",
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{
            fontWeight: 700,
            fontSize: 15,
            color: "var(--text-primary)",
            lineHeight: 1.3,
            letterSpacing: "-0.01em",
          }}>
            {link.label}
          </span>
          {link.badge && (
            <span style={{
              fontSize: 10,
              fontWeight: 600,
              padding: "3px 8px",
              borderRadius: 99,
              backgroundColor: "var(--gold-champagne)",
              color: "var(--gold-700)",
              border: "1px solid rgba(224,184,74,0.3)",
              letterSpacing: "0.04em",
              textTransform: "uppercase",
            }}>
              {link.badge}
            </span>
          )}
        </div>
        {link.description && (
          <span style={{ fontSize: 12, color: "var(--text-muted)", lineHeight: 1.4 }}>
            {link.description}
          </span>
        )}
      </div>

      <ArrowUpRight
        size={18}
        strokeWidth={2}
        style={{ color: "var(--text-soft)", flexShrink: 0, marginLeft: 12 }}
      />
    </motion.a>
  );
}
