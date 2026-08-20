"use client";

import type { AnchorHTMLAttributes, ReactNode } from "react";

declare global { interface Window { dataLayer?: Record<string, unknown>[] } }

export function track(event: string, data: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, ...data });
}

export function TrackedLink({ event, children, href, onClick, ...props }: AnchorHTMLAttributes<HTMLAnchorElement> & { href: string; event: string; children: ReactNode }) {
  return <a {...props} href={href} onClick={(e) => { track(event); onClick?.(e); }}>{children}</a>;
}
