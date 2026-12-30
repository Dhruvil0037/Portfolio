import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { $, $$, lerp } from "./utils";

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

export function skillCards() {
  gsap.from(".skc", {
    y: 90,
    opacity: 0,
    stagger: 0.12,
    duration: 0.6,
    ease: "power3.out",
    scrollTrigger: { trigger: ".skg", start: "top 90%", end: "top 40%", scrub: 0.5 },
  });
}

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

export function contact() {
  gsap.from("#contact", {
    scale: 0.9,
    transformOrigin: "50% 100%",
    ease: "none",
    scrollTrigger: { trigger: "#contact", start: "top bottom", end: "top 45%", scrub: 0.4 },
  });
}
