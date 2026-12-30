import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CaseStudy from "@/components/case-study";
import JsonLd from "@/components/json-ld";
import { projects } from "@/lib/projects";
import { pageMeta, person } from "@/lib/site";
import { projectGraph } from "@/lib/structured-data";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

const find = async (params: Props["params"]) => {
  const { slug } = await params;
  return projects.find((p) => p.slug === slug) ?? notFound();
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = await find(params);
  return pageMeta(
    `/projects/${project.slug}`,
    `${project.name}, a project by ${person.name}`,
    project.description,
    `/og/${project.slug}.jpg`,
  );
}

export default async function ProjectPage({ params }: Props) {
  const project = await find(params);
  return (
    <main className="case-page">
      <JsonLd data={projectGraph(project)} />
      <CaseStudy key={project.slug} project={project} />
    </main>
  );
}
