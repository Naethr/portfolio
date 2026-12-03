'use client';

import { useEffect, useRef } from "react";

import { ArrowUpRight, MoonIcon, SunIcon } from "@phosphor-icons/react";

import type { ProjectLink } from "@/data/portfolio";
import type { PortfolioTranslations } from "@/data/translations";

import { MobileNav } from "./mobile-nav";

type SiteHeaderProps = {
  copy: PortfolioTranslations["header"];
  links: ProjectLink[];
  mobileCopy: PortfolioTranslations["mobileNav"];
  onToggleLanguage: () => void;
  onToggleTheme: () => void;
  theme: "dark" | "light";
};

export function SiteHeader({
  copy,
  links,
  mobileCopy,
  onToggleLanguage,
  onToggleTheme,
  theme,
}: SiteHeaderProps) {
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;
    const updateHeight = () => {
      document.documentElement.style.setProperty("--site-header-height", `${header.getBoundingClientRect().height}px`);
    };
    updateHeight();
    const observer = new ResizeObserver(updateHeight);
    observer.observe(header);
    return () => {
      observer.disconnect();
      document.documentElement.style.removeProperty("--site-header-height");
    };
  }, []);

  const ThemeIcon = theme === "dark" ? SunIcon : MoonIcon;
  const themeSwitchAriaLabel =
    theme === "dark"
      ? copy.themeSwitchToLightAriaLabel
      : copy.themeSwitchToDarkAriaLabel;

  return (
    <header ref={headerRef} className="site-header theme-nav sticky top-0 z-30">
      <div className="site-header-inner mx-auto flex min-h-[4.5rem] items-center justify-between gap-4 xl:min-h-[5.5rem]">
          <a
            href="#top"
            className="theme-text-primary inline-flex shrink-0 items-center gap-2 font-display text-[1.05rem] font-normal uppercase tracking-[0.04em] sm:text-[1.3rem]"
          >
            THÉO VILLALBA
          </a>
          <nav aria-label={copy.navigationLabel} className="hidden xl:block">
            <ul className="theme-text-muted flex items-center gap-6 text-[0.9rem] 2xl:gap-9">
              {links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="site-nav-link relative inline-flex px-1 min-h-11 items-center transition-colors duration-200 hover:text-[var(--text-primary)]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="hidden items-center gap-1.5 xl:flex">
            <a
              href="#contact"
              className="theme-accent-control group inline-flex min-h-11 items-center gap-3 rounded-[0.2rem] border px-4 py-2 text-sm font-medium transition-colors duration-200"
            >
              {copy.contactLabel}
              <ArrowUpRight aria-hidden="true" size={16} weight="regular" />
            </a>
            <button
              type="button"
              aria-label={copy.languageSwitchAriaLabel}
              onClick={onToggleLanguage}
              className="theme-control inline-flex h-11 min-w-11 items-center justify-center rounded-[0.2rem] border px-3 font-sans text-[0.68rem] font-semibold uppercase tracking-[0.18em] transition-colors duration-200"
            >
              {copy.languageSwitchText}
            </button>
            <button
              type="button"
              aria-label={themeSwitchAriaLabel}
              onClick={onToggleTheme}
              className="theme-control inline-flex h-11 w-11 items-center justify-center rounded-[0.2rem] border transition-colors duration-200"
            >
              <ThemeIcon size={17} weight="regular" />
            </button>
          </div>
          <MobileNav
            copy={mobileCopy}
            links={links}
            languageSwitchAriaLabel={copy.languageSwitchAriaLabel}
            languageSwitchText={copy.languageSwitchText}
            onToggleLanguage={onToggleLanguage}
            onToggleTheme={onToggleTheme}
            theme={theme}
            themeSwitchAriaLabel={themeSwitchAriaLabel}
          />
      </div>
    </header>
  );
}
