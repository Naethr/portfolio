"use client";

import type { MouseEvent } from "react";
import { ArrowUp } from "@phosphor-icons/react";
import type { PortfolioTranslations } from "@/data/translations";
import styles from "./portfolio-footer.module.css";

function navigateToSection(event: MouseEvent<HTMLAnchorElement>) {
  if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const target = document.getElementById(event.currentTarget.hash.slice(1));
  const panel = target?.closest(".stacked-panel");
  const marker = panel?.previousElementSibling;
  if (!target || !panel || !marker?.matches(".panel-marker")) return;

  // Sticky positions can change when native anchor navigation moves focus.
  // The existing marker keeps the destination in document-flow coordinates.
  const top = Math.max(0, marker.getBoundingClientRect().top + window.scrollY
    + target.getBoundingClientRect().top - panel.getBoundingClientRect().top
    - (parseFloat(getComputedStyle(target).scrollMarginTop) || 0));
  // Let the browser own the hash, history and focus, then correct its scroll target.
  window.requestAnimationFrame(() => window.scrollTo({
    top,
    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
  }));
}

// The portfolio has its own conclusion. Legal pages keep their existing SiteFooter.
export function PortfolioFooter({ copy }: { copy: PortfolioTranslations }) {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <p className={styles.copyright}>{copy.footer.rights}</p>
        <div className={styles.row}>
          <p className={styles.trademarks}>{copy.footer.trademarkNotice}</p>
          <nav aria-label={copy.footer.navigationLabel} className={styles.legal}>
            {copy.footer.legalLinks.map(link => <a key={link.href} href={link.href}>{link.label}</a>)}
            <a href="#top" className={styles.backTop} onClick={navigateToSection}>
              {copy.footer.backTop}<ArrowUp size={16} aria-hidden="true" />
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
