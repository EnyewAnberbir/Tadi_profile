import type { StaticImageData } from "next/image";
import work01 from "../assets/work-01.jpg";
import work02 from "../assets/work-02.jpg";
import work03 from "../assets/work-03.jpg";
import work04 from "../assets/work-04.jpg";
import work05 from "../assets/work-05.jpg";
import work06 from "../assets/work-06.jpg";

export const profile = {
  name: "Tadiwos",
  short: "Tadi",
  role: "Graphic Designer & Photographer",
  years: 3,
  tagline: "Visual storytelling through graphic design, photography, photo editing and digital content.",
  background: "Pharmacy Level 4 Diploma",
  telegram: "Tadi16i",
  whatsapp: "tadi415",
};

export const nav = [
  { id: "about", label: "About" },
  { id: "services", label: "Services" },
  { id: "work", label: "Work" },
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
  /** For a phone screenshot: the visible height of the design and where it sits. */
  crop?: { height: number; position: string };
};

export const works: Work[] = [
  { n: "01", title: "Emare ICT Hub", kind: "Course Promotion", image: work01, accent: "#1fa64a" },
  { n: "02", title: "Youth Impact Poetry Night", kind: "Event Poster", image: work02, accent: "#f5b800" },
  { n: "03", title: "Smari Picture New Year", kind: "Holiday Greeting", image: work03, accent: "#e8d43a" },
  { n: "04", title: "St. Michael EOTC Las Vegas", kind: "Church Event Flyer", image: work04, accent: "#f2c230", crop: { height: 384, position: "50% 50%" } },
  { n: "05", title: "Gulit Gebeya · FEG Spray", kind: "Product Advert", image: work05, accent: "#7a2e2a" },
  { n: "06", title: "What Do You Want to Learn?", kind: "Training Campaign", image: work06, accent: "#f6c400" },
];
