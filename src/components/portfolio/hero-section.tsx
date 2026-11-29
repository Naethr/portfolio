'use client';

import { useEffect, useRef } from "react";
import { ArrowRight } from "@phosphor-icons/react";
import type { PortfolioTranslations } from "@/data/translations";

// A document lifetime clock survives rerenders/remounts, but resets on reload.
let introductionStartedAt: number | undefined;
const stages = [[150, 1050], [1250, 2350], [2550, 4350]] as const;
const totalDuration = 5200;

function TypedText({ text }: { text: string }) {
  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" data-typed-line>
        {text.split(/(\s+)/).map((word, wordIndex) => (
          <span className={/\s/.test(word) ? undefined : "hero-word"} key={wordIndex}>
            {Array.from(word).map((character, index) => (
              <span className="hero-character" key={index}>{character}</span>
            ))}
          </span>
        ))}
      </span>
    </>
  );
}

export function HeroSection({ copy }: { copy: PortfolioTranslations["hero"] }) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    introductionStartedAt ??= performance.now();
    const startedAt = introductionStartedAt;
    section.style.setProperty("--circuit-clock", `${-(performance.now() - startedAt)}ms`);
    section.setAttribute("data-circuits-ready", "");
    let timer: ReturnType<typeof setTimeout> | undefined;

    function finish() {
      clearTimeout(timer);
      section!.removeAttribute("data-writing");
      section!.querySelectorAll("[data-cursor]").forEach((character) => character.removeAttribute("data-cursor"));
    }

    function tick() {
      const elapsed = performance.now() - startedAt;
      if (motion.matches || elapsed >= totalDuration) {
        finish();
        return;
      }
      section!.setAttribute("data-writing", "");
      section!.querySelectorAll("[data-typed-line]").forEach((line, index) => {
        const [start, end] = stages[index];
        const characters = line.querySelectorAll<HTMLElement>(".hero-character");
        const count = Math.floor(Math.max(0, Math.min(1, (elapsed - start) / (end - start))) * characters.length);
        characters.forEach((character, characterIndex) => {
          character.toggleAttribute("data-visible", characterIndex < count);
          character.toggleAttribute("data-cursor", elapsed >= start && elapsed < end && characterIndex === Math.max(0, count - 1));
        });
      });
      section!.style.setProperty("--rule-progress", String(Math.max(0, Math.min(1, (elapsed - 4450) / 350))));
      section!.style.setProperty("--actions-progress", String(Math.max(0, Math.min(1, (elapsed - 4800) / 400))));
      timer = setTimeout(tick, 30);
    }

    // The server and first client render contain the same complete, visible text.
    // Only this enhancement hides characters; without JS everything stays visible.
    tick();
    motion.addEventListener("change", finish);
    return () => {
      finish();
      motion.removeEventListener("change", finish);
    };
  }, []);

  return (
    <section ref={sectionRef} id="top" aria-labelledby="hero-title" className="hero-section relative isolate left-1/2 w-screen -translate-x-1/2 overflow-hidden">
      <div aria-hidden="true" className="hero-backdrop pointer-events-none absolute inset-0 -z-10" />
      <div aria-hidden="true" className="hero-circuits">
        <div className="hero-circuit hero-circuit-left" />
        <div className="hero-circuit hero-circuit-right" />
      </div>
      <div className="hero-inner hero-content">
        <div className="hero-copy">
          <h1 id="hero-title" className="hero-title font-display"><TypedText text={copy.headline} /></h1>
          <p className="hero-role"><TypedText text={copy.role} /></p>
          <p className="hero-description"><TypedText text={copy.introduction} /></p>
          <div aria-hidden="true" className="hero-heading-rule" />
          <div className="hero-actions flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
            <a href="#projets" className="hero-primary-link inline-flex min-h-12 w-full items-center justify-center gap-3 rounded-[0.2rem] border px-6 py-3 text-sm font-semibold transition-colors duration-200 sm:w-auto">
              {copy.projectsCta}<ArrowRight aria-hidden="true" size={18} weight="regular" />
            </a>
            <a href="#contact" className="hero-secondary-link inline-flex min-h-12 w-full items-center justify-center rounded-[0.2rem] border px-6 py-3 text-sm font-medium transition-colors duration-200 sm:w-auto">{copy.contactCta}</a>
          </div>
        </div>
      </div>
    </section>
  );
}
