import {
  Globe,
  Mail,
  Github,
  Instagram,
  Server,
  Dumbbell,
  Mic2,
  CalendarDays,
  Facebook,
  Linkedin,
  MessageCircle,
  Code2,
} from "lucide-react";
import type { LinkItem } from "@/components/LinkCard";

export type LinkGroup = {
  label: string;
  links: LinkItem[];
};

export const linkGroups: LinkGroup[] = [
  {
    label: "Kontakt & Anfragen",
    links: [
      {
        title: "Website ansehen",
        description: "Portfolio, Leistungen und Kontakt",
        href: "https://www.nuviolabs.de",
        icon: Globe,
        featured: true,
      },
      {
        title: "Projektanfrage stellen",
        description: "Schreib mir für Websites, Landingpages oder digitale Ideen",
        href: "mailto:contact@nuviolabs.de",
        icon: Mail,
      },
      {
        title: "WhatsApp Business",
        description: "Direkt schreiben — schnellste Antwort",
        href: "https://wa.me/4915901698608",
        icon: MessageCircle,
      },
    ],
  },
  {
    label: "Projekte",
    links: [
      {
        title: "NuVio Core",
        description: "Multi-Tenant SaaS-System in Entwicklung",
        href: "https://github.com/NuVio-Labs/Core",
        icon: Github,
      },
      {
        title: "Physio Athlete by Lea",
        description: "Abgeschlossenes Kundenprojekt — Website für Physio & Sport",
        href: "https://nuvio-labs.github.io/Physio-Athlete_by_Lea/",
        icon: Dumbbell,
      },
    ],
  },
  {
    label: "Empfehlungen",
    links: [
      {
        title: "VS Code",
        description: "Mein Code-Editor — kostenlos und extrem leistungsstark",
        href: "https://code.visualstudio.com",
        icon: Code2,
      },
      {
        title: "Social Media planen",
        description: "Beiträge planen und analysieren wie ein Profi",
        href: "https://ff.mtr.cool/JFKFSP",
        icon: CalendarDays,
        affiliate: true,
      },
      {
        title: "ElevenLabs – KI Stimmen",
        description: "KI Stimmen für Reels, Voiceover und Content",
        href: "https://try.elevenlabs.io/nn7xv6zwf63y",
        icon: Mic2,
        affiliate: true,
      },
      {
        title: "IONOS – Hosting & Domains",
        description: "Mein empfohlener Hosting-Anbieter für kleine Websites",
        href: "https://aklam.io/mL9GvN5m",
        icon: Server,
        affiliate: true,
      },
    ],
  },
  {
    label: "Folge mir",
    links: [
      {
        title: "Instagram",
        description: "Reels, Webdesign-Content und Einblicke",
        href: "https://www.instagram.com/nuvio_labs/",
        icon: Instagram,
      },
      {
        title: "Facebook",
        description: "NuVioLabs auf Facebook",
        href: "https://www.facebook.com/profile.php?id=61586914871630",
        icon: Facebook,
      },
      {
        title: "LinkedIn",
        description: "Axel Schurer – NuVioLabs",
        href: "https://www.linkedin.com/in/axel-schurer-99b22a3b9",
        icon: Linkedin,
      },
    ],
  },
];
