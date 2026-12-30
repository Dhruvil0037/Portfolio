"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { type Project, dayzenDemo, imageOf, neighbours } from "@/lib/projects";
import Icon from "./icon";

type Props = {
  project: Project;
  /** Set when the page is open as a window over the home page. */
  dialog?: { onClose: () => void; onStep: (slug: string, direction: 1 | -1) => void };
};

function AskDayzen() {
  const [picked, setPicked] = useState(0);
  const { question, steps, answer } = dayzenDemo[picked];
  return (
    <section className="tryb">
      <h2 className="cs-h">Try asking it</h2>
      <div className="kq">
        {dayzenDemo.map(({ label }, i) => (
          <button key={label} aria-pressed={i === picked} onClick={() => setPicked(i)}>
            {label}
          </button>
        ))}
      </div>
      <ol className="ko" key={picked} aria-live="polite">
        {[question, ...steps, answer].map((line, i, all) => (
          <li
            key={line}
            className={i === 0 ? "q3" : i === all.length - 1 ? "a3" : undefined}
            style={{ "--i": i } as React.CSSProperties}
          >
            {line}
          </li>
        ))}
      </ol>
      <small>A demo with sample people.</small>
    </section>
  );
}

export default function CaseStudy({ project, dialog }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const { previous, next } = neighbours(project.slug);
  const isDialog = Boolean(dialog);

  useEffect(() => {
    let stop = () => {};
    let cancelled = false;
    import("@/lib/motion/case-study").then(({ startCaseStudy }) => {
      if (!cancelled && root.current) stop = startCaseStudy(root.current, isDialog, setActive);
    });
    return () => {
      cancelled = true;
      stop();
    };
  }, [isDialog]);

  const step = (slug: string, direction: 1 | -1) => (e: React.MouseEvent) => {
    if (!dialog || e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    dialog.onStep(slug, direction);
  };
  const image = imageOf(project);

  return (
    <div className="case" ref={root}>
      <div className="pb">
        {dialog ? (
          <button className="btn alt" onClick={dialog.onClose} data-close>
            <Icon name="close" />
            Close
          </button>
        ) : (
          <Link className="btn alt" href="/#projects">
            <Icon name="previous" />
            All projects
          </Link>
        )}
        <strong>{project.name}</strong>
        <Link
          className="rd2"
          href={`/projects/${previous.slug}`}
          onClick={step(previous.slug, -1)}
          aria-label={`Previous project, ${previous.name}`}
        >
          <Icon name="previous" />
        </Link>
        <Link
          className="rd2"
          href={`/projects/${next.slug}`}
          onClick={step(next.slug, 1)}
          aria-label={`Next project, ${next.name}`}
        >
          <Icon name="next" />
        </Link>
      </div>

      <div className="wrap ps">
        <header>
          <h1 className="cs-title">{project.name}</h1>
          <p className="pl">{project.tagline}</p>
          <div className="pa">
            <a className="btn" href={project.url}>
              {project.isCode ? "Read the code" : "Visit the site"}
            </a>
            <dl>
              <div>
                <dt>My role</dt>
                <dd>{project.role}</dd>
              </div>
              <div>
                <dt>Built with</dt>
                <dd>{project.builtWith}</dd>
              </div>
            </dl>
          </div>
        </header>

        <div className="bf">
          <div className="bh" aria-hidden="true">
            <i />
            <i />
            <i />
            <span>{project.url.replace(/^https?:\/\/(www\.)?/, "")}</span>
          </div>
          <div className="vp">
            <Image
              src={image}
              alt={project.alt}
              width={1400}
              height={875}
              sizes="(max-width: 1240px) 100vw, 1200px"
              preload={!isDialog}
              loading={isDialog ? "eager" : undefined}
            />
          </div>
        </div>

        <section className="pw">
          <h2 className="cs-h">Why it exists</h2>
          <p>{project.why}</p>
        </section>

        <section className="did" style={{ "--n": project.did.length } as React.CSSProperties}>
          <div className="dip">
            <h2 className="cs-h">What I did</h2>
            <div className="pk2">
              <ul>
                {project.did.map((point, i) => (
                  <li key={point}>
                    <button aria-pressed={i === active} data-step={i}>
                      {point}
                      <i>
                        <b />
                      </i>
                    </button>
                  </li>
                ))}
              </ul>
              <div className="zm">
                <Image src={image} alt="" width={1400} height={875} sizes="(max-width: 860px) 100vw, 1200px" />
              </div>
            </div>
          </div>
        </section>

        {project.slug === "dayzen" && <AskDayzen />}
      </div>

      <Link className="nx" href={`/projects/${next.slug}`} onClick={step(next.slug, 1)}>
        <span>
          <small>Next project</small>
          <strong>{next.name}</strong>
        </span>
        <Image src={imageOf(next)} alt="" width={800} height={500} sizes="(max-width: 1240px) 32vw, 400px" />
      </Link>
    </div>
  );
}
