import { jobs, questions, skillGroups } from "@/lib/profile";
import { projects } from "@/lib/projects";
import { SITE_URL, contactEmail, links, person } from "@/lib/site";

export const dynamic = "force-static";

/** A plain text version of the site for AI assistants that look for one. */
export function GET() {
  const text = `# ${person.name}

> ${person.summary}

## Projects

${projects.map((p) => `- [${p.name}](${SITE_URL}/projects/${p.slug}): ${p.tagline} Role: ${p.role}. Built with ${p.builtWith}.`).join("\n")}

## Experience

${[...jobs]
  .reverse()
  .map((j) => `- ${j.title}, ${j.company}, ${j.dates}. ${j.text}`)
  .join("\n")}

## Skills

${skillGroups.map(({ name, main, also }) => `- ${name}: ${[...main, ...also].join(", ")}`).join("\n")}

## Questions

${questions.map(({ q, a }) => `### ${q}\n\n${a}`).join("\n\n")}

## Links

- Email: ${contactEmail}
- [Contact form](${SITE_URL}/#contact)
- [CV](${SITE_URL}${links.cv})
- [LinkedIn](${links.linkedin})
- [GitHub](${links.github})
`;
  return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
