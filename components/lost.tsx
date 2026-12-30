"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";

/** The fours lean towards the pointer. The zero is a compass: lost, until you head for "Go home". Tap a digit and it jumps. */
export default function Lost() {
  const title = useRef<HTMLHeadingElement>(null);
  const needle = useRef<SVGGElement>(null);
  const home = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (!title.current || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const digits = [...title.current.children] as HTMLElement[];
    const state = digits.map(() => ({ x: 0, y: 0, scale: 1, turn: 0 }));
    const pointer = { x: 0, y: 0, live: false };
    const onMove = (e: PointerEvent) => Object.assign(pointer, { x: e.clientX, y: e.clientY, live: true });
    const compass = { turn: 0, speed: 0 };
    let frame = 0;
    const degrees = (x: number, y: number) => (Math.atan2(y, x) * 180) / Math.PI + 90;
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
          const button = home.current!.getBoundingClientRect();
          const [bx, by] = [button.x + button.width / 2, button.y + button.height / 2];
          const goingHome = document.activeElement === home.current || Math.hypot(pointer.x - bx, pointer.y - by) < 170;
          const target = goingHome ? degrees(bx - (pointer.x - dx), by - (pointer.y - dy)) : degrees(dx, dy);
          const off = ((((target - compass.turn) % 360) + 540) % 360) - 180;
          compass.speed = compass.speed * 0.9 + off * (goingHome ? 0.022 : 0.012);
          compass.turn += compass.speed;
          needle.current?.setAttribute("transform", `rotate(${compass.turn} 50 50)`);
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
        <span className="z" onClick={jump}>
          <svg viewBox="0 0 100 100" aria-hidden="true">
            <circle cx="50" cy="50" r="45" fill="var(--card)" stroke="var(--ink)" strokeWidth="10" />
            {[0, 90, 180, 270].map((turn) => (
              <path
                key={turn}
                d="M50 15v6"
                stroke="var(--ink)"
                strokeWidth="3.5"
                strokeLinecap="round"
                transform={`rotate(${turn} 50 50)`}
              />
            ))}
            <g ref={needle}>
              <path d="M50 19 59 50H41z" fill="var(--pop)" />
              <path d="M50 81 59 50H41z" fill="var(--g2)" />
            </g>
            <circle cx="50" cy="50" r="4.5" fill="var(--ink)" />
          </svg>
        </span>
        <span onClick={jump}>4</span>
      </h1>
      <p>This page isn&apos;t here. The link may be old.</p>
      <div className="lb3">
        <Link ref={home} className="btn" href="/">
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
