'use client';

import Image from "next/image";
import type { ReactNode } from "react";
import { Panel, StackedPanels } from "./stacked-panels";
import { SiteFooter } from "./site-footer";

import {
  EnvelopeSimple,
} from "@phosphor-icons/react";
import type { Language, PortfolioTranslations } from "@/data/translations";

import { SectionReveal } from "../ui/section-reveal";
import { HeroSection } from "./hero-section";
import { ProjectCollections } from "./project-collections";
import { ProjectCircuits } from "./project-circuits";
import { StackConstellation } from "./stack-constellation";
import { TimelineSection } from "./timeline-section";

const aboutPhoto = {
  src: "/images/Portrait.png",
  alt: "Portrait de Théo",
};

function AboutIntro({ copy }: { copy: PortfolioTranslations["about"] }) {
  return (
    <div className="about-layout">
      <div className="about-copy">
        <h2 className="about-title reveal-item reveal-title font-display">
          <span className="reveal-title-content">{copy.title}</span>
        </h2>

        <div className="about-prose">
          {copy.paragraphs.map((paragraph) => (
            <p className="reveal-item" key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>

      <div className="about-portrait reveal-item">
        <Image
          src={aboutPhoto.src}
          alt={aboutPhoto.alt}
          fill
          sizes="(max-width: 767px) 144px, (max-width: 1023px) 192px, 256px"
          className="object-cover object-center"
        />
      </div>
    </div>
  );
}

function ProfileSection({
  aboutCopy,
  timelineCopy,
}: {
  aboutCopy: PortfolioTranslations["about"];
  timelineCopy: PortfolioTranslations["timeline"];
}) {
  return (
    <section
      id="profil"
      className="relative"
    >
      <div className="about-scene">
        <div aria-hidden="true" className="about-backdrop pointer-events-none">
          <Image src="/images/about/jade-cartography.webp" alt="" width={960} height={540} sizes="(max-width: 767px) 416px, (max-width: 1023px) 608px, (max-width: 1181px) 65vw, 768px" className="about-cartography" />
        </div>
        <SectionReveal><AboutIntro copy={aboutCopy} /></SectionReveal>
      </div>
      <SectionReveal>
        <TimelineSection copy={timelineCopy} />
      </SectionReveal>
    </section>
  );
}

function StackSection({ copy }: { copy: PortfolioTranslations["stack"] }) {
  return <StackConstellation copy={copy} />;
}

function ProjectsSection({
  copy,
  projectShowcaseCopy,
  projects,
  language,
}: {
  copy: PortfolioTranslations["projectsSection"];
  projectShowcaseCopy: PortfolioTranslations["projectShowcase"];
  projects: PortfolioTranslations["projects"];
  language: Language;
}) {
  return (
    <section id="projets" aria-labelledby="projects-title" className="projects-section relative isolate py-20 sm:py-24 lg:py-28">
      <div aria-hidden="true" className="projects-backdrop pointer-events-none absolute inset-y-0 left-1/2 -z-10 w-screen -translate-x-1/2 overflow-hidden">
        <Image src="/images/tech-brass/projects-left (4).webp" alt="" width={309} height={647} sizes="(max-width: 767px) 140px, 260px" className="projects-brass projects-brass-left" />
        <Image src="/images/tech-brass/projects-right (4).webp" alt="" width={286} height={648} sizes="260px" className="projects-brass projects-brass-right" />
        <ProjectCircuits />
      </div>

      <SectionReveal className="relative z-10">
        <div className="max-w-3xl">
          <h2 id="projects-title" className="reveal-item reveal-title theme-text-primary text-[clamp(2.5rem,5vw,4.6rem)] font-normal leading-[1.08] [overflow-wrap:anywhere]">
            <span className="reveal-title-content">{copy.title}</span>
          </h2>
          <p className="reveal-item theme-text-secondary mt-5 max-w-[60ch] text-base leading-relaxed sm:text-lg">
            {copy.description}
          </p>
        </div>

        <ProjectCollections projects={projects} copy={projectShowcaseCopy} language={language} />
      </SectionReveal>
    </section>
  );
}

function ContactSection({ copy }: { copy: PortfolioTranslations["contact"] }) {
  return (
    <section id="contact" aria-labelledby="contact-title" className="contact-section">
      <div aria-hidden="true" className="contact-backdrop">
        <Image src="/images/about/jade-cartography.webp" alt="" width={960} height={540} sizes="(max-width: 767px) 480px, (max-width: 1023px) 650px, 860px" className="contact-cartography" />
      </div>
      <SectionReveal className="contact-content">
        <h2 id="contact-title" className="contact-title reveal-item reveal-title font-display"><span className="reveal-title-content">{copy.title}</span></h2>
        <p className="contact-description reveal-item">{copy.description}</p>
        <a
          href="mailto:theovbpro@gmail.com"
          target="_blank"
          rel="noopener noreferrer"
          className="contact-cta reveal-item reveal-opacity-only"
        >
          <EnvelopeSimple size={19} weight="regular" aria-hidden="true" />
          theovbpro@gmail.com
        </a>
      </SectionReveal>
    </section>
  );
}

export function PortfolioPage({ copy, language, header }: { copy: PortfolioTranslations; language: Language; header: ReactNode }) {
  return (
    <StackedPanels>
      <Panel tone="hero">
        {header}
        <div className="panel-content"><HeroSection copy={copy.hero} /></div>
      </Panel>
      <Panel tone="projects">
        <div className="panel-content">
          <ProjectsSection copy={copy.projectsSection} projectShowcaseCopy={copy.projectShowcase} projects={copy.projects} language={language} />
        </div>
      </Panel>
      <Panel tone="skills">
        <div className="panel-content"><StackSection copy={copy.stack} /></div>
      </Panel>
      <Panel tone="profile">
        <div className="panel-content"><ProfileSection aboutCopy={copy.about} timelineCopy={copy.timeline} /></div>
      </Panel>
      <Panel tone="contact">
        <div className="panel-content"><ContactSection copy={copy.contact} /></div>
        <SiteFooter copy={copy.footer} />
      </Panel>
    </StackedPanels>
  );
}
