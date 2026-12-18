import portrait from "@/assets/portrait.jpg";
import { contact, site } from "@/lib/site";
import { skillGroups } from "@/lib/content";

/**
 * Structured data (schema.org) so search engines understand this is a
 * profile page about a person, their role, employer, education and profiles.
 */
export function JsonLd() {
  const personId = `${site.url}/#person`;
  const knowsAbout = Array.from(new Set(skillGroups.flatMap((group) => group.core)));

  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${site.url}/#website`,
        url: site.url,
        name: site.name,
        description: site.description,
        inLanguage: "en-IN",
        publisher: { "@id": personId },
      },
      {
        "@type": "ProfilePage",
        "@id": `${site.url}/#profile`,
        url: site.url,
        name: site.title,
        dateModified: site.lastUpdated,
        isPartOf: { "@id": `${site.url}/#website` },
        mainEntity: { "@id": personId },
      },
      {
        "@type": "Person",
        "@id": personId,
        name: site.name,
        alternateName: site.shortName,
        jobTitle: site.role,
        image: {
          "@type": "ImageObject",
          url: `${site.url}${portrait.src}`,
          width: portrait.width,
          height: portrait.height,
        },
        description: site.description,
        url: site.url,
        email: `mailto:${contact.email}`,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Bengaluru",
          addressRegion: "Karnataka",
          addressCountry: "IN",
        },
        worksFor: { "@type": "Organization", name: "TAKSH CONSULTING" },
        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: "Thejus Engineering College",
          address: "Thrissur, Kerala, India",
        },
        knowsAbout: [...knowsAbout, "Flutter Web", "Android", "iOS", "Offline-first sync"],
        knowsLanguage: ["English", "Malayalam"],
        sameAs: [contact.linkedin, contact.github],
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
