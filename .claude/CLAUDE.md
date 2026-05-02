# CLAUDE.md — links.nuviolabs.de

## Projekt

NuVioLabs Linktree Clone. Läuft unter `links.nuviolabs.de`.
Einzelner Betreiber: **Axel Schurer** — kein Agentur-Team, keine Wir-Form.

---

## Tech Stack

- Next.js 16 (App Router, Static Export)
- TypeScript
- Tailwind CSS v4
- Framer Motion
- lucide-react
- next-themes (Light/Dark Switch)

---

## Design Philosophie

**Minimal. Strukturiert. Hochwertig.**

- Dunkle edle Flächen als Default (Dark Mode)
- Warme helle Typografie
- Gold (`--nv-accent`) sparsam — nur Fokus, nicht Dekoration
- Viel Freiraum, klare Hierarchie
- Weiche Schatten, dezente Glows
- Ruhige Animationen: Fade, Slide — kein Bounce

**Vermeiden:** grelle Farben, visuelles Chaos, übertriebene Effekte, Standard-Bootstrap-Look.

---

## Farbsystem (`--nv-*` Tokens)

Alle Farben als CSS Custom Properties. Light/Dark über `.dark` Klasse (next-themes).

```css
/* Light */
:root {
  --nv-bg:             #F7F4EC;
  --nv-surface:        #FFFFFF;
  --nv-surface-soft:   #F0EAE0;
  --nv-text-primary:   #111111;
  --nv-text-secondary: #3D3932;
  --nv-text-muted:     #746D60;
  --nv-border-soft:    rgba(17, 17, 17, 0.12);
  --nv-border-subtle:  rgba(17, 17, 17, 0.06);
  --nv-accent:         #C89A2E;
  --nv-gold-500:       #E0B84A;
}

/* Dark */
.dark {
  --nv-bg:             #050505;
  --nv-surface:        #111111;
  --nv-surface-soft:   #1A1A1A;
  --nv-text-primary:   #F5F3EE;
  --nv-text-secondary: #B9B2A3;
  --nv-text-muted:     #7E786C;
  --nv-border-soft:    rgba(245, 231, 184, 0.16);
  --nv-border-subtle:  rgba(255, 255, 255, 0.04);
  --nv-accent:         #E0B84A;
  --nv-gold-500:       #E0B84A;
}
```

---

## Komponenten

```
app/
  layout.tsx          — ThemeProvider wrapper, Inter font, Metadata
  page.tsx            — LinksPage (Hauptseite)
  globals.css         — CSS Tokens (Light + Dark)

components/
  theme-provider.tsx  — next-themes wrapper
  ThemeToggle.tsx     — Sun/Moon Button (fixed top-right)
  BackgroundGlow.tsx  — Radial Glows + Noise (nur Dark Mode)
  ProfileHeader.tsx   — Logo, Name, Subtitle, Bio, Divider
  LinkCard.tsx        — Icon + Titel + Description + Pfeil

lib/
  links.ts            — Zentrales Links-Array (LinkItem[])

public/
  logo-icon.webp      — NuVioLabs Logo (88×88)
  logo-full.webp      — Logo mit Schriftzug
  banner.webp         — Banner-Bild
```

---

## Links-Daten

Alle Links in `lib/links.ts` als `LinkItem[]`. Struktur:

```ts
type LinkItem = {
  title: string;
  description: string;
  href: string;
  icon: LucideIcon;
  featured?: boolean;  // gold-tinted Card
};
```

Aktuelle Links:
- **Website** — https://www.nuviolabs.de (featured)
- **Projektanfrage** — mailto:contact@nuviolabs.de
- **WhatsApp Business** — https://wa.me/4915901698608
- **NuVio Core** — https://github.com/NuVio-Labs/Core
- **Physio Athlete by Lea** — https://nuvio-labs.github.io/Physio-Athlete_by_Lea/
- **Instagram** — https://www.instagram.com/nuvio_labs/
- **Facebook** — https://www.facebook.com/profile.php?id=61586914871630
- **LinkedIn** — https://www.linkedin.com/in/axel-schurer-99b22a3b9
- **IONOS Affiliate** — https://aklam.io/mL9GvN5m

---

## Theme Switch

Identisch zum `nuvio-portfolio`:
- `next-themes` mit `attribute="class"`, `defaultTheme="light"`, `storageKey="nuvio-theme"`
- `ThemeToggle` Button fixed top-right, Sun/Moon Icons mit CSS-Transition
- `suppressHydrationWarning` auf `<html>`

---

## UX Regeln

- Externe Links: `target="_blank" rel="noopener noreferrer"`
- `mailto:` Links ohne `target="_blank"`
- Cards mindestens 56px hoch
- Kein "Wir" — immer "ich/mir/mein" (Einzelperson)

---

## Qualitätscheck

```bash
npm run build
npm run lint
```
