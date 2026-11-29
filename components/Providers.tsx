"use client";
import { useEffect } from "react";
import { MotionConfig } from "framer-motion";
import { useApp } from "@/lib/store";

export function Providers({ children }: { children: React.ReactNode }) {
  const fontScale = useApp((s) => s.fontScale);
  const contrast = useApp((s) => s.contrast);

  useEffect(() => { useApp.persist.rehydrate(); }, []);
  useEffect(() => {
    const h = document.documentElement;
    if (fontScale) h.dataset.scale = String(fontScale); else delete h.dataset.scale;
    h.classList.toggle("hc", contrast);
  }, [fontScale, contrast]);

  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
