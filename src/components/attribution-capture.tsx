"use client";

import { useEffect } from "react";

import { captureFirstTouch } from "@/lib/attribution";

/** Renders nothing. Records the visit's first page for lead attribution. */
export function AttributionCapture() {
  useEffect(() => {
    captureFirstTouch();
  }, []);
  return null;
}
