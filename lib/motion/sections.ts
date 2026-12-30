import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { $, $$, type Scope, canHover, clamp, lerp } from "./utils";

/** Big headings rise letter by letter. */
export function headings() {
  $$(".rise").forEach((heading) => {
    const split = SplitText.create(heading, { type: "words,chars", mask: "words" });
    gsap.set(split.masks, { paddingBottom: ".2em", marginBottom: "-.2em" });
    gsap.from(split.chars, {
      yPercent: 130,
      rotation: 16,
      stagger: 0.025,
      duration: 1,
      ease: "expo.out",
      scrollTrigger: { trigger: heading, start: "top 90%" },
      onComplete: () => gsap.set(split.masks, { overflow: "visible" }),
    });
  });
}

/** Words light up as you read. */
export function about() {
  SplitText.create(".say", {
    type: "words",
    aria: "none",
    autoSplit: true,
    onSplit: ({ words }) => {
      // Dimmed up front: this can run again when the font arrives, and unread words must stay dim.
      gsap.set(words, { opacity: 0.28 });
      return gsap.to(words, {
        opacity: 1,
        stagger: 0.1,
        ease: "none",
        scrollTrigger: { trigger: ".say", start: "top 78%", end: "bottom 62%", scrub: 0.6 },
      });
    },
  });
  gsap.from(".facts div", {
    y: 70,
    opacity: 0,
    stagger: 0.12,
    duration: 1,
    ease: "expo.out",
    scrollTrigger: { trigger: ".facts", start: "top 88%" },
  });
}

export function skillPills({ signal }: Scope) {
  const list = $(".skp");
  const items = $$("li", list);
  const pills = items.map((item) => item.firstElementChild as HTMLElement);

  gsap.from(items, {
    y: 100,
    opacity: 0,
    stagger: 0.05,
    duration: 0.5,
    ease: "back.out(1.4)",
    scrollTrigger: { trigger: list, start: "top 88%", end: "top 42%", scrub: 0.5 },
  });

  // The selection walks through the skills that have a project behind them.
  const used = items.filter((item) => item.dataset.used && !item.hidden).map((item) => item.textContent);
  let sent: string | null = null;
  const walkTo = (skill: string | null) => {
    if (skill !== sent) window.dispatchEvent(new CustomEvent("skillwalk", { detail: (sent = skill) }));
  };
  ScrollTrigger.create({
    trigger: list,
    start: "top 45%",
    end: "bottom 45%",
    onUpdate: ({ progress, isActive }) =>
      isActive && walkTo(used[Math.min(used.length - 1, Math.floor(progress * used.length))]),
    onLeaveBack: () => walkTo(null),
  });

  if (!canHover()) return;
  let centres: [number, number][] = [];
  list.addEventListener(
    "pointerenter",
    () => (centres = items.map((el) => [el.offsetLeft + el.offsetWidth / 2, el.offsetTop + el.offsetHeight / 2])),
    { signal },
  );
  list.addEventListener(
    "pointermove",
    (e) => {
      const box = list.getBoundingClientRect();
      centres.forEach(([x, y], i) => {
        const dx = x - (e.clientX - box.x);
        const dy = y - (e.clientY - box.y);
        const near = Math.max(0, 1 - Math.hypot(dx, dy) / 170);
        gsap.to(pills[i], {
          scale: 1 + near * 0.16,
          x: dx * near * 0.1,
          y: -near * 9,
          duration: 0.3,
          overwrite: "auto",
        });
      });
    },
    { signal },
  );
  list.addEventListener(
    "pointerleave",
    () => gsap.to(pills, { scale: 1, x: 0, y: 0, duration: 0.7, ease: "elastic.out(1,.55)", overwrite: "auto" }),
    { signal },
  );
}

/** A curved line that draws itself past each job. On phones it runs straight down the side. */
export function timeline(calm: boolean) {
  const road = $(".road");
  const stops = $$(".stop", road);
  const narrow = innerWidth <= 760;
  const height = road.clientHeight;
  const centre = road.clientWidth / 2;
  let d = `M19 10V${height}`;
  if (!narrow) {
    const points = [0, ...stops.slice(1).map((stop) => stop.offsetTop), height];
    d = `M${centre} 0`;
    points.slice(1).forEach((y, i) => {
      const bend = centre + (i % 2 ? -1 : 1) * road.clientWidth * 0.088;
      d += `C${bend} ${lerp(points[i], y, 0.35)} ${bend} ${lerp(points[i], y, 0.65)} ${centre} ${y}`;
    });
  }
  const line = $<SVGPathElement>(".drawn", road);
  $$<SVGPathElement>("path", road).forEach((path) => path.setAttribute("d", d));
  // Place the dot at the top of the line now. The scroll animation only takes over once the section is reached.
  const dot = $(".dot", road);
  const track = { path: line, align: line, alignOrigin: [0.5, 0.5] as [number, number] };
  gsap.set(dot, { motionPath: { ...track, start: 0, end: 0 }, autoAlpha: 1 });
  if (calm) return;

  gsap
    .timeline({
      defaults: { ease: "none", duration: 1 },
      scrollTrigger: { trigger: road, start: "top 60%", end: "bottom 70%", scrub: 0.6 },
    })
    .fromTo(line, { drawSVG: "0%" }, { drawSVG: "100%" }, 0)
    .to(dot, { motionPath: track }, 0);
  stops.forEach((stop, i) =>
    gsap.from(stop.children, {
      x: narrow ? 0 : i % 2 ? 80 : -80,
      y: narrow ? 36 : 0,
      opacity: 0,
      stagger: 0.08,
      duration: 1,
      ease: "expo.out",
      scrollTrigger: { trigger: stop, start: "top 76%" },
    }),
  );
}

export function contact({ signal, tick }: Scope) {
  const section = $("#contact");
  const box = $(".wd", section);
  const svg = $<SVGSVGElement>("svg", box);
  const light = $<SVGCircleElement>(".light", box);
  const blobs = $$<SVGCircleElement>(".blob", box);
  const at = { x: 500, y: 150, r: 210, toX: 500, toY: 150, held: false };

  gsap.from(section, {
    scale: 0.9,
    transformOrigin: "50% 100%",
    ease: "none",
    scrollTrigger: { trigger: section, start: "top bottom", end: "top 45%", scrub: 0.4 },
  });

  const follow = (e: PointerEvent) => {
    const r = svg.getBoundingClientRect();
    at.toX = ((e.clientX - r.x) / r.width) * 1000;
    at.toY = ((e.clientY - r.y) / r.height) * 290;
    at.held = true;
  };
  box.addEventListener("pointermove", follow, { signal });
  box.addEventListener("pointerdown", follow, { signal });
  box.addEventListener("pointerleave", () => (at.held = false), { signal });

  tick((t) => {
    if (box.getBoundingClientRect().top > innerHeight) return;
    if (!at.held) {
      at.toX = 500 + Math.sin(t * 0.7) * 380;
      at.toY = 150;
    }
    at.x += (at.toX - at.x) * 0.12;
    at.y += (at.toY - at.y) * 0.12;
    at.r += ((at.held ? 290 : 210) - at.r) * 0.08;
    light.setAttribute("cx", String(at.x));
    light.setAttribute("cy", String(at.y));
    light.setAttribute("r", String(clamp(at.r, 0, 400)));
    blobs.forEach((blob, i) =>
      blob.setAttribute(
        "transform",
        `translate(${Math.sin(t * 0.5 + i * 2) * 120 + (at.x - 500) * 0.12} ${Math.cos(t * 0.6 + i) * 50})`,
      ),
    );
  });
}
