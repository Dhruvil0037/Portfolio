"use client";

import Image from "next/image";
import { Fragment, useState } from "react";
import { skillGroups } from "@/lib/profile";
import { type Project, projects } from "@/lib/projects";
import { links } from "@/lib/site";

const logoOf = (skill: string) => `/skills/${skill.toLowerCase().replace(/[^a-z0-9]/g, "")}.svg`;

/** What goes between items in a sentence: "a, b and c". */
const joint = (i: number, length: number) => (i === 0 ? "" : i === length - 1 ? " and " : ", ");
const sentence = (items: string[]) => items.map((item, i) => joint(i, items.length) + item).join("");

function ProjectLinks({ list }: { list: Project[] }) {
  return list.map((project, i) => (
    <Fragment key={project.slug}>
      {joint(i, list.length)}
      <a href={`/projects/${project.slug}`} data-project={project.slug}>
        {project.name}
      </a>
    </Fragment>
  ));
}

function SkillCard({ name, main, also }: (typeof skillGroups)[number]) {
  const [picked, setPicked] = useState<string | null>(null);
  const usedIn = projects.filter((p) => (picked ? p.skills.includes(picked) : main.some((s) => p.skills.includes(s))));

  return (
    <div className="skc" data-group={name}>
      <h3>{name}</h3>
      <ul>
        {main.map((skill) => (
          <li key={skill}>
            <button aria-pressed={skill === picked} onClick={() => setPicked(skill === picked ? null : skill)}>
              <span>
                <Image src={logoOf(skill)} alt="" width={28} height={28} unoptimized />
              </span>
              {skill}
            </button>
          </li>
        ))}
      </ul>
      <p aria-live="polite">
        <span key={picked}>
          {picked && usedIn.length > 0 && (
            <>
              <b>{picked}</b> is in <ProjectLinks list={usedIn} />.
            </>
          )}
          {picked === "System design" && (
            <>
              I break down real outages in my <a href={links.instagram}>system design videos</a>.
            </>
          )}
          {picked === "MongoDB" && !usedIn.length && (
            <>
              I used <b>MongoDB</b> in client apps at Elsner.
            </>
          )}
          {picked && !["System design", "MongoDB"].includes(picked) && !usedIn.length && (
            <>
              <b>{picked}</b> is in my toolkit. Ask me about it.
            </>
          )}
          {!picked && also.length > 0 && `Also ${sentence(also)}.`}
          {!picked && !also.length && (
            <>
              Built into <ProjectLinks list={usedIn} />.
            </>
          )}
        </span>
      </p>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills">
      <div className="wrap">
        <h2 className="big rise">My skills</h2>
        <p className="skh">Pick one to see where I used it.</p>
        <div className="skg">
          {skillGroups.map((group) => (
            <SkillCard key={group.name} {...group} />
          ))}
        </div>
      </div>
    </section>
  );
}
