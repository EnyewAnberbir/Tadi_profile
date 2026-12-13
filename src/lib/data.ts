import type { StaticImageData } from "next/image";
import work01 from "../assets/work-01.jpg";
import work02 from "../assets/work-02.jpg";
import work03 from "../assets/work-03.jpg";
import work04 from "../assets/work-04.jpg";
import work05 from "../assets/work-05.jpg";
import work06 from "../assets/work-06.jpg";
import work07 from "../assets/work-07.jpg";
import work08 from "../assets/work-08.jpg";
import work09 from "../assets/work-09.jpg";
import work10 from "../assets/work-10.jpg";
import work11 from "../assets/work-11.jpg";
import logoBtLegacy from "../assets/logo-bt-legacy.jpg";
import logoFiyameta from "../assets/logo-fiyameta.jpg";
import logoFiyametaMark from "../assets/logo-fiyameta-mark.jpg";

export const profile = {
  name: "Tadiwos",
  short: "Tadi",
  role: "Graphic Designer & Photographer",
  years: 3,
  tagline: "Visual storytelling through graphic design, photography, photo editing and digital content.",
  background: "Pharmacy Level 4 Diploma",
};

export type ContactKind = "phone" | "telegram" | "whatsapp" | "instagram" | "tiktok";
export type ContactLink = { kind: ContactKind; label: string; handle: string; href: string; action: string };

export const contacts: ContactLink[] = [
  { kind: "phone", label: "Call or text", handle: "0954021143", href: "tel:+251954021143", action: "Call" },
  { kind: "telegram", label: "Telegram", handle: "@tadi_graphics", href: "https://t.me/tadi_graphics", action: "Message" },
  { kind: "whatsapp", label: "WhatsApp", handle: "@tadi_graphics21", href: "https://wa.me/251954021143", action: "Chat" },
  { kind: "instagram", label: "Instagram", handle: "@tadi_graphics", href: "https://www.instagram.com/tadi_graphics/", action: "Follow" },
  { kind: "tiktok", label: "TikTok", handle: "@tadi_graphics", href: "https://www.tiktok.com/@tadi_graphics", action: "Watch" },
];

export const nav = [
  { id: "about", label: "About" },
  { id: "services", label: "Services" },
  { id: "work", label: "Work" },
  { id: "brands", label: "Logos" },
  { id: "contact", label: "Contact" },
];

export const skills = [
  { name: "Graphic Design", detail: "Poster & Social Media Design" },
  { name: "Photography", detail: "Portrait & Event Photography" },
  { name: "Photo Editing", detail: "Retouching & Color Correction" },
  { name: "Visual Content", detail: "Brand & Promotional Materials" },
];

export type Service = { title: string; icon: "pen" | "camera" | "wand"; items: string[] };

export const services: Service[] = [
  {
    title: "Graphic Design",
    icon: "pen",
    items: [
      "Social media posters and promotional graphics",
      "Event flyers and campaign materials",
      "Business advertisements and digital banners",
      "Typography, layout and visual identity concepts",
    ],
  },
  {
    title: "Photography",
    icon: "camera",
    items: [
      "Portrait photography",
      "Event and celebration photography",
      "Product and promotional photography",
      "Creative social media photography",
    ],
  },
  {
    title: "Photo & Video Editing",
    icon: "wand",
    items: [
      "Professional photo retouching and color correction",
      "Background cleanup and image compositing",
      "Social-media-ready visual content",
      "Basic video editing and promotional content",
    ],
  },
];

export const approach = [
  { title: "Understand", text: "First I understand the client's message and the audience it has to reach." },
  { title: "Create", text: "Then I build a visual style that is clear, attractive and on-message." },
  { title: "Fit", text: "Every piece is shaped for the platform it is meant for, ready to post or print." },
];

export type Work = {
  n: string;
  title: string;
  kind: string;
  image: StaticImageData;
  accent: string;
  /** Shown in the lightbox. */
  blurb?: string;
  /** A landscape piece: the card keeps the image's own proportions instead of the 3:4 frame. */
  wide?: boolean;
  /** For a phone screenshot: the visible height of the design and where it sits. */
  crop?: { height: number; position: string };
};

const list: Omit<Work, "n">[] = [
  {
    title: "Anch Abeba Hoy",
    kind: "Film Poster",
    image: work07,
    accent: "#f2ee0a",
    blurb:
      "Release poster for Samuel's \"Anch Abeba Hoy\" — Amharic display lettering, a cinematic portrait composite and full credits. Camera and graphics by Tadiwos.",
  },
  {
    title: "Fiyameta Fashion School",
    kind: "Brand Identity",
    image: work08,
    accent: "#f7931e",
    blurb:
      "A full identity for a fashion design school: an F woven with a traditional tilet pattern, an orange-and-black palette, and the mark applied to caps, signage and business cards.",
  },
  {
    title: "Anch Abeba Hoy · Invitation",
    kind: "Launch Invitation",
    image: work09,
    accent: "#f2ee0a",
    wide: true,
    blurb: "The matching invitation card for the song's launch event, carrying the poster's look onto a wide print format.",
  },
  {
    title: "BT Legacy Collection",
    kind: "Logo Design",
    image: work10,
    accent: "#0b4d26",
    blurb: "\"Where Luxury Meets Legacy\" — a flame and crowned monogram in deep green and charcoal for a luxury brand.",
  },
  { title: "Emare ICT Hub", kind: "Course Promotion", image: work01, accent: "#1fa64a" },
  { title: "Youth Impact Poetry Night", kind: "Event Poster", image: work02, accent: "#f5b800" },
  {
    title: "Emare ICT Hub · Campaign",
    kind: "Social Media Series",
    image: work11,
    accent: "#f39c12",
    wide: true,
    blurb: "A set of course-promotion posts in three formats and two colorways, built to run as one campaign across platforms.",
  },
  { title: "Smari Picture New Year", kind: "Holiday Greeting", image: work03, accent: "#e8d43a" },
  { title: "St. Michael EOTC Las Vegas", kind: "Church Event Flyer", image: work04, accent: "#f2c230", crop: { height: 384, position: "50% 50%" } },
  { title: "Gulit Gebeya · FEG Spray", kind: "Product Advert", image: work05, accent: "#7a2e2a" },
  { title: "What Do You Want to Learn?", kind: "Training Campaign", image: work06, accent: "#f6c400" },
];

export const works: Work[] = list.map((w, i) => ({ ...w, n: String(i + 1).padStart(2, "0") }));

export type Brand = {
  name: string;
  sector: string;
  tagline: string;
  logo: StaticImageData;
  /** The symbol on its own, revealed on hover. */
  mark?: StaticImageData;
  palette: { hex: string; name: string }[];
  idea: string;
};

export const brands: Brand[] = [
  {
    name: "Fiyameta",
    sector: "Fashion Design School",
    tagline: "Tradition, tailored.",
    logo: logoFiyameta,
    mark: logoFiyametaMark,
    palette: [
      { hex: "#F7931E", name: "Fiyameta Orange" },
      { hex: "#000000", name: "Black" },
    ],
    idea: "F + tilet pattern",
  },
  {
    name: "BT Legacy Collection",
    sector: "Luxury Brand",
    tagline: "Where luxury meets legacy.",
    logo: logoBtLegacy,
    palette: [
      { hex: "#0B4D26", name: "Legacy Green" },
      { hex: "#231F20", name: "Charcoal" },
    ],
    idea: "Flame + crowned monogram",
  },
];

/** Names that scroll past in the band under the logos. */
export const clients = [
  "Fiyameta",
  "BT Legacy Collection",
  "Emare ICT Hub",
  "Bier Creative",
  "Kasma Pictures",
  "Gulit Gebeya",
  "St. Michael EOTC",
  "Smari Picture",
];
