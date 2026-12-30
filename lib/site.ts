export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://dhruvilportfolio.vercel.app").replace(/\/$/, "");

export const person = {
  name: "Dhruvil Dhamecha",
  role: "Senior Full Stack Developer",
  city: "Ahmedabad",
  region: "Gujarat",
  country: "India",
  summary:
    "Dhruvil Dhamecha is a senior full stack developer in Ahmedabad, India. He builds AI products, real-time systems and fast Next.js apps, and is open to remote roles.",
};

/** Shown on the page and used by the contact form. Set in Vercel, so it can change without a commit. */
export const contactEmail = process.env.CONTACT_EMAIL ?? "";

export const links = {
  cv: "/CV.pdf",
  linkedin: "https://www.linkedin.com/in/dhruvil-dhamecha-14939b258/",
  github: "https://github.com/Dhruvil0037",
  instagram: "https://www.instagram.com/dhruvildhamecha",
};

export const sections = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

/** Page titles and descriptions share one shape, so sharing previews always match. */
export function pageMeta(path: string, title: string, description: string, image = "/og/home.jpg") {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website" as const,
      url: path,
      title,
      description,
      siteName: person.name,
      locale: "en_IN",
      images: [{ url: image, width: 1200, height: 630, alt: title }],
    },
    twitter: { card: "summary_large_image" as const, title, description, images: [image] },
  };
}
