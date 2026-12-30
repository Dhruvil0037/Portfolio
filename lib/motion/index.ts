import gsap from "gsap";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import Lenis from "lenis";
import { heroEntrance, heroScroll } from "./hero";
import { projectWall } from "./project-wall";
import { about, contact, headings, skillPills, timeline } from "./sections";
import { $, $$, type Scope, prefersCalm } from "./utils";

gsap.registerPlugin(ScrollTrigger, SplitText, DrawSVGPlugin, MotionPathPlugin);
ScrollTrigger.config({ ignoreMobileResize: true });

/** Runs `then` when the opening blinds start to lift. Returns false if there is no opening to wait for. */
function whenOpened(then: () => void) {
  const root = document.documentElement;
  if (root.dataset.intro === "off") return false;
  const lift = $(".blind")
    .getAnimations()
    .find((animation) => (animation as CSSAnimation).animationName === "blind-out");
  if (!lift) return false;
  const wait = Number(lift.effect?.getTiming().delay ?? 0) - Number(lift.currentTime ?? 0);
  if (wait < -150) return false; // Slow connection: the page is already on show, so don't hide it again.
  setTimeout(then, Math.max(0, wait));
  setTimeout(() => (root.dataset.intro = "off"), wait + 900);
  return true;
}

export function startMotion() {
  const calm = prefersCalm();
  const page = new AbortController();
  const on = { signal: page.signal };
  history.scrollRestoration = "manual";

  let lenis: Lenis | null = null;
  const raf = (time: number) => lenis?.raf(time * 1000);
  if (!calm) {
    lenis = new Lenis({ lerp: 0.11 });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);
  }

  // Everything that depends on the layout, rebuilt when the width changes.
  let context: gsap.Context | null = null;
  let release = () => {};
  const build = () => {
    release();
    const abort = new AbortController();
    const frames: ((t: number) => void)[] = [];
    const scope: Scope = {
      signal: abort.signal,
      tick: (frame) => {
        frames.push(frame);
        gsap.ticker.add(frame);
      },
    };
    context = gsap.context(() => {
      // Top to bottom, so each pinned section knows the height the ones above it added.
      if (!calm) {
        heroScroll(scope);
        about();
      }
      projectWall(calm);
      if (!calm) {
        headings();
        skillPills(scope);
      }
      timeline(calm);
      if (!calm) contact(scope);
    });
    release = () => {
      abort.abort();
      frames.forEach((frame) => gsap.ticker.remove(frame));
      context?.revert();
    };
    ScrollTrigger.sort();
    ScrollTrigger.refresh();
    lenis?.resize();
  };

  const topOf = (id: string) => {
    if (id === "home") return 0;
    const section = document.getElementById(id);
    return section ? section.getBoundingClientRect().top + scrollY : 0;
  };
  const goTo = (id: string, now = calm) => {
    if (lenis) lenis.scrollTo(topOf(id), { immediate: now, duration: 1.3, force: true });
    else scrollTo(0, topOf(id));
  };

  const navLinks = $$<HTMLAnchorElement>(".nav [data-section]");
  const sections = $$("main > section");
  let current = "";
  const mark = () => {
    // Pinned sections sit inside a spacer, so measure whatever holds the scroll space.
    const line = innerHeight * 0.45;
    const id =
      [...sections].reverse().find((s) => (s.closest(".pin-spacer") ?? s).getBoundingClientRect().top <= line)?.id ??
      "home";
    if (id === current) return;
    current = id;
    navLinks.forEach((link) => {
      if (link.dataset.section !== id) return link.removeAttribute("aria-current");
      link.setAttribute("aria-current", "true");
      gsap.to("#hi", { x: link.offsetLeft, width: link.offsetWidth, duration: calm ? 0 : 0.5, ease: "back.out(1.5)" });
    });
  };

  build();
  document.fonts.ready.then(() => !page.signal.aborted && ScrollTrigger.refresh());
  const target = location.hash.slice(1);
  if (target && document.getElementById(target)) {
    goTo(target, true);
    history.replaceState(null, "", "/"); // So a refresh starts from the top, with the opening.
  } else scrollTo(0, 0);
  if (!calm && !target) {
    const opened = whenOpened(() => {
      lenis?.start();
      if (!page.signal.aborted) context?.add(heroEntrance);
    });
    if (opened) lenis?.stop();
  }
  mark();

  addEventListener("scroll", mark, { ...on, passive: true });
  addEventListener("layoutchange", () => ScrollTrigger.refresh(), on);
  addEventListener("overlay", (e) => ((e as CustomEvent<boolean>).detail ? lenis?.stop() : lenis?.start()), on);
  document.addEventListener(
    "click",
    (e) => {
      const link = (e.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
      if (!link || e.button || e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault();
      const id = link.hash.slice(1);
      goTo(id);
      if (link.closest("aside")) document.getElementById("email")?.focus({ preventScroll: true });
    },
    on,
  );

  let width = innerWidth;
  let timer: ReturnType<typeof setTimeout>;
  addEventListener(
    "resize",
    () => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        if (innerWidth === width) return;
        width = innerWidth;
        const id = current;
        build();
        goTo(id, true);
        current = "";
        mark();
      }, 220);
    },
    on,
  );

  return () => {
    clearTimeout(timer);
    page.abort();
    release();
    gsap.ticker.remove(raf);
    lenis?.destroy();
  };
}
