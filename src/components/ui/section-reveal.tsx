'use client';

import { useEffect, useRef, type ReactNode } from "react";
import { createRevealTrace } from "./reveal-debug";
import "./section-reveal.css";

type SectionRevealProps = {
  children: ReactNode;
  className?: string;
};

export function SectionReveal({ children, className }: SectionRevealProps) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = root.current;
    if (!element) return;
    const trace = process.env.NODE_ENV === "development" ? createRevealTrace(element) : undefined;
    if (!window.IntersectionObserver) {
      trace?.all("skipped", "IntersectionObserver indisponible");
      return trace?.cleanup;
    }

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMotion.matches) {
      trace?.all("skipped", "prefers-reduced-motion: reduce");
      return trace?.cleanup;
    }

    let observer: IntersectionObserver | undefined;
    const pending = new Set<HTMLElement>();
    const showImmediately = (reason: string) => {
      element.querySelectorAll<HTMLElement>("[data-reveal]").forEach((item) => {
        item.dataset.reveal = "instant";
        trace?.record(item, "instant", { reason });
      });
      pending.clear();
      observer?.disconnect();
    };
    const onPreference = () => showImmediately("changement de préférence de mouvement");
    const onFocus = () => showImmediately("focus dans le groupe");

    try {
      observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          const item = entry.target as HTMLElement;
          trace?.record(item, "intersection", { intersecting: entry.isIntersecting, ratio: entry.intersectionRatio, top: entry.boundingClientRect.top });
          if (!entry.isIntersecting || !pending.has(item)) return;
          item.dataset.reveal = "visible";
          trace?.record(item, "triggered");
          pending.delete(item);
          observer?.unobserve(item);
        });
        if (!pending.size) observer?.disconnect();
      }, { rootMargin: "0px 0px -6% 0px" });

      // Observe each visual item with the same observer: later rows must wait for the viewport.
      element.querySelectorAll<HTMLElement>(".reveal-item").forEach((item) => {
        const bounds = item.getBoundingClientRect();
        // Already visible, passed, or hidden by the responsive layout: leave it readable.
        if (!bounds.width || !bounds.height || bounds.top < window.innerHeight) {
          trace?.record(item, "skipped", { reason: !bounds.width || !bounds.height ? "masqué par le layout responsive" : "déjà visible ou dépassé au chargement", top: bounds.top });
          return;
        }
        pending.add(item);
        observer?.observe(item);
        item.dataset.reveal = "pending";
        trace?.record(item, "observed", { top: bounds.top });
      });
      reducedMotion.addEventListener("change", onPreference, { once: true });
      element.addEventListener("focusin", onFocus, { once: true });
    } catch (error) {
      showImmediately(`erreur observateur : ${error instanceof Error ? error.message : String(error)}`);
    }

    return () => {
      observer?.disconnect();
      reducedMotion.removeEventListener("change", onPreference);
      element.removeEventListener("focusin", onFocus);
      element.querySelectorAll("[data-reveal]").forEach((item) => item.removeAttribute("data-reveal"));
      trace?.cleanup();
    };
  }, []);

  return <div ref={root} className={className}>{children}</div>;
}
