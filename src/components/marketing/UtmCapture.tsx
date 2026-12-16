"use client";

import { useEffect } from "react";
import { captureUtms } from "@/lib/analytics";

export default function UtmCapture() {
  useEffect(() => {
    captureUtms();
  }, []);

  return null;
}
