import Image from "next/image";
import { FEATURED, imageOf, projects } from "@/lib/projects";
import ProfileLinks from "./profile-links";

const FINGERS = ["M41 58L33 25", "M52 54L49 15", "M63 55L66 18", "M73 60L82 31"];
const THUMB = "M42 82C33 78 26 68 15 60";
const PALM = "M37 56C48 50 66 51 77 59C79 72 76 84 68 92H46C40 86 36 74 37 56Z";

/** Drawn twice: a dark, wider pass makes the outline, then the skin sits on top. */
function Hand() {
  const layer = (color: string, finger: number, palm: number) => (
    <g stroke={color}>
      {FINGERS.map((d) => (
        <path key={d} d={d} strokeWidth={finger} />
      ))}
      <path d={THUMB} strokeWidth={finger + 1} />
      <path d={PALM} fill={color} strokeWidth={palm} />
    </g>
  );
  return (
    <svg
      className="wave"
      viewBox="0 0 100 104"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {layer("#15122b", 15.5, 9)}
      {layer("#ffc76b", 9.5, 3)}
      <path d="M44 84C50 80 52 74 51 68M48 63C56 60 65 61 71 65" stroke="#c9822b" strokeWidth="2.6" />
    </svg>
  );
}

export default function Hero() {
  return (
    <section id="home">
      <div className="scene">
        <div id="ring">
          {projects.slice(0, FEATURED).map((project) => (
            <a
              key={project.slug}
              className="fly"
              href={`/projects/${project.slug}`}
              data-project={project.slug}
              data-name={project.name}
              tabIndex={-1}
              aria-hidden="true"
            >
              <Image
                src={imageOf(project)}
                alt=""
                width={700}
                height={438}
                sizes="(max-width: 760px) 44vw, 350px"
                loading="eager"
              />
            </a>
          ))}
        </div>
      </div>
      <div className="hello">
        <div className="face">
          <Image src="/dhruvil.webp" alt="Dhruvil Dhamecha" width={300} height={300} sizes="150px" preload />
          <Hand />
        </div>
        <h1>Hello, I&apos;m Dhruvil</h1>
        <p>Senior full stack developer. I build AI products, real-time systems and fast Next.js apps.</p>
        <div className="cta">
          <a className="btn" href="#projects">
            See my projects
          </a>
          <a className="btn alt" href="#contact">
            Contact me
          </a>
        </div>
        <ProfileLinks />
      </div>
      <p id="rc" aria-hidden="true">
        Things I&apos;ve shipped
        <small />
      </p>
    </section>
  );
}
