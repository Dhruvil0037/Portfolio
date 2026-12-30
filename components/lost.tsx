"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";

/** The fours lean towards the pointer. The zero is my face, rolling after it. Tap a digit and it jumps. */
export default function Lost() {
  const title = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (!title.current || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const digits = [...title.current.children] as HTMLElement[];
    const state = digits.map(() => ({ x: 0, y: 0, scale: 1, turn: 0 }));
    const pointer = { x: 0, y: 0, live: false };
    const onMove = (e: PointerEvent) => Object.assign(pointer, { x: e.clientX, y: e.clientY, live: true });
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
        const near = Math.max(0, 1 - Math.hypot(dx, dy) / (innerWidth * 0.6));
        const s = state[i];
        s.x += (dx * 0.12 * near - s.x) * 0.1;
        s.y += (dy * 0.12 * near - s.y) * 0.1;
        s.scale += (1 + near * near * 0.28 - s.scale) * 0.1;
        s.turn += ((i === 1 ? dx * 0.12 : dx * 0.03 * near) - s.turn) * 0.1;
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
          <Image src="/dhruvil.webp" alt="" width={400} height={499} sizes="40vw" preload />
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
