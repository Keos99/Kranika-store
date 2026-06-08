"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";

/** Скрывает витринные хедер/футер на страницах админки (/admin/*). */
export function ChromeGate({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) return null;
  return <>{children}</>;
}
