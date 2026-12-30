import Image from "next/image";
import { FEATURED, imageOf, projects } from "@/lib/projects";

export default function ProjectWall() {
  return (
    <section id="projects">
      <div className="wl">
        <h2 className="big">Projects</h2>
        <div className="wg" data-featured={FEATURED}>
          {projects.map((project, i) => (
            <a
              key={project.slug}
              href={`/projects/${project.slug}`}
              data-project={project.slug}
              aria-label={`${project.name}. ${project.tagline}`}
            >
              {/* The first tile fills the screen before the wall zooms out, so it loads at full size. */}
              <Image
                src={imageOf(project)}
                alt={project.alt}
                width={1400}
                height={933}
                sizes={i ? "(max-width: 860px) 50vw, 33vw" : "100vw"}
              />
              <span>
                {project.name}
                <small>{project.tagline}</small>
              </span>
            </a>
          ))}
        </div>
        <p className="ct2" aria-hidden="true" />
      </div>
    </section>
  );
}
