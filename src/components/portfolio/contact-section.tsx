import type { PortfolioTranslations } from "@/data/translations";
import { SectionReveal } from "../ui/section-reveal";
import { ContactPanel } from "./contact-panel";
import { ContactCircuits } from "./contact-circuits";
import styles from "./contact-section.module.css";

export function ContactSection({ copy }: { copy: PortfolioTranslations["contact"] }) {
  return (
    <section id="contact" aria-labelledby="contact-title" className={styles.section}>
      <ContactCircuits />
      <SectionReveal className={styles.layout}>
        <div className={styles.editorial} data-contact-editorial>
          <p className={`${styles.eyebrow} reveal-item`}>{copy.eyebrow}</p>
          <h2 id="contact-title" className={`${styles.title} reveal-item reveal-title font-display`}>
            <span className="reveal-title-content">{copy.title}</span>
          </h2>
          <div className={`${styles.description} reveal-item`}>
            <p>{copy.description}</p>
            <p>{copy.invitation}</p>
          </div>
          <div className={`${styles.rule} reveal-item`} aria-hidden="true" />
        </div>
        <div className={`${styles.panelFrame} reveal-item reveal-opacity-only`}>
          <ContactPanel copy={copy} />
        </div>
      </SectionReveal>
    </section>
  );
}
