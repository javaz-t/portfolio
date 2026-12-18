/**
 * All portfolio copy lives here so it can be updated without touching layout code.
 * Wrap a phrase in **double asterisks** to render it emphasised.
 */
import type { IconName } from "@/components/icons";

export const navLinks = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#work", label: "Work" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
] as const;

export const stats = [
  { value: "2.5+", label: "years shipping production apps" },
  { value: "2,000+", label: "employees on the InfraPulse ERP" },
  { value: "10K+", label: "Play Store downloads · 4.5★ rating" },
  { value: "₹10L+", label: "monthly payments via Razorpay" },
] as const;

export const techStrip = [
  "Flutter",
  "Dart",
  "Clean Architecture",
  "BLoC",
  "Provider",
  "GetX",
  "Firebase",
  "Cloud Functions",
  "sqflite",
  "Hive",
  "ML Kit",
  "TensorFlow Lite",
  "Google Maps",
  "Razorpay",
  "GoRouter",
  "Dio",
  "GetIt",
  "React.js",
  "Node.js",
] as const;

export const quickFacts = [
  { label: "Based in", value: "Bengaluru, India" },
  { label: "Relocation", value: "Open to relocate" },
  { label: "Notice period", value: "1 month" },
  { label: "Work mode", value: "Remote · Hybrid · On-site" },
  { label: "Engagement", value: "Full-time · Contract · Freelance" },
  { label: "Languages", value: "English · Malayalam" },
] as const;

export type Service = {
  icon: IconName;
  title: string;
  body: string;
  proof: string;
};

export const services: Service[] = [
  {
    icon: "device",
    title: "Cross-platform Flutter apps",
    body: "Android, iOS and Flutter Web from one codebase, built on Clean Architecture with Provider, BLoC or GetX so features stay testable as the app grows.",
    proof: "InfraPulse · Spacez",
  },
  {
    icon: "sync",
    title: "Offline-first & sync",
    body: "Local persistence with sqflite and Hive, and sync flows that let field teams keep working on construction sites with poor connectivity.",
    proof: "5 offline-synced modules",
  },
  {
    icon: "cpu",
    title: "On-device ML & hardware",
    body: "Face recognition with ML Kit and TensorFlow Lite, camera capture, GPS-verified check-ins, Google Maps tracking, and PDF reports with printing.",
    proof: "Biometric attendance",
  },
  {
    icon: "dashboard",
    title: "Payments, Firebase & admin portals",
    body: "Razorpay checkout, Firebase Auth, Firestore, Cloud Functions and FCM, plus Flutter Web dashboards with role-based access control.",
    proof: "₹10L+ processed monthly",
  },
];

export type Experience = {
  role: string;
  company: string;
  companyUrl?: string;
  period: string;
  location: string;
  current?: boolean;
  project?: string;
  points: string[];
  stack: string[];
};

export const experience: Experience[] = [
  {
    role: "Flutter Developer",
    company: "TAKSH CONSULTING",
    period: "Nov 2025 — Present",
    location: "Bengaluru, India",
    current: true,
    project: "InfraPulse — Enterprise Construction ERP (Android & Flutter Web)",
    points: [
      "**Sole frontend owner** of a large-scale cross-platform construction ERP serving **2,000+ employees** across field workforce, vehicle, inventory and vendor workflows.",
      "Built **biometric face recognition and GPS-verified attendance** — check-in/out, transfer attendance, leave and salary advance — with ML Kit face detection, TensorFlow Lite, camera and geolocator.",
      "Engineered **offline-first persistence and sync across five modules** (attendance, materials, fuel, spares, master data) with sqflite, so site teams keep working on poor networks.",
      "Delivered **Material, Fuel, Spares, Weighbridge and Attendance** modules end to end, plus the **Flutter Web portal** where managers approve workflows and manage master data with role-based access.",
      "Implemented Dio networking, declarative routing with GoRouter, dependency injection with GetIt, Google Maps tracking, image compression and cropping, and automated PDF reports and printing.",
    ],
    stack: ["Flutter", "Clean Architecture", "Provider", "BLoC", "sqflite", "ML Kit", "TFLite", "GoRouter", "GetIt"],
  },
  {
    role: "Software Developer",
    company: "Spacez",
    companyUrl: "https://spacez.co",
    period: "Jul 2024 — Jul 2025",
    location: "Bengaluru, India",
    project: "Spacez (spacez.co) & Savingz Drops (drops.savingz.in)",
    points: [
      "Owned end-to-end mobile and web delivery across Spacez and Savingz Drops, scaling Play Store releases to **10K+ downloads with a 4.5+ star rating**.",
      "Integrated **Razorpay processing ₹10L+ a month**, built in-app food ordering and kitchen tracking, and **cut app load time by 40%** with lazy loading and leaner state management.",
      "Designed and deployed a responsive **Flutter Web admin dashboard** for 40+ villa listings and 1,000+ customer records — real-time availability calendar, conflict resolution, RBAC and revenue analytics.",
      "Architected **Firebase Cloud Functions**, Firestore indexes and security rules for concurrent bookings, and automated daily WhatsApp check-in messages through the **Wati API (Python)**.",
      "Built **Savingz Drops** with React.js, Firebase and REST APIs — ROI calculators, CRM lead follow-ups and KYC uploads — and shipped 15+ production updates to spacez.co (React + Node.js).",
    ],
    stack: ["Flutter", "GetX", "Firebase", "Cloud Functions", "Razorpay", "React.js", "Node.js"],
  },
  {
    role: "Software Developer Intern",
    company: "Spacez",
    companyUrl: "https://spacez.co",
    period: "Apr 2024 — Jul 2024",
    location: "Bengaluru, India",
    project: "Spacez Villa Booking app",
    points: [
      "Developed responsive **Flutter UI screens, custom calendar widgets** and reusable components for the villa booking app using GetX.",
      "Integrated **Firebase Authentication** (email/phone, Google and Apple sign-in) and Cloud Firestore for real-time property browsing and booking flows.",
      "Implemented **FCM push notifications** for booking updates and reminders, with offline-friendly local caching in Hive.",
      "Worked closely with design and backend teams to keep the UI consistent and responsive across Android and iOS.",
    ],
    stack: ["Flutter", "GetX", "Firebase Auth", "Firestore", "FCM", "Hive"],
  },
];

export type ProjectId = "infrapulse" | "spacez" | "savingz";

export type Project = {
  id: ProjectId;
  name: string;
  badge: string;
  live: boolean;
  category: string;
  description: string;
  highlights: string[];
  stack: string[];
  links: { label: string; href: string }[];
  note?: string;
};

export const projects: Project[] = [
  {
    id: "infrapulse",
    name: "InfraPulse",
    badge: "Enterprise · 2,000+ employees",
    live: true,
    category: "Construction ERP · Android & Flutter Web",
    description:
      "A cross-platform ERP for construction companies. Field teams mark attendance with on-device face recognition and GPS, log fuel, materials, spares and weighbridge data — even offline — while managers approve everything from a role-based web portal.",
    highlights: [
      "On-device face recognition (ML Kit + TFLite)",
      "GPS-verified check-in and check-out",
      "Offline sync across 5 modules with sqflite",
      "Hierarchical approvals on Flutter Web",
    ],
    stack: ["Flutter", "Dart", "Clean Architecture", "Provider", "BLoC", "sqflite", "Dio", "GoRouter", "GetIt", "Google Maps"],
    links: [],
    note: "Private enterprise app — not publicly listed",
  },
  {
    id: "spacez",
    name: "Spacez Villa Booking",
    badge: "Live on Play Store · 10K+ downloads",
    live: true,
    category: "Booking app · Android & iOS",
    description:
      "A complete villa booking ecosystem: an offline-first Flutter app with a custom multi-date calendar and dynamic pricing, Razorpay checkout handling ₹10L+ every month, push reminders, and real-time review moderation.",
    highlights: [
      "10K+ downloads, 4.5+ star rating",
      "Multi-date calendar with dynamic pricing",
      "Razorpay payments at ₹10L+ a month",
      "40% faster load through lazy loading",
    ],
    stack: ["Flutter", "Dart", "Firebase", "Razorpay", "FCM", "GetX", "Hive"],
    links: [{ label: "spacez.co", href: "https://spacez.co" }],
  },
  {
    id: "savingz",
    name: "Savingz Drops",
    badge: "Live in production",
    live: true,
    category: "Real-estate investment platform · Web",
    description:
      "An investor-facing real-estate platform with interactive property showcases, financial projections and ROI calculators, CRM lead automation for follow-ups, and KYC document verification.",
    highlights: [
      "Interactive ROI calculators",
      "Financial projections per property",
      "CRM lead capture and follow-ups",
      "KYC document upload and verification",
    ],
    stack: ["React.js", "Firebase", "REST APIs"],
    links: [{ label: "drops.savingz.in", href: "https://drops.savingz.in" }],
  },
];

export type SideProject = {
  icon: IconName;
  title: string;
  tag: string;
  body: string;
  href?: string;
};

export const alsoShipped: SideProject[] = [
  {
    icon: "dashboard",
    title: "Spacez Admin Dashboard",
    tag: "Flutter Web",
    body: "Responsive admin for 40+ villa listings and 1,000+ customer records: real-time availability, booking conflict resolution, role-based access and revenue analytics charts.",
  },
  {
    icon: "chat",
    title: "Booking backend & WhatsApp automation",
    tag: "Cloud Functions · Python",
    body: "Firestore indexes and security rules for concurrent bookings, plus automated daily WhatsApp check-in messages to guests through the Wati Business API.",
  },
  {
    icon: "globe",
    title: "spacez.co website",
    tag: "React · Node.js",
    body: "15+ production updates shipped to the Spacez website, alongside an in-app food ordering and kitchen tracking module for guests.",
    href: "https://spacez.co",
  },
];

export type SkillGroup = {
  icon: IconName;
  title: string;
  core: string[];
  more: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    icon: "device",
    title: "Mobile & Web",
    core: ["Flutter", "Dart"],
    more: ["Android", "iOS", "Flutter Web", "React.js", "HTML5", "CSS3", "JavaScript", "Responsive UI/UX"],
  },
  {
    icon: "layers",
    title: "Architecture & State",
    core: ["Clean Architecture", "BLoC", "Provider"],
    more: ["SOLID principles", "GetX", "GetIt (DI)"],
  },
  {
    icon: "cloud",
    title: "Backend, Cloud & APIs",
    core: ["Firebase", "REST APIs"],
    more: ["Authentication", "Firestore", "Cloud Functions", "Cloud Messaging", "Storage", "Dio", "Node.js (basics)", "Wati WhatsApp API"],
  },
  {
    icon: "database",
    title: "Offline-first & Storage",
    core: ["sqflite (SQLite)"],
    more: ["Hive", "SharedPreferences", "Flutter Secure Storage"],
  },
  {
    icon: "pin",
    title: "Hardware, Maps & Integrations",
    core: ["ML Kit Face Detection", "TensorFlow Lite"],
    more: ["Google Maps", "Geolocator", "Razorpay", "PDF generation & printing", "GoRouter"],
  },
  {
    icon: "check-square",
    title: "Testing & Tools",
    core: ["Unit testing", "Widget testing"],
    more: ["Git", "GitHub", "Postman", "VS Code", "Android Studio", "Firebase Console", "Figma"],
  },
];

export const education = [
  {
    period: "2019 — 2023",
    title: "B.Tech in Computer Science",
    school: "Thejus Engineering College",
    place: "Thrissur, Kerala",
  },
  {
    period: "2017 — 2019",
    title: "Higher Secondary Education",
    school: "MIM HSS, Perode",
    place: "Kozhikode, Kerala",
  },
] as const;
