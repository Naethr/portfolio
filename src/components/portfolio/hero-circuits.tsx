'use client';

import { useEffect, useRef } from "react";

// Source-pixel coordinates, traced along continuous brass rails in the v2 PNGs.
const tracks = {
  left: [
    "M0 886 H64 L207 752 H349 L364 738 H464",
    "M90 416 H190 L270 495 H440",
  ],
  right: [
    "M815 434 V602 H640 L591 652 H412",
    "M879 204 V704 H699 L529 872 H385",
  ],
} as const;

type Signal = {
  side: keyof typeof tracks;
  timer?: ReturnType<typeof setTimeout>;
  pulse?: Animation;
};

export function HeroCircuits() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = root.current;
    const hero = element?.closest(".hero-section");
    const projects = document.querySelector(".panel-projects");
    if (!element || !hero || !projects || !window.IntersectionObserver || !Element.prototype.animate) return;

    const motion = window.matchMedia("(min-width: 768px) and (prefers-reduced-motion: no-preference)");
    let heroVisible = false;
    let projectsVisible = true;
    const signals: Signal[] = [{ side: "left" }, { side: "right" }];

    function canPlay() {
      return heroVisible && !projectsVisible && !document.hidden && motion.matches;
    }

    function stop() {
      for (const signal of signals) {
        clearTimeout(signal.timer);
        signal.timer = undefined;
        signal.pulse?.cancel();
        signal.pulse = undefined;
      }
    }

    function schedule(signal: Signal) {
      signal.timer = setTimeout(() => play(signal), 5000 + Math.random() * 4000);
    }

    function play(signal: Signal) {
      if (!canPlay()) { stop(); return; }
      const routes = tracks[signal.side];
      const path = element!.querySelector<SVGPathElement>(`.hero-circuit-${signal.side} path`)!;
      path.setAttribute("d", routes[Math.floor(Math.random() * routes.length)]);
      signal.pulse?.cancel();
      signal.pulse = path.animate([
        { strokeDashoffset: "0.025", opacity: 0, offset: 0 },
        { opacity: 1, offset: 0.12 },
        { opacity: 1, offset: 0.85 },
        { strokeDashoffset: "-1", opacity: 0, offset: 1 },
      ], { duration: 1800, easing: "linear" });
      schedule(signal);
    }

    function sync() {
      if (!canPlay()) stop();
      else for (const signal of signals) {
        if (signal.timer === undefined) schedule(signal);
      }
    }

    // Sticky panels can geometrically intersect while hidden behind Projets.
    // Stop as soon as that opaque panel enters, without scroll/frame polling.
    const visibility = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.target === hero) heroVisible = entry.intersectionRatio >= 0.5;
        else projectsVisible = entry.isIntersecting && entry.intersectionRect.height > 1;
      }
      sync();
    }, { threshold: [0, 0.001, 0.5] });
    visibility.observe(hero);
    visibility.observe(projects);
    document.addEventListener("visibilitychange", sync);
    motion.addEventListener("change", sync);
    return () => {
      stop();
      visibility.disconnect();
      document.removeEventListener("visibilitychange", sync);
      motion.removeEventListener("change", sync);
    };
  }, []);

  return (
    <div ref={root} aria-hidden="true" className="hero-circuits">
      {(["left", "right"] as const).map((side) => (
        <div key={side} className={`hero-circuit hero-circuit-${side}`}>
          <svg className="hero-circuit-signal" viewBox="0 0 941 1671" preserveAspectRatio="xMinYMin meet" focusable="false">
            <path pathLength="1" />
          </svg>
        </div>
      ))}
    </div>
  );
}
