'use client';

import Image from "next/image";
import { useEffect, useRef } from "react";

// Paths use source-image pixels so the signal stays on its brass rail at any size.
const motifs = [
  { id: "left", file: "skills-corner-left", width: 412, height: 421,
    sizes: "(min-width: 1680px) 210px, (min-width: 1100px) 11vw, 1px",
    routes: ["M140 177 H319", "M274 125 H383"] },
  { id: "right", file: "skills-corner-right", width: 437, height: 377,
    sizes: "(max-width: 767px) 96px, (max-width: 1099px) 120px, 240px",
    routes: ["M30 18 H157 L200 59 H355 L386 90"] },
  { id: "arc", file: "timeline-arc", width: 323, height: 290,
    sizes: "(min-width: 1680px) 180px, (min-width: 1100px) 11vw, 1px", routes: [] },
  { id: "traces", file: "timeline-traces", width: 586, height: 175,
    sizes: "(max-width: 767px) 160px, 260px",
    routes: ["M232 90.5 H324 L376 40 H559", "M265 118.5 H450"] },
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
        return { asset, route, length, midpoint: geometry.getPointAtLength(length / 2), path: asset.querySelector("path")!, index: motifs.indexOf(motif) };
      });
    });
    const motion = window.matchMedia("(min-width: 768px) and (prefers-reduced-motion: no-preference)");
    const visible = new Set<Element>();
    let panelVisible = false, covered = false, lastIndex = -1;
    let timer: ReturnType<typeof setTimeout> | undefined;
    let pulse: Animation | undefined;
    let active: (typeof tracks)[number] | undefined;

    function eligible() {
      if (!motion.matches || document.hidden || !panelVisible || covered) return [];
      return tracks.filter(track => {
        if (!visible.has(track.asset) || !track.asset.querySelector("img")?.complete) return false;
        const matrix = track.path.getScreenCTM();
        if (!matrix) return false;
        const point = track.midpoint.matrixTransform(matrix);
        if (point.x < 2 || point.x >= innerWidth - 2 || point.y < 2 || point.y >= innerHeight - 2) return false;
        const hit = document.elementFromPoint(point.x, point.y);
        return hit && panel.contains(hit) && !hit.closest(".constellation-title, .constellation-intro, .constellation-group-label, .constellation-node, .constellation-category-choice");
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
      const index = candidates.find(track => track.index > lastIndex)?.index ?? candidates[0].index;
      const routes = candidates.filter(track => track.index === index);
      const track = routes[Math.floor(Math.random() * routes.length)];
      const matrix = track.path.getScreenCTM();
      if (!matrix) return;
      lastIndex = index;
      active = track;
      const scale = Math.hypot(matrix.a, matrix.b);
      const dash = Math.min(0.25, 12 / (track.length * scale));
      track.path.setAttribute("d", track.route);
      track.path.style.strokeWidth = String(2 / scale);
      track.path.style.strokeDasharray = `${dash} 1`;
      pulse = track.path.animate([
        { strokeDashoffset: String(dash), opacity: 0, offset: 0 },
        { opacity: 0.85, offset: 0.15 },
        { opacity: 0.85, offset: 0.8 },
        { strokeDashoffset: "-1", opacity: 0, offset: 1 },
      ], { duration: 1800 + Math.random() * 500, easing: "linear" });
      pulse.onfinish = () => { pulse = undefined; active = undefined; sync(); };
    }
    function sync() {
      const candidates = eligible();
      if (!candidates.length) { stop(); return; }
      if (active && !candidates.includes(active)) stop();
      if (timer === undefined && !pulse) timer = setTimeout(play, 4500 + Math.random() * 4500);
    }

    // As in the Hero, pause when the incoming opaque panel starts covering us.
    // Asset observation also prevents signals on motifs outside the viewport.
    const visibility = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.target === panel) panelVisible = entry.isIntersecting;
        else if (entry.target === nextPanel) covered = entry.isIntersecting && entry.intersectionRect.height > 1;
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
    document.addEventListener("visibilitychange", sync);
    document.addEventListener("focusin", sync);
    motion.addEventListener("change", sync);
    return () => {
      stop();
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
