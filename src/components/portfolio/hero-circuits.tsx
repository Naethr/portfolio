'use client';

import { useEffect, useRef } from "react";

// Source-pixel coordinates, traced along continuous brass rails in the v2 PNGs.
const tracks = {
  left: [
    "M0 886 H64 L207 752 H349 L364 738 H464",
    "M115 416 H190 L270 495 H440",
    "M300 347 L381 266 H465",
    "M135 388 H289 L330 429 H535",
  ],
  right: [
    "M760 602 H640 L591 652 H412",
    "M870 704 H699 L529 872 H385",
    "M255 200 H429 L489 261 H725 L798 334",
    "M115 358 H636 L695 417 H800",
  ],
} as const;

type Signal = {
  side: keyof typeof tracks;
  timer?: ReturnType<typeof setTimeout>;
  pulse?: Animation;
  previousRoute?: string;
};

export function HeroCircuits() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = root.current;
    const hero = element?.closest(".hero-section");
    const projects = document.querySelector(".panel-projects");
    if (!element || !hero || !projects || !window.IntersectionObserver || !Element.prototype.animate) return;

    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    let heroVisible = false;
    let projectsVisible = true;
    const signals: Signal[] = [{ side: "left" }, { side: "right" }];

    function canPlay() {
      return heroVisible && !projectsVisible && !document.hidden && motion.matches
        && !document.querySelector("dialog[open]")
        && document.documentElement.dataset.portfolioIntro !== "pending"
        && document.documentElement.dataset.portfolioIntro !== "running";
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
      // The right motif is intentionally hidden on phones; never queue its timer.
      if (!element!.querySelector(`.hero-circuit-${signal.side}`)?.getClientRects().length) return;
      signal.timer = setTimeout(() => play(signal), 3500 + Math.random() * 4000);
    }

    function play(signal: Signal) {
      signal.timer = undefined;
      if (!canPlay()) { stop(); return; }
      const routes = tracks[signal.side];
      const path = element!.querySelector<SVGPathElement>(`.hero-circuit-${signal.side} path`)!;
      const matrix = path.getScreenCTM();
      const available = routes.filter(route => {
        if (!matrix) return false;
        const geometry = document.createElementNS("http://www.w3.org/2000/svg", "path");
        geometry.setAttribute("d", route);
        const length = geometry.getTotalLength();
        return Array.from({ length: 17 }, (_, index) => geometry.getPointAtLength(length * index / 16)).every(source => {
          const point = source.matrixTransform(matrix);
          if (point.x < 0 || point.x >= innerWidth || point.y < 0 || point.y >= innerHeight) return false;
          const hit = document.elementFromPoint(point.x, point.y);
          return hit && hero!.contains(hit) && !hit.closest(".hero-title, .hero-role, .hero-description, .hero-actions");
        });
      });
      if (!available.length) { schedule(signal); return; }
      const fresh = available.filter(route => route !== signal.previousRoute);
      const choices = fresh.length ? fresh : available;
      const route = choices[Math.floor(Math.random() * choices.length)];
      signal.previousRoute = route;
      path.setAttribute("d", route);
      const compact = window.matchMedia("(max-width: 767px)").matches;
      const scale = matrix ? Math.hypot(matrix.a, matrix.b) : 1;
      const dash = compact ? Math.min(0.25, 10 / (path.getTotalLength() * scale)) : 0.025;
      path.style.strokeWidth = compact ? String(2 / scale) : "";
      path.style.strokeDasharray = `${dash} 1`;
      signal.pulse?.cancel();
      signal.pulse = path.animate([
        { strokeDashoffset: String(dash), opacity: 0, offset: 0 },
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

    function onResize() { stop(); sync(); }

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
    document.addEventListener("portfolio-intro-complete", sync);
    document.addEventListener("visibilitychange", sync);
    document.addEventListener("focusin", sync);
    window.addEventListener("resize", onResize);
    motion.addEventListener("change", sync);
    return () => {
      stop();
      visibility.disconnect();
      document.removeEventListener("portfolio-intro-complete", sync);
      document.removeEventListener("visibilitychange", sync);
      document.removeEventListener("focusin", sync);
      window.removeEventListener("resize", onResize);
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
