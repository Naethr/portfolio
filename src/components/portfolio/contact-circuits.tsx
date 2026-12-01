"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import styles from "./contact-section.module.css";

// Verified routes from the existing circuit assets, in original image pixels.
// This controller is local to Contact; the other sections keep their own lifecycle.
const motifs = {
  upperTrace: {
    file: "timeline-traces", width: 586, height: 175,
    sizes: "(max-width: 767px) 230px, (max-width: 1400px) 30vw, 420px",
    routes: ["M232 90.5 H324 L376 40 H559", "M265 118.5 H450"],
  },
  rightRail: {
    file: "projects-right", width: 286, height: 648,
    sizes: "(max-width: 767px) 1px, (max-width: 1416px) 12vw, 170px",
    routes: ["M252.5 620 V355", "M168.5 216 V280"],
  },
} as const;

export function ContactCircuits() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = root.current?.closest("#contact");
    if (!section || !window.IntersectionObserver || !window.ResizeObserver || !Element.prototype.animate) return;
    const assets = Array.from(section.querySelectorAll<HTMLElement>("[data-contact-circuit]"));
    const tracks = assets.flatMap(asset => {
      const path = asset.querySelector("path")!;
      return motifs[asset.dataset.contactCircuit as keyof typeof motifs].routes.map(route => {
        const geometry = document.createElementNS("http://www.w3.org/2000/svg", "path");
        geometry.setAttribute("d", route);
        const length = geometry.getTotalLength();
        const points = Array.from({ length: 17 }, (_, index) => geometry.getPointAtLength(length * index / 16));
        return { asset, path, route, length, points };
      });
    });
    type Candidate = { track: (typeof tracks)[number]; start: number; end: number };
    const visible = new Set<HTMLElement>();
    const motion = window.matchMedia("(min-width: 768px) and (prefers-reduced-motion: no-preference)");
    let timer: ReturnType<typeof setTimeout> | undefined;
    let scrollTimer: ReturnType<typeof setTimeout> | undefined;
    let pulse: Animation | undefined;
    let active: (Candidate & { dash: number }) | undefined;
    let lastIndex = -1;

    function exposed(point: DOMPoint) {
      if (point.x < 2 || point.y < 2 || point.x >= innerWidth - 2 || point.y >= innerHeight - 2) return false;
      const hit = document.elementFromPoint(point.x, point.y);
      return Boolean(hit?.closest(".panel-contact") && !hit.closest("[data-contact-editorial], [data-contact-card], footer"));
    }
    function eligible(): Candidate[] {
      if (document.hidden || !motion.matches) return [];
      return tracks.flatMap(track => {
        if (!visible.has(track.asset) || !track.asset.querySelector("img")?.complete) return [];
        const matrix = track.path.getScreenCTM();
        if (!matrix) return [];
        let first = 0, bestFirst = 0, bestLast = -1;
        track.points.forEach((point, index) => {
          if (!exposed(point.matrixTransform(matrix))) first = index + 1;
          else if (index - first > bestLast - bestFirst) { bestFirst = first; bestLast = index; }
        });
        const start = bestFirst / 16, end = bestLast / 16;
        // Only animate rail segments visible outside the editorial copy and card.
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
      // Rotate through visible motifs: a single signal at a time across the section.
      const asset = candidates.find(candidate => assets.indexOf(candidate.track.asset) > lastIndex)?.track.asset ?? candidates[0].track.asset;
      lastIndex = assets.indexOf(asset);
      const routes = candidates.filter(candidate => candidate.track.asset === asset);
      const { track, start, end } = routes[Math.floor(Math.random() * routes.length)];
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
      if (timer === undefined && !pulse) timer = setTimeout(play, 1800 + Math.random() * 2600);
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
        if (entry.intersectionRatio >= 0.1) visible.add(entry.target as HTMLElement);
        else visible.delete(entry.target as HTMLElement);
      }
      sync();
    }, { threshold: [0, 0.001, 0.1] });
    assets.forEach(asset => visibility.observe(asset));
    // Recheck after image loading or FR/EN reflow, without a per-frame loop.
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

  return (
    <div ref={root} className={styles.circuits} aria-hidden="true">
      {(Object.keys(motifs) as (keyof typeof motifs)[]).map(name => {
        const asset = motifs[name];
        return (
          <div key={name} className={`${styles.brass} ${styles[name]}`} data-contact-circuit={name}>
            <Image src={`/images/tech-brass/${asset.file} (4).webp`} alt="" width={asset.width} height={asset.height} sizes={asset.sizes} />
            <svg className={styles.signal} viewBox={`0 0 ${asset.width} ${asset.height}`} fill="none" focusable="false">
              <path pathLength="1" />
            </svg>
          </div>
        );
      })}
    </div>
  );
}
