"use client";

import Image from "next/image";
import { createCircuitPicker } from "./circuit-selection";
import styles from "./about-section.module.css";
import { useEffect, useRef } from "react";

// Routes use the original WebP pixel coordinates; the SVG shares its image's box.
// These routes are shared source-pixel coordinates already used by the other
// sections; transforms apply to the image and its SVG together.
const motifs = {
  upperLeft: {
    file: "timeline-traces", width: 586, height: 175, className: "upperLeft",
    sizes: "(max-width: 767px) 170px, (max-width: 1416px) 24vw, 340px",
    routes: ["M232 90.5 H324 L376 40 H559", "M265 118.5 H450", "M63 160 H174 L231 102 H343 L388 56 H461"],
  },
  upperRight: {
    file: "contact-traces", width: 678, height: 97, className: "upperRight",
    sizes: "(max-width: 767px) 190px, (max-width: 1280px) 28vw, 360px",
    routes: ["M30 81.5 H360", "M230 55.5 H370", "M430 36.5 H539 L550 46.5 H655"],
  },
  lowerLeft: {
    file: "contact-traces", width: 678, height: 97, className: "lowerLeft",
    sizes: "(min-width: 1700px) 360px, 1px",
    routes: ["M30 81.5 H360", "M430 36.5 H539 L550 46.5 H655"],
  },
  portraitLeft: {
    file: "projects-left", width: 309, height: 647, className: "portraitLeft",
    sizes: "(max-width: 767px) 64px, (max-width: 1279px) 80px, 110px",
    routes: ["M39 506 V388 L99 330 V284 L122 260.5 H177.5 L200 237.5 H247", "M79 530 V435 L119 391 H161 L179.5 372 H211", "M57 630 V399 L153 304 H200"],
  },
  portraitRight: {
    file: "projects-right", width: 286, height: 648, className: "portraitRight",
    sizes: "(max-width: 767px) 82px, (min-width: 1400px) 125px, 1px",
    routes: ["M252.5 630 V350 L196.5 295 V269 L183.5 256 V196 L272 106", "M123 468.5 H196 L235 430 V346 L168.5 283 V212", "M22 419 H59 L82 396 H164 L173 387 V336 L124 287 V215 L217 122"],
  },
} as const;

// One controller in AboutCircuits owns signals in both decorative layers.
export function AboutCircuitBackdrop() {
  return <div className={styles.sceneCircuits} aria-hidden="true">{(["upperLeft", "upperRight", "lowerLeft"] as const).map(motif => <AboutCircuit key={motif} motif={motif} />)}</div>;
}

export function AboutCircuit({ motif }: { motif: keyof typeof motifs }) {
  const asset = motifs[motif];
  return (
    <div className={`${styles.brass} ${styles[asset.className]}`} data-about-circuit={motif} aria-hidden="true">
      <Image src={`/images/tech-brass/${asset.file} (4).webp`} alt="" width={asset.width} height={asset.height} sizes={asset.sizes} />
      <svg className={styles.signal} viewBox={`0 0 ${asset.width} ${asset.height}`} fill="none" focusable="false">
        <path pathLength="1" />
      </svg>
    </div>
  );
}

export function AboutCircuits() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = root.current?.closest(".about-scene");
    if (!section || !window.IntersectionObserver || !window.ResizeObserver || !Element.prototype.animate) return;
    const assets = Array.from(section.querySelectorAll<HTMLElement>("[data-about-circuit]"));
    const tracks = assets.flatMap(asset => {
      const path = asset.querySelector("path")!;
      return motifs[asset.dataset.aboutCircuit as keyof typeof motifs].routes.map(route => {
        const geometry = document.createElementNS("http://www.w3.org/2000/svg", "path");
        geometry.setAttribute("d", route);
        const length = geometry.getTotalLength();
        const points = Array.from({ length: 17 }, (_, index) => geometry.getPointAtLength(length * index / 16));
        return { asset, path, route, length, points };
      });
    });
    type Candidate = { track: (typeof tracks)[number]; start: number; end: number };
    const visible = new Set<HTMLElement>();
    const nextPanel = document.querySelector(".panel-contact");
    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    let timer: ReturnType<typeof setTimeout> | undefined;
    let scrollTimer: ReturnType<typeof setTimeout> | undefined;
    let pulse: Animation | undefined;
    let active: (Candidate & { dash: number }) | undefined;
    const pickTrack = createCircuitPicker<(typeof tracks)[number]>();

    function exposed(point: DOMPoint) {
      if (point.x < 2 || point.y < 2 || point.x >= innerWidth - 2 || point.y >= innerHeight - 2) return false;
      const hit = document.elementFromPoint(point.x, point.y);
      return Boolean(hit?.closest(".panel-profile") && !hit.closest(".about-copy, .about-portrait, #parcours"));
    }
    function eligible(): Candidate[] {
      if (document.hidden || !motion.matches) return [];
      return tracks.flatMap(track => {
        if (!track.asset.getClientRects().length || !visible.has(track.asset) || !track.asset.querySelector("img")?.complete) return [];
        const matrix = track.path.getScreenCTM();
        if (!matrix) return [];
        let first = 0, bestFirst = 0, bestLast = -1;
        track.points.forEach((point, index) => {
          if (!exposed(point.matrixTransform(matrix))) first = index + 1;
          else if (index - first > bestLast - bestFirst) { bestFirst = first; bestLast = index; }
        });
        const start = bestFirst / 16, end = bestLast / 16;
        // Test the actual rails, including clipping, cards and the incoming panel.
        // A partially intersecting Contact panel must not hide all of Profile.
        return (end - start) * track.length * Math.hypot(matrix.a, matrix.b) >= 20 ? [{ track, start, end }] : [];
      });
    }
    function stop() {
      clearTimeout(timer);
      timer = undefined;
      pulse?.cancel();
      pulse = undefined;
      active = undefined;
    }
    function play() {
      timer = undefined;
      const candidates = eligible();
      if (!candidates.length) return;
      const chosen = pickTrack(candidates.map(candidate => candidate.track));
      const { track, start, end } = candidates.find(candidate => candidate.track === chosen)!;
      const path = track.path;
      const matrix = path.getScreenCTM();
      if (!matrix) return;
      const scale = Math.hypot(matrix.a, matrix.b);
      const dash = Math.min(0.25, 12 / (track.length * scale));
      active = { track, start, end, dash };
      path.setAttribute("d", track.route);
      // Keep the stroke ~2 screen pixels and the signal ~12px on every asset.
      // Inverse scaling preserves pathLength's dash calibration across viewBoxes.
      path.style.strokeWidth = String(2.1 / scale);
      path.style.strokeDasharray = `${dash} 1`;
      pulse = path.animate([
        { strokeDashoffset: String(dash - start), opacity: 0, offset: 0 },
        { opacity: 1, offset: 0.15 },
        { opacity: 1, offset: 0.8 },
        { strokeDashoffset: String(-end), opacity: 0, offset: 1 },
      ], { duration: 1600 + Math.random() * 400, easing: "linear" });
      pulse.onfinish = () => { pulse = undefined; active = undefined; sync(); };
    }
    function sync() {
      const candidates = eligible();
      if (!candidates.length) { stop(); return; }
      if (active && !candidates.some(candidate => candidate.track === active!.track && candidate.start <= active!.start && candidate.end >= active!.end)) stop();
      if (timer === undefined && !pulse) timer = setTimeout(play, 700 + Math.random() * 2000);
    }
    function onScroll() {
      if (!motion.matches || document.hidden) return;
      if (pulse && active) {
        const matrix = active.track.path.getScreenCTM();
        const progress = Number(pulse.currentTime) / Number(pulse.effect!.getTiming().duration);
        const position = Math.max(0, Math.min(1, active.start - active.dash / 2 + progress * (active.end - active.start + active.dash)));
        const point = active.track.path.getPointAtLength(active.track.length * position);
        if (!matrix || !exposed(point.matrixTransform(matrix))) stop();
      }
      clearTimeout(scrollTimer);
      scrollTimer = setTimeout(sync, 150);
    }

    const visibility = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.target === nextPanel) continue;
        if (entry.intersectionRatio >= 0.1) visible.add(entry.target as HTMLElement);
        else visible.delete(entry.target as HTMLElement);
      }
      sync();
    }, { threshold: [0, 0.001, 0.1] });
    assets.forEach(asset => visibility.observe(asset));
    // Recheck exposure when the successor enters; hit testing owns occlusion.
    if (nextPanel) visibility.observe(nextPanel);
    // Image decode and accordion reflow can expose rails without a scroll or
    // an intersection threshold crossing. Re-evaluate their screen geometry.
    const resize = new ResizeObserver(sync);
    assets.forEach(asset => resize.observe(asset));
    resize.observe(section);
    section.addEventListener("load", sync, true);
    document.addEventListener("visibilitychange", sync);
    document.addEventListener("focusin", sync);
    motion.addEventListener("change", sync);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", sync);
    return () => {
      stop();
      clearTimeout(scrollTimer);
      visibility.disconnect();
      resize.disconnect();
      section?.removeEventListener("load", sync, true);
      document.removeEventListener("visibilitychange", sync);
      document.removeEventListener("focusin", sync);
      motion.removeEventListener("change", sync);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", sync);
    };
  }, []);

  return <div ref={root} className={styles.circuits} aria-hidden="true">{(["portraitLeft", "portraitRight"] as const).map(motif => <AboutCircuit key={motif} motif={motif} />)}</div>;
}
