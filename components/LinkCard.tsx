"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, type LucideIcon } from "lucide-react";

export type LinkItem = {
  title: string;
  description: string;
  href: string;
  icon: LucideIcon;
  featured?: boolean;
  affiliate?: boolean;
};

export function LinkCard({ link, index }: { link: LinkItem; index: number }) {
  const Icon = link.icon;
  const isMail = link.href.startsWith("mailto:");

  return (
    <motion.a
      href={link.href}
      target={isMail ? undefined : "_blank"}
      rel={isMail ? undefined : "noopener noreferrer"}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: 0.3 + index * 0.055, ease: "easeOut" }}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.985 }}
      style={{
        display: "flex", alignItems: "center", gap: 14,
        padding: "14px 16px", borderRadius: 12,
        textDecoration: "none", cursor: "pointer", minHeight: 56,
        backgroundColor: link.featured ? "var(--nv-accent-soft)" : "var(--nv-surface)",
        border: link.featured
          ? "1px solid rgba(224,184,74,0.3)"
          : "1px solid var(--nv-border-subtle)",
        boxShadow: link.featured
          ? "0 0 20px rgba(224,184,74,0.06), 0 4px 16px rgba(0,0,0,0.08)"
          : "0 2px 8px rgba(0,0,0,0.06)",
        transition: "background-color 0.2s ease, border-color 0.2s ease",
      }}
    >
      {/* Icon */}
      <div style={{
        width: 36, height: 36, borderRadius: 8, flexShrink: 0,
        display: "flex", alignItems: "center", justifyContent: "center",
        backgroundColor: link.featured ? "rgba(224,184,74,0.15)" : "var(--nv-surface-soft)",
        border: "1px solid var(--nv-border-subtle)",
      }}>
        <Icon size={16} strokeWidth={1.8}
          style={{ color: link.featured ? "var(--nv-accent)" : "var(--nv-text-muted)" }} />
      </div>

      {/* Text */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 2, minWidth: 0 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <span style={{
            fontSize: 14, fontWeight: 600, letterSpacing: "-0.01em", lineHeight: 1.3,
            color: link.featured ? "var(--nv-accent)" : "var(--nv-text-primary)",
          }}>
            {link.title}
          </span>
          {link.affiliate && (
            <span style={{
              fontSize: 9, fontWeight: 600, letterSpacing: "0.06em",
              textTransform: "uppercase", padding: "2px 6px", borderRadius: 4,
              backgroundColor: "var(--nv-surface-soft)",
              color: "var(--nv-text-muted)",
              border: "1px solid var(--nv-border-subtle)",
              flexShrink: 0,
            }}>
              Affiliate
            </span>
          )}
        </div>
        <span style={{
          fontSize: 12, color: "var(--nv-text-muted)", lineHeight: 1.4,
          overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap",
        }}>
          {link.description}
        </span>
      </div>

      {/* Arrow */}
      <ArrowUpRight size={14} strokeWidth={1.8}
        style={{ color: "var(--nv-text-muted)", flexShrink: 0, opacity: 0.6 }} />
    </motion.a>
  );
}
