"use client";

import { useEffect, useRef, useState } from "react";
import { sections } from "@/lib/site";
import Icon from "./icon";
import ProfileLinks, { profileLinks } from "./profile-links";
import ThemeButton from "./theme-button";

/** `base` is "/" on pages other than home, so the links lead back there. */
export default function SiteNav({ base = "" }: { base?: string }) {
  const [open, setOpen] = useState(false);
  const burger = useRef<HTMLButtonElement>(null);
  const close = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const button = burger.current;
    close.current?.focus({ preventScroll: true });
    window.dispatchEvent(new CustomEvent("overlay", { detail: true }));
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", onKey);
    return () => {
      removeEventListener("keydown", onKey);
      window.dispatchEvent(new CustomEvent("overlay", { detail: false }));
      button?.focus({ preventScroll: true });
    };
  }, [open]);

  return (
    <>
      <nav className="nav" aria-label="Main">
        <span id="hi" />
        <a className="me" href={`${base}#home`}>
          Dhruvil
        </a>
        {sections.map(({ id, label }) => (
          <a key={id} href={`${base}#${id}`} data-section={id}>
            {label}
          </a>
        ))}
        {profileLinks.map(({ href, label, icon }) => (
          <a key={label} className="ni" href={href} aria-label={label} title={label}>
            <Icon name={icon} />
          </a>
        ))}
        <ThemeButton />
        <button ref={burger} id="burger" aria-expanded={open} aria-controls="sheet" onClick={() => setOpen(true)}>
          Menu
        </button>
      </nav>
      <div id="sheet" className={open ? "open" : ""} inert={!open}>
        <button ref={close} onClick={() => setOpen(false)}>
          Close
        </button>
        {sections.map(({ id, label }, i) => (
          <a key={id} href={`${base}#${id}`} style={{ "--i": i } as React.CSSProperties} onClick={() => setOpen(false)}>
            {label}
          </a>
        ))}
        <ProfileLinks />
      </div>
    </>
  );
}
