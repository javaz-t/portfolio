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
  { value: "2,000+", label: "employees use InfraPulse" },
  { value: "10K+", label: "Play Store downloads · 4.5★" },
  { value: "₹10L+", label: "a month through Razorpay" },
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

export const timeline = [
  {
    when: "Now",
    where: "TAKSH CONSULTING",
    what: "Sole frontend owner of **InfraPulse**, a construction ERP used by **2,000+ employees**.",
  },
  {
    when: "Before",
    where: "Spacez",
    what: "Took a villa booking app to **10K+ downloads** and **₹10L+ a month** in payments, then built **Savingz Drops**.",
  },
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
    body: "Android, iOS and Web from one codebase, on Clean Architecture with Provider, BLoC or GetX.",
    proof: "InfraPulse · Spacez",
  },
  {
    icon: "sync",
    title: "Offline-first & sync",
    body: "sqflite and Hive storage with sync, so field teams keep working on weak networks.",
    proof: "5 offline-synced modules",
  },
  {
    icon: "cpu",
    title: "On-device ML & hardware",
    body: "ML Kit + TFLite face recognition, camera, GPS check-ins, Maps tracking and PDF reports.",
    proof: "Biometric attendance",
  },
  {
    icon: "dashboard",
    title: "Payments, Firebase & admin portals",
    body: "Razorpay, Firebase Auth, Firestore, Functions and FCM, plus Flutter Web dashboards with RBAC.",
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
    project: "InfraPulse — enterprise construction ERP · Android & Flutter Web",
    points: [
      "**Sole frontend owner** of a construction ERP used by **2,000+ employees**: workforce, vehicle, inventory and vendor workflows.",
      "**Face-recognition + GPS attendance** (check-in/out, transfers, leave, salary advances) with ML Kit, TFLite, camera and geolocator.",
      "**Offline-first sync across 5 modules** (attendance, materials, fuel, spares, master data) with sqflite, so sites work on any network.",
      "Shipped the **Material, Fuel, Spares, Weighbridge and Attendance** modules, plus a **Flutter Web portal** for approvals and master data with role-based access.",
      "Dio, GoRouter, GetIt, Google Maps tracking, image compression and cropping, and automated PDF reports with printing.",
    ],
    stack: ["Flutter", "Clean Architecture", "Provider", "BLoC", "sqflite", "ML Kit", "TFLite", "GoRouter", "GetIt"],
  },
  {
    role: "Software Developer",
    company: "Spacez",
    companyUrl: "https://spacez.co",
    period: "Jul 2024 — Jul 2025",
    location: "Bengaluru, India",
    project: "Spacez app & Savingz Drops",
    points: [
      "Owned mobile and web delivery for Spacez and Savingz Drops; grew the app to **10K+ downloads, rated 4.5+**.",
      "**Razorpay at ₹10L+ a month**, in-app food ordering and kitchen tracking, and **40% faster loads** via lazy loading and leaner state.",
      "**Flutter Web admin** for 40+ villas and 1,000+ customers: live availability calendar, conflict resolution, RBAC and revenue analytics.",
      "**Cloud Functions**, Firestore indexes and security rules for concurrent bookings; daily WhatsApp check-ins via the **Wati API (Python)**.",
      "Built **Savingz Drops** (React, Firebase, REST): ROI calculators, CRM follow-ups and KYC uploads. Shipped 15+ updates to spacez.co (React + Node.js).",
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
      "**Flutter UI screens, custom calendar widgets** and reusable components with GetX.",
      "**Firebase Auth** (email, phone, Google, Apple) and Firestore for real-time browsing and booking.",
      "**FCM push** for booking updates and reminders, with Hive caching for offline use.",
      "Partnered with design and backend to keep the UI consistent across Android and iOS.",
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
      "Field teams check in by face and GPS and log fuel, materials, spares and weighbridge data, online or off. Managers approve it all on the web.",
    highlights: [
      "On-device face recognition (ML Kit + TFLite)",
      "GPS-verified check-in and check-out",
      "Offline sync across 5 modules with sqflite",
      "Hierarchical approvals on Flutter Web",
    ],
    stack: ["Flutter", "Dart", "Clean Architecture", "Provider", "BLoC", "sqflite", "Dio", "GoRouter", "GetIt", "Google Maps"],
    links: [],
    note: "Private enterprise app",
  },
  {
    id: "spacez",
    name: "Spacez Villa Booking",
    badge: "Live on Play Store · 10K+ downloads",
    live: true,
    category: "Booking app · Android & iOS",
    description:
      "An offline-first villa booking app: multi-date calendar, dynamic pricing, Razorpay checkout, push reminders and live review moderation.",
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
      "An investor platform for real-estate drops: explore properties, model returns and finish KYC online.",
    highlights: [
      "Interactive property showcases",
      "ROI calculators and projections",
      "CRM lead capture and follow-ups",
      "KYC upload and verification",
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
    body: "40+ villas, 1,000+ customers: live availability, conflict resolution, RBAC and revenue charts.",
  },
  {
    icon: "chat",
    title: "Booking backend & WhatsApp automation",
    tag: "Cloud Functions · Python",
    body: "Indexes and security rules for concurrent bookings; daily guest check-ins on WhatsApp via Wati.",
  },
  {
    icon: "globe",
    title: "spacez.co website",
    tag: "React · Node.js",
    body: "15+ production updates, plus in-app food ordering and kitchen tracking for guests.",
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
