"use client";

import { useEffect, useState } from "react";
import { links } from "@/lib/site";
import Icon from "./icon";

/** Slides in once the projects have been seen, and leaves when the contact section is on show. */
export default function MessageBar() {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const projects = document.getElementById("projects");
    const contact = document.getElementById("contact");
    const check = () =>
      setShown(
        (projects?.getBoundingClientRect().bottom ?? 0) < innerHeight * 0.6 &&
          (contact?.getBoundingClientRect().top ?? 0) > innerHeight * 0.75,
      );
    check();
    addEventListener("scroll", check, { passive: true });
    return () => removeEventListener("scroll", check);
  }, []);

  return (
    <aside className={shown ? "bar on" : "bar"} inert={!shown} aria-label="Contact shortcuts">
      <a className="btn" href="#contact">
        <Icon name="message" />
        Message me
      </a>
      <a className="btn alt" href={links.cv}>
        <Icon name="cv" />
        View CV
      </a>
    </aside>
  );
}
