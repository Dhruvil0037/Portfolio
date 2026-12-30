import { questions, skills } from "./profile";
import type { Project } from "./projects";
import { imageOf } from "./projects";
import { SITE_URL, contactEmail, links, person } from "./site";

const PERSON_ID = `${SITE_URL}/#person`;
const absolute = (path: string) => `${SITE_URL}${path}`;

export const siteGraph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": PERSON_ID,
      name: person.name,
      url: SITE_URL,
      email: contactEmail,
      image: absolute("/img/dhruvil-480.webp"),
      jobTitle: person.role,
      description: person.summary,
      worksFor: { "@type": "Organization", name: "Squadkin Technologies", url: "https://www.squadkin.com" },
      alumniOf: { "@type": "CollegeOrUniversity", name: "L.J. Institute of Engineering and Technology" },
      address: {
        "@type": "PostalAddress",
        addressLocality: person.city,
        addressRegion: person.region,
        addressCountry: "IN",
      },
      knowsAbout: skills,
      sameAs: [links.github, links.linkedin, links.instagram],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: person.name,
      inLanguage: "en",
      publisher: { "@id": PERSON_ID },
    },
  ],
};

const breadcrumb = (name: string, path: string) => ({
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
    { "@type": "ListItem", position: 2, name, item: absolute(path) },
  ],
});

export const projectGraph = (project: Project) => ({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": project.isCode ? "SoftwareSourceCode" : "CreativeWork",
      name: project.name,
      headline: project.tagline,
      description: project.description,
      url: absolute(`/projects/${project.slug}`),
      image: absolute(`${imageOf(project)}-1400.webp`),
      keywords: project.builtWith,
      ...(project.url && (project.isCode ? { codeRepository: project.url } : { sameAs: project.url })),
      [project.isCode ? "author" : "contributor"]: {
        "@id": PERSON_ID,
        "@type": "Person",
        name: person.name,
        url: SITE_URL,
      },
    },
    breadcrumb(project.name, `/projects/${project.slug}`),
  ],
});

export const aboutGraph = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "ProfilePage", url: absolute("/about"), mainEntity: { "@id": PERSON_ID } },
    {
      "@type": "FAQPage",
      mainEntity: questions.map(({ q, a }) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text: a },
      })),
    },
    breadcrumb("About", "/about"),
  ],
};
