import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { $, $$, canHover, clamp, prefersCalm } from "./utils";

gsap.registerPlugin(SplitText);

/** Which part of the screenshot each point zooms to: x%, y%, scale. */
const SPOTS = [
  [16, 22, 1.75],
  [82, 26, 1.8],
  [44, 74, 1.7],
  [78, 82, 1.75],
];
/** Height of the sticky bar above the section, as in globals.css. */
const BAR = 64;

/** `isDialog` says what scrolls: the window over the home page, or the page itself. */
export function startCaseStudy(root: HTMLElement, isDialog: boolean, setActive: (index: number) => void) {
  const calm = prefersCalm();
  const scroller = isDialog ? (root.closest("dialog") as HTMLElement) : document.documentElement;
  const source: HTMLElement | Document = isDialog ? scroller : document;
  const abort = new AbortController();
  const on = { signal: abort.signal, passive: true };

  const section = $(".did", root);
  const held = $(".dip", section);
  const steps = $$<HTMLButtonElement>("[data-step]", section);
  const bars = steps.map((step) => $("b", step));
  const picture = $(".zm img", section);
  let active = -1;

  const pick = (index: number) => {
    if (index === active) return;
    active = index;
    setActive(index);
    const [x, y, scale] = SPOTS[index % SPOTS.length];
    gsap.to(picture, {
      scale,
      transformOrigin: `${x}% ${y}%`,
      duration: calm ? 0 : 0.9,
      ease: "power3.inOut",
      overwrite: true,
    });
  };

  if (calm) {
    pick(0);
    steps.forEach((step, i) => step.addEventListener("click", () => pick(i), on));
    return () => abort.abort();
  }

  // The section holds still while the list steps along with the scroll. A tap jumps to that step.
  const room = () => section.offsetHeight - held.offsetHeight;
  const context = gsap.context(() => {});
  let words: Element[] = [];
  const why = $(".pw p", root);
  context.add(() => (words = SplitText.create(why, { type: "words", aria: "none" }).words));

  const update = () => {
    const at = clamp((BAR - section.getBoundingClientRect().top) / room()) * steps.length;
    pick(Math.min(steps.length - 1, Math.floor(at)));
    bars.forEach((bar, i) => (bar.style.transform = `scaleX(${clamp(at - i)})`));

    const box = why.getBoundingClientRect();
    const read = clamp((innerHeight * 0.86 - box.top) / (innerHeight * 0.42 + box.height)) * (words.length + 4);
    words.forEach((word, i) => ((word as HTMLElement).style.opacity = String(0.16 + 0.84 * clamp(read - i))));
  };
  update();
  source.addEventListener("scroll", update, on);
  steps.forEach((step, i) =>
    step.addEventListener(
      "click",
      () =>
        scroller.scrollTo({
          top: scroller.scrollTop + section.getBoundingClientRect().top - BAR + (room() * (i + 0.5)) / steps.length,
          behavior: "smooth",
        }),
      on,
    ),
  );
  if (canHover()) {
    const frame = $(".bf", root);
    root.addEventListener(
      "pointermove",
      (e) =>
        gsap.to(frame, {
          rotationY: (e.clientX / innerWidth - 0.5) * 7,
          rotationX: -(e.clientY / innerHeight - 0.5) * 5,
          transformPerspective: 1400,
          duration: 0.8,
          overwrite: "auto",
        }),
      on,
    );
  }

  return () => {
    abort.abort();
    context.revert();
    gsap.killTweensOf([picture, ".bf"]);
  };
}
