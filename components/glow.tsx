"use client";

import { useEffect, useRef } from "react";
import { startGlow } from "@/lib/motion/glow";

export default function Glow() {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => startGlow(canvas.current!), []);
  return <canvas ref={canvas} id="glow" aria-hidden="true" />;
}
