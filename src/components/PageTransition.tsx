"use client";

import { ReactNode } from "react";
import { useLanguage } from "./LanguageContext";

export function PageTransition({ children }: { children: ReactNode }) {
  const { isAnimating } = useLanguage();

  return (
    <div
      className={`transition-all duration-150 ${
        isAnimating ? "opacity-0 blur-sm scale-[0.99]" : "opacity-100 blur-none scale-100"
      }`}
    >
      {children}
    </div>
  );
}
