import type { Metadata } from "next";
import About from "@/components/about";
import Contact from "@/components/contact";
import Experience from "@/components/experience";
import Hero from "@/components/hero";
import MessageBar from "@/components/message-bar";
import Motion from "@/components/motion";
import Opening from "@/components/opening";
import ProjectWall from "@/components/project-wall";
import ProjectWindow from "@/components/project-window";
import SiteNav from "@/components/site-nav";
import Skills from "@/components/skills";
import { pageMeta, person } from "@/lib/site";

export const metadata: Metadata = pageMeta("/", `${person.name} | ${person.role}, India`, person.summary);

export default function Home() {
  return (
    <>
      <a className="skip" href="#projects">
        Skip to projects
      </a>
      <Opening />
      <SiteNav />
      <main>
        <Hero />
        <About />
        <ProjectWall />
        <Skills />
        <Experience />
        <Contact />
      </main>
      <MessageBar />
      <ProjectWindow />
      <Motion />
    </>
  );
}
