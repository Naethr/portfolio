"use client";

import { useEffect, useRef, type KeyboardEvent } from "react";
import Image from "next/image";
import { ArrowUpRight, GitBranch, X } from "@phosphor-icons/react";
import { siRubyonrails, siReact, siNextdotjs, siTypescript, siTailwindcss, siPostgresql, siJavascript, siExpress, siVite, siStimulus, type SimpleIcon } from "simple-icons";

import type { Project } from "@/data/portfolio";
import type { Language, PortfolioTranslations } from "@/data/translations";

type ProjectCardProps = {
  project: Project;
  copy: PortfolioTranslations["projectShowcase"];
  language: Language;
};

// Keep keyboard focus inside the top-layer dialog, including at its boundaries.
function containDialogFocus(event: KeyboardEvent<HTMLDialogElement>) {
  if (event.key !== "Tab") return;
  const controls = Array.from(event.currentTarget.querySelectorAll<HTMLElement>("button:not(:disabled), a[href], [tabindex='0']"));
  const first = controls[0];
  const last = controls.at(-1);
  if (!first || !last) return;
  if (event.shiftKey ? document.activeElement === first || document.activeElement === event.currentTarget : document.activeElement === last) {
    event.preventDefault();
    (event.shiftKey ? last : first).focus();
  }
}

function ProjectVisual({ project }: { project: Project }) {
  return (
    <div className={`project-visual project-visual-${project.placeholder ?? "portfolio"}`}>
      <div aria-hidden="true" className="project-visual-art">
        <div className="project-portfolio-mark"><span /><span /></div>
      </div>
      <span className="project-visual-name">{project.name}</span>
    </div>
  );
}

function ProjectScreenshot({ project, screenshot, copy, language }: ProjectCardProps & { screenshot: NonNullable<Project["screenshot"]> }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeTimer = useRef<number | null>(null);

  useEffect(() => () => {
    if (closeTimer.current !== null) window.clearTimeout(closeTimer.current);
  }, []);

  function closeDialog() {
    const dialog = dialogRef.current;
    if (!dialog?.open || closeTimer.current !== null) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      dialog.close();
      return;
    }
    dialog.classList.add("project-lightbox-closing");
    closeTimer.current = window.setTimeout(() => {
      dialog.close();
      dialog.classList.remove("project-lightbox-closing");
      closeTimer.current = null;
    }, 160);
  }

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        aria-label={`${copy.openScreenshotLabel} : ${project.name}`}
        aria-haspopup="dialog"
        className="project-media project-media-link relative block w-full overflow-hidden border-0 p-0"
        onPointerDown={event => { if (event.button === 0) event.preventDefault(); }}
        onClick={() => {
          dialogRef.current?.showModal();
          dialogRef.current?.focus();
        }}
      >
        <Image
          src={screenshot.src}
          alt={screenshot.alt[language]}
          width={screenshot.width}
          height={screenshot.height}
          sizes="(min-width: 1280px) 596px, (min-width: 768px) 46vw, calc(100vw - 5.5rem)"
          className="project-media-image"
        />
      </button>
      <dialog
        ref={dialogRef}
        tabIndex={-1}
        aria-label={`${copy.screenshotDialogLabel} : ${project.name}`}
        className="project-lightbox"
        onCancel={(event) => { event.preventDefault(); closeDialog(); }}
        onClose={() => {
          if (closeTimer.current !== null) window.clearTimeout(closeTimer.current);
          closeTimer.current = null;
          dialogRef.current?.classList.remove("project-lightbox-closing");
          triggerRef.current?.focus({ preventScroll: true });
        }}
        onKeyDown={containDialogFocus}
        onClick={closeDialog}
      >
        <button type="button" className="project-dialog-close project-lightbox-close" aria-label={copy.closeScreenshotLabel} onClick={event => { event.stopPropagation(); closeDialog(); }}><X size={22} aria-hidden="true" /></button>
        <div className="project-lightbox-panel">
          <Image
            src={screenshot.src}
            alt={screenshot.alt[language]}
            width={screenshot.width}
            height={screenshot.height}
            sizes="(min-width: 1200px) 90vw, 100vw"
            className="project-lightbox-image"
            style={{ width: `min(calc(100vw - 2rem), calc((100dvh - 2rem) * ${screenshot.width / screenshot.height}), ${screenshot.width}px)` }}
          />
        </div>
      </dialog>
    </>
  );
}

export function ProjectCard({ project, copy, language }: ProjectCardProps) {
  const titleId = `project-${project.slug}-title`;

  return (
    <article
      aria-labelledby={titleId}
      className="project-card reveal-item group relative flex min-w-0 flex-col overflow-hidden border"
    >
      <span aria-hidden="true" className="project-card-corner" />
      {project.screenshot ? (
        <ProjectScreenshot project={project} screenshot={project.screenshot} copy={copy} language={language} />
      ) : (
        <div className="project-media relative overflow-hidden"><ProjectVisual project={project} /></div>
      )}
      <div className="project-card-body flex flex-1 flex-col px-5 pb-5 pt-5 sm:px-6 sm:pb-6">
        <div className="flex flex-col items-start gap-3">
          <h4 id={titleId} className="project-card-title text-[clamp(1.7rem,2.2vw,2.05rem)] leading-[1.12]">
            {project.name}
          </h4>
          <span className="project-category rounded-full border px-2.5 py-1 text-[0.66rem] font-medium leading-tight">
            {project.category[language]}
          </span>
        </div>
        <p className="project-description mt-4 text-sm leading-[1.65]">{project.description[language]}</p>
        <ProjectTechnologies project={project} copy={copy} />
        <div className="project-card-actions mt-auto flex flex-wrap items-center gap-2 pt-6">
          <ProjectDetails project={project} copy={copy} language={language} />
          <ProjectLinks project={project} copy={copy} />
        </div>
      </div>
    </article>
  );
}


const technologyIcons: Record<string, SimpleIcon> = {
  "Ruby on Rails": siRubyonrails, React: siReact, "Next.js": siNextdotjs,
  TypeScript: siTypescript, "Tailwind CSS": siTailwindcss, PostgreSQL: siPostgresql,
  JavaScript: siJavascript, "Express.js": siExpress, Vite: siVite, Stimulus: siStimulus,
};

function ProjectTechnologies({ project, copy }: Pick<ProjectCardProps, "project" | "copy">) {
  return <ul className="project-technologies mt-5 flex flex-wrap gap-2" aria-label={copy.technologyLabel}>
    {project.technologies.map(technology => {
      const icon = technologyIcons[technology];
      return <li key={technology} className="project-tech inline-flex items-center gap-2 rounded border px-2.5 py-1.5 text-xs leading-tight">
        {icon && <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false"><path d={icon.path} /></svg>}
        {technology}
      </li>;
    })}
  </ul>;
}

function ProjectLinks({ project, copy }: Pick<ProjectCardProps, "project" | "copy">) {
  return (project.liveUrl || project.githubUrl || project.comingSoon) ? (
          <div className="project-links flex flex-wrap gap-2">
            {project.liveUrl && (
              <a className="project-action inline-flex min-h-11 items-center gap-2 rounded-[0.2rem] border px-3.5 py-2 text-xs font-semibold" href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                {copy.liveLinkLabel}<ArrowUpRight aria-hidden="true" size={16} />
              </a>
            )}
            {project.githubUrl && (
              <a className="project-action inline-flex min-h-11 items-center gap-2 rounded-[0.2rem] border px-3.5 py-2 text-xs font-semibold" href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                {copy.codeLinkLabel}<GitBranch aria-hidden="true" size={16} />
              </a>
            )}
            {project.comingSoon && (
              <button type="button" disabled className="project-action project-action-unavailable inline-flex min-h-11 items-center gap-2 rounded-[0.2rem] border px-3.5 py-2 text-xs font-semibold">
                {copy.comingSoonLabel}
              </button>
            )}
          </div>
  ) : null;
}

// Defer pointer focus to showModal: focusing a trigger first can release sticky
// panels between pointerdown and click when switching from keyboard navigation.
function ProjectDetails({ project, copy, language }: ProjectCardProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const titleId = `project-${project.slug}-details`;
  return <>
    <button ref={trigger} type="button" className="project-action project-details-trigger inline-flex min-h-11 items-center gap-2 rounded border px-3.5 py-2 text-xs font-semibold" aria-haspopup="dialog" aria-label={`${copy.detailsLabel} : ${project.name}`} onPointerDown={event => { if (event.button === 0) event.preventDefault(); }} onClick={() => dialog.current?.showModal()}>
      {copy.detailsLabel}<ArrowUpRight size={16} aria-hidden="true" />
    </button>
    <dialog ref={dialog} onKeyDown={containDialogFocus} className="project-detail-dialog" aria-labelledby={titleId} onClose={() => trigger.current?.focus({ preventScroll: true })} onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
      <div className="project-detail-panel">
        <div className="project-detail-header">
          <h2 id={titleId} className="project-card-title">{project.name}</h2>
          <button type="button" className="project-dialog-close" aria-label={copy.closeDetailsLabel} onClick={() => dialog.current?.close()}><X size={22} aria-hidden="true" /></button>
        </div>
        {project.screenshot && <Image src={project.screenshot.src} alt={project.screenshot.alt[language]} width={project.screenshot.width} height={project.screenshot.height} sizes="(min-width: 900px) 800px, 94vw" className="project-detail-image" />}
        <div className="project-detail-body">
          <p className="project-detail-category">{project.category[language]}</p>
          <p className="project-description">{(project.details ?? project.description)[language]}</p>
          <ProjectTechnologies project={project} copy={copy} />
          <div className="mt-6"><ProjectLinks project={project} copy={copy} /></div>
        </div>
      </div>
    </dialog>
  </>;
}
