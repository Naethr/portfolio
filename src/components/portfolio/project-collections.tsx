"use client";

import { Fragment, useLayoutEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from "react";
import Image from "next/image";
import { ArrowUpRight } from "@phosphor-icons/react";
import { projectCollections, type Project } from "@/data/portfolio";
import type { Language, PortfolioTranslations } from "@/data/translations";
import { ProjectPresentation, ProjectVisual } from "./project-showcase";

type Props = {
  projects: Project[];
  copy: PortfolioTranslations["projectShowcase"];
  language: Language;
};

const compactQuery = "(max-width: 959px)";
function subscribeLayout(callback: () => void) {
  const query = window.matchMedia(compactQuery);
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
}

export function ProjectCollections({ projects, copy, language }: Props) {
  const compact = useSyncExternalStore(subscribeLayout, () => window.matchMedia(compactQuery).matches, () => false);
  const [selected, setSelected] = useState<string | null>("snipstack");
  const [lastSelected, setLastSelected] = useState("snipstack");
  const selectionAnchor = useRef<{ element: HTMLButtonElement; top: number } | null>(null);
  useLayoutEffect(() => {
    const anchor = selectionAnchor.current;
    selectionAnchor.current = null;
    if (!compact || !anchor) return;
    // Collapsing a previous presentation above the tapped entry must not send
    // that entry out of view. Preserve its screen position before the next paint.
    const displacement = anchor.element.getBoundingClientRect().top - anchor.top;
    if (Math.abs(displacement) > 1) window.scrollBy({ top: displacement, behavior: "instant" });
  }, [selected, compact]);
  const collections = projectCollections.map(collection => ({
    ...collection, projects: projects.filter(project => project.collection === collection.id),
  })).filter(collection => collection.projects.length);

  return (
    <div className="project-explorer reveal-item"
      style={{ "--index-rows": projects.length + collections.length } as CSSProperties}>
      {collections.map((collection, index) => (
        <Fragment key={collection.id}>
          <h3 className="project-index-heading" id={`projects-${collection.id}-title`}>
            <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
            {collection.title[language]}
          </h3>
          {collection.projects.map(project => {
            const active = (compact ? selected : selected ?? lastSelected) === project.slug;
            const thumbnail = project.thumbnail ?? project.screenshot;
            const id = `project-${project.slug}`;
            return <Fragment key={project.slug}>
              <button type="button" id={`${id}-select`} className="project-index-entry"
                data-active={active} aria-expanded={active}
                aria-controls={`${id}-presentation`}
                aria-labelledby={`${id}-name`} aria-describedby={`${id}-tagline`}
                onPointerDown={event => { if (event.button === 0) event.preventDefault(); }}
                onClick={(event) => {
                  if (compact) selectionAnchor.current = { element: event.currentTarget, top: event.currentTarget.getBoundingClientRect().top };
                  setSelected(compact && selected === project.slug ? null : project.slug);
                  setLastSelected(project.slug);
                }}
                onKeyDown={event => {
                  const controls = Array.from(event.currentTarget.parentElement!.querySelectorAll<HTMLButtonElement>(".project-index-entry"));
                  const current = controls.indexOf(event.currentTarget);
                  const target = { ArrowDown: (current + 1) % controls.length, ArrowUp: (current - 1 + controls.length) % controls.length, Home: 0, End: controls.length - 1 }[event.key];
                  if (target !== undefined) { event.preventDefault(); controls[target].focus(); }
                }}>
                <span className="project-index-thumbnail" aria-hidden="true">
                  {thumbnail ? <Image src={thumbnail.src} alt=""
                    width={thumbnail.width} height={thumbnail.height}
                    sizes="(min-width: 1200px) 104px, (min-width: 960px) 80px, (max-width: 359px) 72px, 88px" />
                    : <ProjectVisual project={project} />}
                </span>
                <span className="project-index-copy">
                  <span id={`${id}-name`} className="project-index-name">{project.name}</span>
                  <span id={`${id}-tagline`} className="project-index-tagline">{project.tagline[language]}</span>
                </span>
                <ArrowUpRight className="project-index-marker" size={18} aria-hidden="true" />
              </button>
              <div id={`${id}-presentation`} className="project-explorer-panel" data-active={active}
                role="region" aria-labelledby={`${id}-select`} inert={!active}>
                <ProjectPresentation project={project} copy={copy} language={language} />
              </div>
            </Fragment>;
          })}
        </Fragment>
      ))}
    </div>
  );
}
