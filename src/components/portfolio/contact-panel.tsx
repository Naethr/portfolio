"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check, Copy, EnvelopeSimple, GithubLogo, LinkedinLogo } from "@phosphor-icons/react";
import { socialLinks } from "@/data/portfolio";
import type { PortfolioTranslations } from "@/data/translations";
import styles from "./contact-section.module.css";

const emailLink = socialLinks.find(link => link.href.startsWith("mailto:"))!;
const email = emailLink.href.slice("mailto:".length);
const networks = ["LinkedIn", "GitHub"].map(label => socialLinks.find(link => link.label === label)!);

export function ContactPanel({ copy }: { copy: PortfolioTranslations["contact"] }) {
  const [status, setStatus] = useState<"idle" | "pending" | "copied" | "error">("idle");
  const reset = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const mounted = useRef(false);
  const copying = useRef(false);

  useEffect(() => {
    mounted.current = true;
    return () => { mounted.current = false; clearTimeout(reset.current); };
  }, []);

  async function copyEmail() {
    if (copying.current) return;
    copying.current = true;
    clearTimeout(reset.current);
    setStatus("pending");
    try {
      if (!navigator.clipboard?.writeText) throw new Error("Clipboard unavailable");
      await navigator.clipboard.writeText(email);
      if (mounted.current) {
        setStatus("copied");
        reset.current = setTimeout(() => setStatus("idle"), 3000);
      }
    } catch {
      // Leave the selectable address and an actionable message available on failure.
      if (mounted.current) setStatus("error");
    } finally {
      copying.current = false;
    }
  }

  return (
    <div className={styles.contactCard} data-contact-card>
      <div className={styles.emailHeading}>
        <EnvelopeSimple size={24} aria-hidden="true" />
        <h3 className={styles.cardLabel}>Email</h3>
      </div>
      <div className={styles.emailRow}>
        <p className={styles.address}>{email}</p>
        <button type="button" className={styles.copyButton} onClick={copyEmail} aria-label={copy.copyEmail} title={status === "copied" ? copy.copied : copy.copyEmail} aria-disabled={status === "pending"}>
          {status === "copied" ? <Check size={20} aria-hidden="true" /> : <Copy size={20} aria-hidden="true" />}
        </button>
      </div>
      <a href={emailLink.href} className={styles.messageLink}>
        <EnvelopeSimple size={20} aria-hidden="true" />
        {copy.sendMessage}
      </a>
      <p className={styles.copyFeedback} role="status" aria-live="polite" aria-atomic="true">
        {status === "copied" ? <span className="sr-only">{copy.copied}</span> : status === "error" ? copy.copyError : ""}
      </p>
      <div className={styles.networks}>
        {networks.map(link => {
          const linkedin = link.label === "LinkedIn";
          const Icon = linkedin ? LinkedinLogo : GithubLogo;
          return (
            <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" className={styles.network}>
              <Icon size={25} aria-hidden="true" />
              <span className={styles.networkText}>
                <span className={styles.networkName}>{link.label}</span>
                <span className={styles.networkDescription}>{linkedin ? copy.linkedinHint : copy.githubHint}</span>
              </span>
              <ArrowUpRight size={19} className={styles.externalIcon} aria-hidden="true" />
              <span className="sr-only">{copy.newWindow}</span>
            </a>
          );
        })}
      </div>
    </div>
  );
}
