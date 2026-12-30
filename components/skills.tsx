"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { mainSkills, skills } from "@/lib/profile";
import { imageOf, projects } from "@/lib/projects";

export default function Skills() {
  const [picked, setPicked] = useState<string | null>(null);
  const pickedByHand = useRef(false);
  const [all, setAll] = useState(false);
  const ordered = [...mainSkills, ...skills.filter((skill) => !mainSkills.includes(skill))];

  // The page got taller or shorter, so everything below has to be measured again.
  useEffect(() => {
    dispatchEvent(new Event("layoutchange"));
  }, [all]);

  // While you scroll, the motion code walks the selection along. It stops once you pick one yourself.
  useEffect(() => {
    const onWalk = (e: Event) => {
      if (!pickedByHand.current) setPicked((e as CustomEvent<string | null>).detail);
    };
    addEventListener("skillwalk", onWalk);
    return () => removeEventListener("skillwalk", onWalk);
  }, []);

  const used = projects.filter((p) => picked && p.skills.includes(picked));

  return (
    <section id="skills">
      <div className="wrap">
        <h2 className="big rise">My skills</h2>
        <div className="sko">
          {!picked && <p>Pick a skill to see where I used it.</p>}
          {picked && !used.length && <p>{picked} is in my toolkit. Ask me about it.</p>}
          {picked && used.length > 0 && (
            <>
              <p>{picked}, used in</p>
              <div key={picked}>
                {used.map((project, i) => (
                  <a
                    key={project.slug}
                    href={`/projects/${project.slug}`}
                    data-project={project.slug}
                    style={{ "--i": i } as React.CSSProperties}
                  >
                    <Image src={imageOf(project)} alt="" width={92} height={64} sizes="46px" />
                    {project.name}
                  </a>
                ))}
              </div>
            </>
          )}
        </div>
        <ul className="skp">
          {ordered.map((skill, i) => (
            <li
              key={skill}
              hidden={!all && i >= mainSkills.length}
              data-used={projects.some((p) => p.skills.includes(skill)) || undefined}
            >
              <button
                aria-pressed={skill === picked}
                onClick={() => {
                  pickedByHand.current = true;
                  setPicked(skill === picked ? null : skill);
                }}
              >
                {skill}
              </button>
            </li>
          ))}
        </ul>
        <button className="btn alt more" aria-expanded={all} onClick={() => setAll(!all)}>
          {all ? "Show my main skills" : `Show all ${skills.length} skills`}
        </button>
      </div>
    </section>
  );
}
