import Link from "next/link";
import { contactEmail, links, person } from "@/lib/site";
import ContactForm from "./contact-form";
import ProfileLinks from "./profile-links";

const BLOBS = [
  [2, 150, 60, 330],
  [3, 520, 230, 300],
  [2, 860, 90, 320],
  [3, 300, 250, 220],
  [4, 700, 40, 240],
];

const nameText = { x: 500, y: 245, textAnchor: "middle" } as const;

/** The name fills with colour wherever the light is. The light follows the pointer. */
function GiantName() {
  return (
    <div className="wd" aria-hidden="true">
      <svg viewBox="0 26 1000 158">
        <defs>
          <clipPath id="name-shape">
            <text {...nameText}>Dhruvil</text>
          </clipPath>
          <radialGradient id="light">
            <stop offset="0" stopColor="#fff" />
            <stop offset=".62" stopColor="#fff" />
            <stop offset="1" stopColor="#000" />
          </radialGradient>
          {[2, 3, 4].map((n) => (
            <radialGradient key={n} id={`blob-${n}`}>
              <stop offset="0" stopColor={`var(--w${n})`} />
              <stop offset="1" stopColor={`var(--w${n})`} stopOpacity="0" />
            </radialGradient>
          ))}
          <mask id="lit" maskUnits="userSpaceOnUse" x="0" y="0" width="1000" height="290">
            <circle className="light" cx="500" cy="150" r="210" fill="url(#light)" />
          </mask>
        </defs>
        <text className="unlit" {...nameText}>
          Dhruvil
        </text>
        <g mask="url(#lit)">
          <g clipPath="url(#name-shape)">
            <rect width="1000" height="290" fill="var(--w1)" />
            {BLOBS.map(([color, cx, cy, r]) => (
              <circle key={cx} className="blob" cx={cx} cy={cy} r={r} fill={`url(#blob-${color})`} />
            ))}
          </g>
        </g>
      </svg>
    </div>
  );
}

export default function Contact() {
  return (
    <section id="contact">
      <div className="wrap in">
        <div>
          <h2 className="h2c">Let&apos;s build something</h2>
          {contactEmail && (
            <a className="mail" href={`mailto:${contactEmail}`}>
              {contactEmail}
            </a>
          )}
          <ProfileLinks />
        </div>
        <ContactForm />
      </div>
      <footer className="wrap foot">
        <span>
          © {new Date().getFullYear()} {person.name}
        </span>
        <Link href="/about">Questions about me</Link>
        <a href={links.instagram}>System design videos</a>
      </footer>
      <GiantName />
    </section>
  );
}
