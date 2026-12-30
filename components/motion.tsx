"use client";

import { useLayoutEffect } from "react";

/** Loads GSAP after the page is readable, then brings the server-rendered sections to life. */
export default function Motion() {
  useLayoutEffect(() => {
    let stop = () => {};
    let cancelled = false;
    import("@/lib/motion").then(({ startMotion }) => {
      if (!cancelled) stop = startMotion();
    });
    return () => {
      cancelled = true;
      stop();
    };
  }, []);
  return null;
}
