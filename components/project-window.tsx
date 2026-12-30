"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { projects } from "@/lib/projects";
import CaseStudy from "./case-study";

const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Opens a project over the home page, growing from the picture that was clicked.
 * The address changes to the project's own page, so sharing, reloading and the back button all work.
 */
export default function ProjectWindow() {
  const dialog = useRef<HTMLDialogElement>(null);
  const from = useRef<DOMRect | null>(null);
  const trigger = useRef<HTMLElement | null>(null);
  const homeTitle = useRef("");
  const [slug, setSlug] = useState<string | null>(null);
  const [direction, setDirection] = useState<0 | 1 | -1>(0);
  const project = projects.find((p) => p.slug === slug);

  useEffect(() => {
    homeTitle.current = document.title;
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element).closest<HTMLElement>("a[data-project]");
      if (!link || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      from.current = (link.querySelector("img") ?? link).getBoundingClientRect();
      trigger.current = link;
      setDirection(0);
      setSlug(link.dataset.project!);
      history.pushState(null, "", `/projects/${link.dataset.project}`);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  const finish = useCallback(() => {
    dialog.current?.close();
    setSlug(null);
    document.title = homeTitle.current;
    window.dispatchEvent(new CustomEvent("overlay", { detail: false }));
    trigger.current?.focus({ preventScroll: true });
  }, []);

  // The back button closes the window.
  useEffect(() => {
    const onPop = () => {
      const node = dialog.current;
      if (!node?.open || location.pathname !== "/") return;
      if (calm()) return finish();
      node.animate(
        { clipPath: ["inset(0 0 0 0)", "inset(0 0 100% 0)"] },
        { duration: 460, easing: "cubic-bezier(.8,0,.1,1)", fill: "forwards" },
      ).onfinish = (e) => {
        finish();
        (e.target as Animation).cancel();
      };
    };
    addEventListener("popstate", onPop);
    return () => removeEventListener("popstate", onPop);
  }, [finish]);

  useEffect(() => {
    const node = dialog.current;
    if (!project || !node) return;
    document.title = `${project.name}, a project by Dhruvil Dhamecha`;
    node.scrollTop = 0;
    if (direction) {
      if (!calm())
        node
          .querySelector(".ps")
          ?.animate(
            { translate: [`${direction * 90}px 0`, "0 0"], opacity: [0, 1] },
            { duration: 600, easing: "cubic-bezier(.2,.9,.2,1)" },
          );
      return;
    }
    if (!node.open) node.showModal();
    window.dispatchEvent(new CustomEvent("overlay", { detail: true }));
    node.querySelector<HTMLElement>("[data-close]")?.focus({ preventScroll: true });
    if (calm() || !from.current) return;

    const start = from.current;
    const picture = node.querySelector<HTMLImageElement>(".vp img")!;
    const end = picture.parentElement!.getBoundingClientRect();
    const flight = picture.cloneNode() as HTMLImageElement;
    flight.className = "flyc";
    node.append(flight);
    picture.style.opacity = "0";
    const box = (r: DOMRect, radius: number) => ({
      left: `${r.x}px`,
      top: `${r.y}px`,
      width: `${r.width}px`,
      height: `${r.height}px`,
      borderRadius: `${radius}px`,
    });
    flight.animate([box(start, 14), box(end, 0)], {
      duration: 800,
      easing: "cubic-bezier(.87,0,.13,1)",
      fill: "both",
    }).onfinish = () => {
      picture.style.opacity = "";
      flight.remove();
    };
    const edge = (n: number) => `${Math.max(0, n)}px`;
    node.animate(
      {
        clipPath: [
          `inset(${edge(start.top)} ${edge(innerWidth - start.right)} ${edge(innerHeight - start.bottom)} ${edge(start.left)} round 14px)`,
          "inset(0px 0px 0px 0px round 0px)",
        ],
      },
      { duration: 700, easing: "cubic-bezier(.8,0,.1,1)" },
    );
    node
      .querySelectorAll(".pb, .ps > header > *, .bh")
      .forEach((el, i) =>
        el.animate(
          { translate: ["0 60px", "0 0"], opacity: [0, 1] },
          { duration: 800, delay: 300 + i * 60, easing: "cubic-bezier(.16,1,.3,1)", fill: "backwards" },
        ),
      );
  }, [project, direction]);

  const step = (to: string, way: 1 | -1) => {
    history.replaceState(null, "", `/projects/${to}`);
    setDirection(way);
    setSlug(to);
  };

  return (
    <dialog
      ref={dialog}
      id="pg"
      data-lenis-prevent=""
      aria-label={project?.name}
      onCancel={(e) => {
        e.preventDefault();
        history.back();
      }}
    >
      {project && (
        <CaseStudy key={project.slug} project={project} dialog={{ onClose: () => history.back(), onStep: step }} />
      )}
    </dialog>
  );
}
