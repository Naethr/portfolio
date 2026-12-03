'use client';

import Image from "next/image";
import { createCircuitPicker } from "./circuit-selection";
import { useEffect, useRef } from "react";

// Paths use source-image pixels so the signal stays on its brass rail at any size.
const motifs = [
  { id: "left", file: "skills-corner-left", width: 412, height: 421,
    sizes: "(min-width: 1680px) 210px, (min-width: 1100px) 11vw, 1px",
    routes: ["M140 177 H319", "M274 125 H383", "M38 401 V276 L134 177 H319"] },
  { id: "right", file: "skills-corner-right", width: 437, height: 377,
    sizes: "(max-width: 1099px) 120px, 240px",
    routes: ["M30 18 H157 L200 59 H355 L386 90", "M177 18 L204 45 H373 L417 88 V245"] },
  { id: "diagonal", file: "about-diagonal", width: 323, height: 402,
    sizes: "(min-width: 1680px) 180px, (min-width: 1100px) 11vw, 1px",
    routes: ["M59 325 L123 258 V217 L243 96 V43 L269 16 H308", "M40 378 L56 361 H83 L100 344 V309 L245 163 V117"] },
  { id: "traces", file: "timeline-traces", width: 586, height: 175,
    sizes: "(max-width: 767px) 160px, 260px",
    routes: ["M232 90.5 H324 L376 40 H559", "M265 118.5 H450", "M63 160 H174 L231 102 H343 L388 56 H461"] },
] as const;

export function StackCircuits() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = root.current;
    const section = element?.closest(".constellation-section");
    if (!element || !section || !window.IntersectionObserver || !window.ResizeObserver || !Element.prototype.animate) return;
    const panel = section.closest(".panel-skills") ?? section;
    const nextPanel = panel.parentElement?.querySelector(":scope > .panel-profile");
    const assets = Array.from(element.querySelectorAll<HTMLElement>("[data-stack-circuit]")).filter(asset => asset.querySelector("path"));
    const tracks = assets.flatMap(asset => {
      const motif = motifs.find(motif => motif.id === asset.dataset.stackCircuit)!;
      return motif.routes.map(route => {
        const geometry = document.createElementNS("http://www.w3.org/2000/svg", "path");
        geometry.setAttribute("d", route);
        const length = geometry.getTotalLength();
        return { asset, route, length, points: Array.from({ length: 17 }, (_, index) => geometry.getPointAtLength(length * index / 16)), path: asset.querySelector("path")! };
      });
    });
    type Candidate = { track: (typeof tracks)[number]; start: number; end: number };
    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    const visible = new Set<Element>();
    let panelVisible = false;
    const pickTrack = createCircuitPicker<(typeof tracks)[number]>();
    let timer: ReturnType<typeof setTimeout> | undefined;
    let pulse: Animation | undefined;
    let active: Candidate | undefined;

    function eligible(): Candidate[] {
      if (!motion.matches || document.hidden || !panelVisible) return [];
      return tracks.flatMap(track => {
        if (!track.asset.getClientRects().length || !visible.has(track.asset) || !track.asset.querySelector("img")?.complete) return [];
        const matrix = track.path.getScreenCTM();
        if (!matrix) return [];
        let first = 0, bestFirst = 0, bestLast = -1;
        track.points.forEach((source, index) => {
          const point = source.matrixTransform(matrix);
          const inside = point.x >= 2 && point.x < innerWidth - 2 && point.y >= 2 && point.y < innerHeight - 2;
          const hit = inside ? document.elementFromPoint(point.x, point.y) : null;
          const exposed = hit && panel.contains(hit) && !hit.closest(".constellation-title, .constellation-intro, .constellation-group-label, .constellation-node, .constellation-category-choice");
          if (!exposed) first = index + 1;
          else if (index - first > bestLast - bestFirst) { bestFirst = first; bestLast = index; }
        });
        const start = bestFirst / 16, end = bestLast / 16;
        // Like Projects, keep only the exposed portion of a clipped perimeter rail.
        return (end - start) * track.length * Math.hypot(matrix.a, matrix.b) >= 20 ? [{ track, start, end }] : [];
      });
    }
    function stillExposed(candidates: Candidate[]) {
      return !active || candidates.some(candidate => candidate.track === active!.track && candidate.start <= active!.start && candidate.end >= active!.end);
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
      const matrix = track.path.getScreenCTM();
      if (!matrix) return;
      active = { track, start, end };
      const scale = Math.hypot(matrix.a, matrix.b);
      const dash = Math.min(0.25, 12 / (track.length * scale));
      track.path.setAttribute("d", track.route);
      track.path.style.strokeWidth = String(2 / scale);
      track.path.style.strokeDasharray = `${dash} 1`;
      pulse = track.path.animate([
        { strokeDashoffset: String(dash - start), opacity: 0, offset: 0 },
        { opacity: 0.85, offset: 0.15 },
        { opacity: 0.85, offset: 0.8 },
        { strokeDashoffset: String(-end), opacity: 0, offset: 1 },
      ], { duration: 1800 + Math.random() * 500, easing: "linear" });
      pulse.onfinish = () => { pulse = undefined; active = undefined; sync(); };
    }
    function sync() {
      const candidates = eligible();
      if (!candidates.length) { stop(); return; }
      if (!stillExposed(candidates)) stop();
      if (timer === undefined && !pulse) timer = setTimeout(play, 800 + Math.random() * 1900);
    }

    let scrollTimer: ReturnType<typeof setTimeout> | undefined;
    function onScroll() {
      if (!motion.matches || document.hidden) return;
      if (active && !stillExposed(eligible())) stop();
      clearTimeout(scrollTimer);
      scrollTimer = setTimeout(sync, 150);
    }

    // A short mobile section can share the viewport with the next panel.
    // Rail hit testing owns actual occlusion, rather than stopping both motifs
    // as soon as the successor is visible anywhere on screen.
    const visibility = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.target === panel) panelVisible = entry.isIntersecting;
        else if (entry.target === nextPanel) continue;
        else if (entry.intersectionRatio >= 0.1) visible.add(entry.target);
        else visible.delete(entry.target);
      }
      sync();
    }, { threshold: [0, 0.001, 0.1] });
    visibility.observe(panel);
    if (nextPanel) visibility.observe(nextPanel);
    assets.forEach(asset => visibility.observe(asset));
    const resize = new ResizeObserver(sync);
    resize.observe(panel);
    assets.forEach(asset => resize.observe(asset));
    const images = assets.flatMap(asset => Array.from(asset.querySelectorAll("img")));
    images.forEach(image => image.addEventListener("load", sync));
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("visibilitychange", sync);
    document.addEventListener("focusin", sync);
    motion.addEventListener("change", sync);
    return () => {
      stop();
      clearTimeout(scrollTimer);
      window.removeEventListener("scroll", onScroll);
      visibility.disconnect();
      resize.disconnect();
      images.forEach(image => image.removeEventListener("load", sync));
      document.removeEventListener("visibilitychange", sync);
      document.removeEventListener("focusin", sync);
      motion.removeEventListener("change", sync);
    };
  }, []);

  return (
    <div ref={root} className="constellation-circuits" aria-hidden="true">
      {motifs.map(motif => (
        <div key={motif.id} className={`constellation-circuit constellation-circuit-${motif.id}`} data-stack-circuit={motif.id}>
          <Image src={`/images/tech-brass/${motif.file} (4).webp`} alt="" width={motif.width} height={motif.height} sizes={motif.sizes} />
          {motif.routes.length > 0 && <svg className="constellation-circuit-signal" viewBox={`0 0 ${motif.width} ${motif.height}`} fill="none" focusable="false"><path pathLength="1" /></svg>}
        </div>
      ))}
    </div>
  );
}
