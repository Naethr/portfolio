'use client';

import { useEffect, useRef, type ReactNode } from "react";

/** Native sticky positioning owns the entire transition, including reverse scroll. */
export function StackedPanels({ children }: { children: ReactNode }) {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const element = root.current;
    if (!element || !window.ResizeObserver || !window.IntersectionObserver) return;
    const panels = Array.from(element.querySelectorAll<HTMLElement>(":scope > .stacked-panel"));
    const markers = Array.from(element.querySelectorAll<HTMLElement>(":scope > .panel-marker"));
    let coverage: IntersectionObserver | undefined;
    let observedMargin = "";

    function observeCoverage() {
      // This region is ABOVE the viewport. Unlike observing a tiny marker inside
      // the viewport, it also detects fast scrolls and anchors that skip a panel.
      // Markers are siblings in normal flow: sticky offsets never move them.
      const viewportHeight = document.documentElement.clientHeight;
      const margin = `${document.documentElement.scrollHeight + viewportHeight}px 0px -${viewportHeight}px 0px`;
      if (margin === observedMargin) return;
      observedMargin = margin;
      coverage?.disconnect();
      coverage = new IntersectionObserver((entries) => {
        for (const entry of entries) {
          const index = markers.indexOf(entry.target as HTMLElement);
          if (index > 0) {
            // Only release AFTER the next opaque panel reaches the screen top.
            // Releasing changes visual position, never document-flow geometry.
            // The timeline's existing observer can then pause it off screen.
            panels[index - 1].toggleAttribute("data-covered", entry.isIntersecting && entry.boundingClientRect.top <= 0);
          }
        }
      }, { rootMargin: margin, threshold: 0 });
      markers.slice(1).forEach((marker) => coverage!.observe(marker));
    }

    // One shared observer covers fonts, FR/EN, images and responsive reflow.
    const sizes = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const panel = entry.target as HTMLElement;
        const height = entry.borderBoxSize[0]?.blockSize ?? panel.offsetHeight;
        panel.style.setProperty("--panel-height", `${height}px`);
      }
      observeCoverage();
    });
    panels.forEach((panel) => {
      panel.style.setProperty("--panel-height", `${panel.getBoundingClientRect().height}px`);
      sizes.observe(panel);
    });
    element.dataset.stacking = "ready";
    observeCoverage();
    window.addEventListener("resize", observeCoverage);
    return () => {
      sizes.disconnect();
      coverage?.disconnect();
      window.removeEventListener("resize", observeCoverage);
      delete element.dataset.stacking;
      panels.forEach((panel) => {
        panel.removeAttribute("data-covered");
        panel.style.removeProperty("--panel-height");
      });
    };
  }, []);

  return <main ref={root} id="content" className="stacked-panels">{children}</main>;
}

export function Panel({ tone, children }: { tone: string; children: ReactNode }) {
  return (
    <>
      <span className="panel-marker" aria-hidden="true" />
      <div className={`stacked-panel panel-${tone}`}>{children}</div>
    </>
  );
}
