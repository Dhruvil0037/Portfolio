"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";

/** A tilted, wavy top edge, closed at the bottom of the glass. */
const surface = (level: number, tilt: number, height: number, phase: number) => {
  let d = "M0 100";
  for (let x = 0; x <= 100; x += 5) d += `L${x} ${level + ((x - 50) / 50) * tilt + Math.sin(x / 15 + phase) * height}`;
  return `${d}L100 100Z`;
};

/** The fours lean towards the pointer. The zero is a glass of colour that tilts with it. Tap one and it jumps or splashes. */
export default function Lost() {
  const title = useRef<HTMLHeadingElement>(null);
  const back = useRef<SVGPathElement>(null);
  const front = useRef<SVGPathElement>(null);
  const splash = useRef(0);

  useEffect(() => {
    if (!title.current || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const digits = [...title.current.children] as HTMLElement[];
    const state = digits.map(() => ({ x: 0, y: 0, scale: 1, turn: 0 }));
    const pointer = { x: 0, y: 0, live: false };
    const onMove = (e: PointerEvent) => Object.assign(pointer, { x: e.clientX, y: e.clientY, live: true });
    const liquid = { tilt: 0, speed: 0 };
    let frame = 0;
    const tick = (ms: number) => {
      const t = ms / 1000;
      if (!pointer.live) {
        pointer.x = innerWidth * (0.5 + Math.sin(t * 0.8) * 0.36);
        pointer.y = innerHeight * (0.4 + Math.cos(t * 1.1) * 0.2);
      }
      const box = title.current!.getBoundingClientRect();
      digits.forEach((digit, i) => {
        const dx = pointer.x - (box.x + digit.offsetLeft + digit.offsetWidth / 2);
        const dy = pointer.y - (box.y + digit.offsetTop + digit.offsetHeight / 2);
        if (i === 1) {
          // The surface swings towards the pointer like something heavy, then settles.
          const lean = Math.max(-16, Math.min(16, (dx / innerWidth) * 46));
          liquid.speed = liquid.speed * 0.93 + (lean - liquid.tilt) * 0.018;
          liquid.tilt += liquid.speed;
          splash.current *= 0.97;
          const height = 2.2 + Math.abs(liquid.speed) * 2 + splash.current;
          back.current?.setAttribute("d", surface(45, liquid.tilt, height, t * 2.4 + 2));
          front.current?.setAttribute("d", surface(50, liquid.tilt, height, t * 2.4));
          return;
        }
        const near = Math.max(0, 1 - Math.hypot(dx, dy) / (innerWidth * 0.6));
        const s = state[i];
        s.x += (dx * 0.12 * near - s.x) * 0.1;
        s.y += (dy * 0.12 * near - s.y) * 0.1;
        s.scale += (1 + near * near * 0.28 - s.scale) * 0.1;
        s.turn += (dx * 0.03 * near - s.turn) * 0.1;
        digit.style.transform = `translate(${s.x}px, ${s.y}px) rotate(${s.turn}deg) scale(${s.scale})`;
      });
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    addEventListener("pointermove", onMove);
    addEventListener("pointerdown", onMove);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("pointermove", onMove);
      removeEventListener("pointerdown", onMove);
    };
  }, []);

  const jump = (e: React.MouseEvent<HTMLElement>) =>
    e.currentTarget.animate(
      {
        translate: ["0 0", "0 -34vh", "0 0", "0 -8vh", "0 0"],
        offset: [0, 0.32, 0.65, 0.82, 1],
        easing: ["ease-out", "ease-in", "ease-out", "ease-in"],
      },
      { duration: 1200 },
    );

  return (
    <main id="lost">
      <h1 ref={title} aria-label="404, page not found">
        <span onClick={jump}>4</span>
        <span className="z" onClick={() => (splash.current = 9)}>
          <svg viewBox="0 0 100 100" aria-hidden="true">
            <defs>
              <clipPath id="glass">
                <circle cx="50" cy="50" r="41" />
              </clipPath>
              <linearGradient id="liquid" x1="0" y1="0" x2="1" y2="1">
                <stop stopColor="#503ef0" />
                <stop offset=".6" stopColor="#b06bd8" />
                <stop offset="1" stopColor="#ff8fa0" />
              </linearGradient>
            </defs>
            <circle cx="50" cy="50" r="45" fill="var(--card)" stroke="var(--ink)" strokeWidth="10" />
            <g clipPath="url(#glass)">
              <path ref={back} d="M0 45H100V100H0Z" fill="var(--g2)" />
              <path ref={front} d="M0 50H100V100H0Z" fill="url(#liquid)" />
            </g>
          </svg>
        </span>
        <span onClick={jump}>4</span>
      </h1>
      <p>This page isn&apos;t here. The link may be old.</p>
      <div className="lb3">
        <Link className="btn" href="/">
          Go home
        </Link>
        <Link className="btn alt" href="/#projects">
          See projects
        </Link>
        <Link className="btn alt" href="/#contact">
          Contact me
        </Link>
      </div>
    </main>
  );
}
