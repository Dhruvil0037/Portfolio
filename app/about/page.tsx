import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/json-ld";
import ProfileLinks from "@/components/profile-links";
import SiteNav from "@/components/site-nav";
import { questions } from "@/lib/profile";
import { pageMeta, person } from "@/lib/site";
import { aboutGraph } from "@/lib/structured-data";

export const metadata: Metadata = pageMeta(
  "/about",
  `About ${person.name}: skills, experience and remote work`,
  "Short answers about Dhruvil Dhamecha: what he builds, his stack, his experience, where he studied and how to hire him for a remote role.",
);

export default function AboutPage() {
  return (
    <>
      <SiteNav base="/" />
      <main className="wrap faq">
        <JsonLd data={aboutGraph} />
        <h1 className="h2c">Questions about me</h1>
        {questions.map(({ q, a }) => (
          <section key={q}>
            <h2>{q}</h2>
            <p>{a}</p>
          </section>
        ))}
        <div className="cta">
          <Link className="btn" href="/#contact">
            Contact me
          </Link>
          <Link className="btn alt" href="/#projects">
            See my projects
          </Link>
        </div>
        <ProfileLinks />
      </main>
    </>
  );
}
