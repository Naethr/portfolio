"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "@phosphor-icons/react";
import { projectCollections, type Project } from "@/data/portfolio";
import type { Language, PortfolioTranslations } from "@/data/translations";
import { ProjectCard } from "./project-showcase";

type Props = {
  projects: Project[];
  copy: PortfolioTranslations["projectShowcase"];
  language: Language;
};

function ProjectCollection({ collection, index, projects, copy, language }: Props & {
  collection: (typeof projectCollections)[number];
  index: number;
}) {
  const viewport = useRef<HTMLDivElement>(null);
  const [navigation, setNavigation] = useState({ overflow: false, previous: false, next: false, first: 1, last: 1 });
  const id = `projects-${collection.id}`;

  useEffect(() => {
    const element = viewport.current;
    if (!element) return;
    function measure() {
      const element = viewport.current!;
      const cards = Array.from(element.children) as HTMLElement[];
      const viewportRect = element.getBoundingClientRect();
      const visible = cards.flatMap((card, index) => {
        const rect = card.getBoundingClientRect();
        return Math.min(rect.right, viewportRect.right) - Math.max(rect.left, viewportRect.left) > rect.width / 2 ? [index + 1] : [];
      });
      const remaining = element.scrollWidth - element.clientWidth - element.scrollLeft;
      const next = {
        overflow: element.scrollWidth > element.clientWidth + 2,
        previous: element.scrollLeft > 2,
        next: remaining > 2,
        first: visible[0] ?? 1,
        last: visible.at(-1) ?? 1,
      };
      setNavigation(current => Object.keys(next).every(key => current[key as keyof typeof current] === next[key as keyof typeof next]) ? current : next);
    }
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    for (const card of element.children) observer.observe(card);
    element.addEventListener("scroll", measure, { passive: true });
    return () => { observer.disconnect(); element.removeEventListener("scroll", measure); };
  }, [projects.length]);

  function navigate(direction: number | "start" | "end") {
    const element = viewport.current;
    if (!element) return;
    const card = element.firstElementChild as HTMLElement | null;
    const step = (card?.offsetWidth ?? element.clientWidth) + parseFloat(getComputedStyle(element).columnGap || "0");
    const left = direction === "start" ? 0 : direction === "end" ? element.scrollWidth : element.scrollLeft + direction * step;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    element.scrollTo({ left, behavior: reducedMotion ? "instant" : "smooth" });
  }

  return (
    <section className="project-collection" data-peek={projects.length > 2} aria-labelledby={`${id}-title`}>
      <div className="project-collection-header reveal-item">
        <div className="project-collection-heading">
          <span className="project-collection-index" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
          <h3 id={`${id}-title`}>{collection.title[language]}</h3>
          <span className="project-collection-count" aria-hidden="true">{String(projects.length).padStart(2, "0")}</span>
        </div>
        {navigation.overflow && (
          <div className="project-navigation">
            <div className="project-navigation-status">
              <span className="project-navigation-position" aria-live="polite" aria-atomic="true">{navigation.first === navigation.last ? navigation.first : `${navigation.first}–${navigation.last}`} / {projects.length}</span>
              <span className="project-navigation-progress" aria-hidden="true">
                {projects.map((project, index) => <span key={project.slug} data-visible={index + 1 >= navigation.first && index + 1 <= navigation.last} />)}
              </span>
            </div>
            <button type="button" aria-label={`${copy.previousLabel} · ${collection.title[language]}`} aria-controls={id} aria-disabled={!navigation.previous} onClick={() => navigation.previous && navigate(-1)}><ArrowLeft size={20} aria-hidden="true" /></button>
            <button type="button" className="project-navigation-next" aria-label={`${copy.nextLabel} · ${collection.title[language]}`} aria-controls={id} aria-disabled={!navigation.next} onClick={() => navigation.next && navigate(1)}><ArrowRight size={20} aria-hidden="true" /></button>
          </div>
        )}
      </div>
      <p id={`${id}-hint`} className="sr-only">{copy.collectionHint}</p>
      <div
        ref={viewport}
        id={id}
        className="project-collection-track"
        role="region"
        aria-labelledby={`${id}-title`}
        aria-describedby={navigation.overflow ? `${id}-hint` : undefined}
        tabIndex={navigation.overflow ? 0 : undefined}
        onKeyDown={event => {
          if (event.target !== event.currentTarget || event.altKey || event.ctrlKey || event.metaKey) return;
          const direction = { ArrowLeft: -1, ArrowRight: 1, Home: "start", End: "end" }[event.key];
          if (direction !== undefined) {
            event.preventDefault();
            navigate(direction as number | "start" | "end");
          }
        }}
      >
        {projects.map(project => <ProjectCard key={project.slug} project={project} copy={copy} language={language} />)}
      </div>
    </section>
  );
}

export function ProjectCollections(props: Props) {
  return <div className="project-collections">{projectCollections.map((collection, index) => {
    const projects = props.projects.filter(project => project.collection === collection.id);
    return projects.length ? <ProjectCollection key={collection.id} {...props} collection={collection} index={index} projects={projects} /> : null;
  })}</div>;
}
