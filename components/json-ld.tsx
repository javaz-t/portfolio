import portrait from "@/assets/abdul-javaz-t-flutter-developer.jpg";
import { contact, site } from "@/lib/site";
import { skillGroups } from "@/lib/content";

/**
 * Structured data (schema.org) so search engines understand this is a
 * profile page about a person, their role, employer, education and profiles.
 */
export function JsonLd() {
  const personId = `${site.url}/#person`;
  const portraitId = `${site.url}/#portrait`;
  const portraitUrl = `${site.url}${portrait.src}`;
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
        primaryImageOfPage: { "@id": portraitId },
        thumbnailUrl: `${site.url}/opengraph-image`,
      },
      {
        "@type": "ImageObject",
        "@id": portraitId,
        url: portraitUrl,
        contentUrl: portraitUrl,
        width: portrait.width,
        height: portrait.height,
        caption: `${site.name}, ${site.role} in Bengaluru`,
        creditText: site.name,
        creator: { "@id": personId },
        copyrightNotice: `© ${site.name}`,
      },
      {
        "@type": "Person",
        "@id": personId,
        name: site.name,
        alternateName: site.shortName,
        jobTitle: site.role,
        image: { "@id": portraitId },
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
