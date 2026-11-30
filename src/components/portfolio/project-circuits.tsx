"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

export function ProjectCircuits() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = root.current;
    const path = element?.querySelector("path");
    const nextPanel = document.querySelector(".panel-skills");
    if (!element || !path || !window.IntersectionObserver || !Element.prototype.animate) return;

    const motion = window.matchMedia("(min-width: 1024px) and (prefers-reduced-motion: no-preference)");
    let visible = false;
    let covered = false;
    let completed = false;
    let pulse: Animation | undefined;

    function sync() {
      if (!visible || covered || document.hidden || !motion.matches) {
        pulse?.cancel();
        pulse = undefined;
      } else if (!completed && !pulse) {
        // One brief pass per mount, along the asset's straight lower brass rail.
        pulse = path!.animate([
          { strokeDashoffset: "0.075", opacity: 0, offset: 0 },
          { opacity: 0.85, offset: 0.15 },
          { opacity: 0.85, offset: 0.8 },
          { strokeDashoffset: "-1", opacity: 0, offset: 1 },
        ], { delay: 1400, duration: 1600, easing: "linear" });
        pulse.onfinish = () => { completed = true; pulse = undefined; };
      }
    }

    const visibility = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.target === element) visible = entry.intersectionRatio >= 0.9;
        else covered = entry.isIntersecting && entry.intersectionRect.height > 1;
      }
      sync();
    }, { threshold: [0, 0.001, 0.9] });
    visibility.observe(element);
    // Sticky panels may still intersect after the next opaque section enters.
    if (nextPanel) visibility.observe(nextPanel);
    document.addEventListener("visibilitychange", sync);
    motion.addEventListener("change", sync);
    return () => {
      pulse?.cancel();
      visibility.disconnect();
      document.removeEventListener("visibilitychange", sync);
      motion.removeEventListener("change", sync);
    };
  }, []);

  return (
    <div ref={root} className="projects-brass projects-traces" aria-hidden="true">
      <Image src="/images/tech-brass/contact-traces (4).webp" alt="" width={678} height={97} sizes="(min-width: 1440px) 380px, 28vw" />
      <svg className="projects-circuit-signal" viewBox="0 0 678 97" fill="none" focusable="false">
        <path d="M30 81.5 H360" pathLength="1" />
      </svg>
    </div>
  );
}
