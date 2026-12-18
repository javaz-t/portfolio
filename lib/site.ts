/**
 * Site-wide configuration used by metadata, structured data, sitemap and UI.
 *
 * Set NEXT_PUBLIC_SITE_URL to the production domain (e.g. https://abduljavaz.dev)
 * so canonical URLs, Open Graph tags and the sitemap point to the right place.
 * On Vercel the production URL is picked up automatically as a fallback.
 */
function resolveSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/+$/, "");

  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercel) return `https://${vercel}`;

  return "http://localhost:3000";
}

export const site = {
  url: resolveSiteUrl(),
  name: "Abdul Javaz T",
  shortName: "Abdul Javaz",
  initials: "AJ",
  role: "Flutter Developer",
  title: "Abdul Javaz T — Flutter Developer in Bengaluru",
  description:
    "Flutter developer in Bengaluru shipping Android, iOS and Flutter Web apps: an enterprise ERP for 2,000+ employees and a booking app with 10K+ downloads.",
  locale: "en_IN",
  /** Bump when content changes; used for the sitemap and structured data. */
  lastUpdated: "2026-12-18",
  keywords: [
    "Abdul Javaz",
    "Abdul Javaz T",
    "Flutter Developer",
    "Flutter Developer Bengaluru",
    "Flutter Developer India",
    "Dart",
    "Flutter Web",
    "Clean Architecture",
    "BLoC",
    "Provider",
    "GetX",
    "Firebase",
    "Offline-first mobile apps",
    "ML Kit face recognition",
    "TensorFlow Lite",
    "Razorpay integration",
    "Android developer",
    "iOS developer",
    "Mobile app developer",
  ],
} as const;

export const contact = {
  email: "abduljavazt@gmail.com",
  phone: "+918592035825",
  phoneDisplay: "+91 85920 35825",
  location: "Bengaluru, Karnataka, India",
  linkedin: "https://www.linkedin.com/in/abdul-javaz-t",
  linkedinHandle: "in/abdul-javaz-t",
  github: "https://github.com/javaz-t",
  githubHandle: "javaz-t",
  resume: "/Abdul_Javaz_T_Resume.pdf",
} as const;
