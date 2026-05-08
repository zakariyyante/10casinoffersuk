"use client";

import { useEffect } from "react";
import { handleGclidCapture } from "@/lib/gclid";

export default function GclidHandler() {
  useEffect(() => {
    handleGclidCapture();
  }, []);

  return null;
}
