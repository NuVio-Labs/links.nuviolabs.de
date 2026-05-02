export type LinkItem = {
  label: string;
  url: string;
  description?: string;
  badge?: string;
  external?: boolean;
};

export type LinkGroup = {
  title?: string;
  links: LinkItem[];
};

export const profile = {
  name: "NuVioLabs",
  tagline: "Dein direkter Ansprechpartner für Web & Digital.",
  avatar: "/logo-icon.webp",
  website: "https://www.nuviolabs.de",
};

export const linkGroups: LinkGroup[] = [
  {
    title: "Über mich",
    links: [
      {
        label: "Website",
        url: "https://www.nuviolabs.de",
        description: "nuviolabs.de",
        external: true,
      },
      {
        label: "Projekt anfragen",
        url: "https://www.nuviolabs.de/#contact",
        description: "Direkt Kontakt aufnehmen",
        external: true,
      },
    ],
  },
  {
    title: "Kontakt",
    links: [
      {
        label: "WhatsApp Business",
        url: "https://wa.me/message/NUVIOLABS",
        description: "Direkt schreiben",
        badge: "Schnellste Antwort",
        external: true,
      },
    ],
  },
  {
    title: "Partner & Tools",
    links: [
      {
        label: "IONOS – Hosting & Domains",
        url: "https://aklam.io/mL9GvN5m",
        description: "Mein empfohlener Hosting-Anbieter",
        badge: "Empfehlung",
        external: true,
      },
    ],
  },
  {
    title: "Folge mir",
    links: [
      {
        label: "Instagram",
        url: "https://www.instagram.com/nuvio_labs/",
        description: "@nuvio_labs",
        external: true,
      },
      {
        label: "Facebook",
        url: "https://www.facebook.com/profile.php?id=61586914871630",
        description: "NuVioLabs",
        external: true,
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/in/axel-schurer-99b22a3b9",
        description: "Axel Schurer – NuVioLabs",
        external: true,
      },
    ],
  },
];
