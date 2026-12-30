"use client";

import { useLayoutEffect } from "react";
import { startMotion } from "@/lib/motion";

/** Brings the server-rendered sections to life. The page is already readable before this runs. */
export default function Motion() {
  useLayoutEffect(() => startMotion(), []);
  return null;
}
