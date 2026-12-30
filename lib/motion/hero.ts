import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { $, $$, type Scope, canHover, isPhone } from "./utils";

/** Where each card starts, as a share of the screen, plus depth in pixels. Matches the .fly rules in globals.css. */
const START_WIDE = [
  [-0.37, -0.27, 60],
  [0.37, -0.3, -40],
  [-0.46, 0.29, -120],
  [0.41, 0.2, 90],
  [-0.15, -0.47, -420],
  [0.27, 0.56, -260],
  [-0.28, 0.55, -60],
];
const START_PHONE = [
  [-0.34, -0.4, -150],
  [0.36, -0.41, -60],
  [-0.42, 0.38, -40],
  [0.3, 0.44, -160],
  [0.02, -0.52, -300],
  [0.4, 0.56, -240],
  [-0.1, 0.54, -300],
];
const TILT = [-9, 8, 6, -7, 4, -5, 9];

/**
 * Cards spiral into a ring, the ring turns, then they leave one by one.
 * The spiral comes from the transform origin: each card turns around the ring's centre, not its own.
 */
export function heroScroll({ signal }: Scope) {
  const hero = $("#home");
  const ring = $("#ring");
  const cards = $$(".fly", hero);
  const caption = $("#rc");
  const name = $("small", caption);
  const width = () => innerWidth;
  const height = () => innerHeight;
  const radius = () => cards[0].offsetWidth * (isPhone() ? 1.12 : 1.2);
  const start = (i: number) => (isPhone() ? START_PHONE : START_WIDE)[i];
  const origin = () => `50% 50% ${-radius()}px`;

  cards.forEach((card, i) =>
    gsap.set(card, {
      x: () => start(i)[0] * width(),
      y: () => start(i)[1] * height(),
      z: () => start(i)[2],
      rotationX: 0,
      rotationY: 0,
      rotation: TILT[i],
      transformOrigin: origin,
    }),
  );
  gsap.set(ring, { transformOrigin: origin });

  let front = -1;
  const timeline = gsap.timeline({
    defaults: { ease: "none" },
    scrollTrigger: {
      trigger: hero,
      pin: true,
      start: 0,
      end: () => `+=${height() * 2.3}`,
      scrub: 0.8,
      invalidateOnRefresh: true,
    },
    onUpdate() {
      const time = timeline.time();
      hero.classList.toggle("ready", time > 0.46 && time < 1.12);
      const turn = Number(gsap.getProperty(ring, "rotationY"));
      const facing = cards.map((_, i) => Math.cos(((turn + (i * 360) / cards.length) * Math.PI) / 180));
      const now = facing.indexOf(Math.max(...facing));
      if (now !== front) name.textContent = cards[(front = now)].dataset.name!;
    },
  });

  timeline.to(".hello", { scale: 0.55, yPercent: -25, autoAlpha: 0, duration: 0.32, ease: "power2.in" }, 0);
  cards.forEach((card, i) =>
    timeline.to(
      card,
      {
        x: 0,
        y: 0,
        z: 0,
        rotation: 0,
        rotationX: 0,
        rotationY: (i * 360) / cards.length,
        duration: 0.42,
        ease: "power2.inOut",
      },
      0.06 + i * 0.008,
    ),
  );
  timeline
    .to(
      ring,
      {
        z: () => -radius() * (isPhone() ? 0.55 : -0.12),
        y: () => -height() * 0.06,
        rotationX: -7,
        duration: 0.42,
        ease: "power2.inOut",
      },
      0.08,
    )
    .to(ring, { rotationY: -330, duration: 0.9, ease: "power1.inOut" }, 0.3)
    .fromTo(
      caption,
      { autoAlpha: 0, yPercent: 80 },
      { autoAlpha: 1, yPercent: 0, duration: 0.14, ease: "power2.out" },
      0.44,
    )
    .to(caption, { autoAlpha: 0, yPercent: -60, duration: 0.1 }, 1.1)
    .to(cards, { y: () => -height() * 1.1, rotationX: 50, stagger: 0.02, duration: 0.3, ease: "power1.in" }, 1.1);

  cards.forEach((card, i) =>
    gsap.to(card.firstElementChild, {
      y: i % 2 ? 14 : -14,
      duration: 2.6 + i * 0.3,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    }),
  );

  if (canHover()) {
    const follow = (property: string) => gsap.quickTo(".scene", property, { duration: 1.1, ease: "power3" });
    gsap.set(".scene", { transformPerspective: 1500 });
    const [turnX, turnY, shift] = [follow("rotationX"), follow("rotationY"), follow("x")];
    hero.addEventListener(
      "pointermove",
      (e) => {
        const x = e.clientX / width() - 0.5;
        const y = e.clientY / height() - 0.5;
        turnY(x * 9);
        turnX(-y * 7);
        shift(-x * 34);
      },
      { signal },
    );
  }
  $(".face").addEventListener("pointerenter", () => wave(0, 5), { signal });
}

const wave = (delay: number, repeat: number) =>
  gsap.fromTo(
    ".wave",
    { rotation: -6 },
    { rotation: 20, duration: 0.17, delay, repeat, yoyo: true, ease: "sine.inOut", overwrite: "auto" },
  );

export function heroEntrance() {
  const title = SplitText.create(".hello h1", { type: "words,chars", mask: "words" });
  // Room for the tails of letters like "y", which the masks would cut off.
  gsap.set(title.masks, { paddingBottom: ".2em", marginBottom: "-.2em" });
  gsap.from(title.chars, {
    yPercent: 130,
    rotation: 14,
    stagger: 0.026,
    duration: 1,
    ease: "expo.out",
    onComplete: () => title.revert(),
  });
  gsap.from(".fly img", {
    scale: 0,
    rotation: () => gsap.utils.random(-60, 60),
    opacity: 0,
    stagger: 0.07,
    duration: 1.2,
    ease: "back.out(1.5)",
  });
  gsap.from(".face", { scale: 0.4, duration: 0.9, ease: "elastic.out(1,.6)" });
  gsap.from(".hello p", { y: 24, opacity: 0, duration: 0.8, delay: 0.3, ease: "expo.out" });
  gsap.from(".hello .btn, .hello .mel a", {
    y: 36,
    opacity: 0,
    stagger: 0.06,
    delay: 0.42,
    duration: 0.8,
    ease: "back.out(1.8)",
  });
  gsap.fromTo(".wave", { scale: 0 }, { scale: 1, duration: 0.5, delay: 0.6, ease: "back.out(3)" });
  wave(0.9, 7);
}
