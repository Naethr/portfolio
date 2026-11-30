'use client';

import { useEffect, useRef, useState } from "react";
import { captureRevealCSS, getRevealDebugStore, revealAnimatedElement, revealDebugLabel, sampleRevealCSS, type RevealCSSFrame } from "./reveal-debug";
import styles from "./reveal-diagnostics.module.css";

function computedValues(element: HTMLElement) {
  return captureRevealCSS(element).values;
}

function frameText(label: string, frame?: RevealCSSFrame) {
  return frame ? `${label} @ ${(frame.at / 1000).toFixed(2)}s / data-reveal=${frame.state}\n${frame.values}` : `${label} : aucune mesure capturée.`;
}

function readSnapshot() {
  const state = getRevealDebugStore();
  const records = Array.from(state?.records.values() ?? []);
  const connected = records.filter((record) => record.element.isConnected);
  connected.forEach(sampleRevealCSS);
  const last = state?.lastTriggered && state.records.get(state.lastTriggered);
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const motion = reduce ? "reduce" : window.matchMedia("(prefers-reduced-motion: no-preference)").matches ? "no-preference" : "indéterminée";
  const final = connected.filter((record) => {
    if (!record.triggered) return false;
    const target = revealAnimatedElement(record.element);
    const css = getComputedStyle(target);
    return Number(css.opacity) >= 0.999 && css.display !== "none" && css.visibility === "visible" && !target.getAnimations().some((animation) => animation.playState === "running" || animation.pending);
  });
  let lastDetails = "Aucun élément déclenché. Descendre vers Mes projets ; consulter aussi les éléments observés ci-dessous.";
  if (last) {
    const target = revealAnimatedElement(last.element);
    const intersection = last.intersection;
    const warning = last.triggeredAt && performance.now() - last.triggeredAt > 350 && !last.started && !last.transitionRan
      ? "\nATTENTION : ni animationstart ni transitionrun reçu. Comparer les captures avant / pendant / après."
      : "";
    lastDetails = [
      revealDebugLabel(last.element),
      `DOM: ${last.element.isConnected ? "connecté" : "remplacé / déconnecté"}`,
      `data-reveal: ${last.element.dataset.reveal ?? "absent"} / étape: ${last.phase}`,
      `classes: ${last.element.className}`,
      `intersection: ${intersection?.intersecting ?? "inconnue"}, ratio ${intersection?.ratio?.toFixed(3) ?? "—"}, top ${intersection?.top?.toFixed(0) ?? "—"}px`,
      `CSS start/end: ${last.started} / ${last.ended}`,
      `transitionrun/end: ${last.transitionRan} / ${last.transitionEnded}`,
      `mesures sur: ${target === last.element ? "élément" : ".reveal-title-content (texte animé dans le masque)"}`,
      computedValues(target),
      `parent: opacity ${target.parentElement ? getComputedStyle(target.parentElement).opacity : "—"}, overflow ${target.parentElement ? getComputedStyle(target.parentElement).overflow : "—"}`,
      last.detail.reason ?? "",
    ].filter(Boolean).join("\n") + warning;
  }
  return {
    motion,
    observer: Boolean(window.IntersectionObserver),
    found: connected.length,
    observed: records.filter((record) => record.observed).length,
    pending: connected.filter((record) => record.element.dataset.reveal === "pending").length,
    triggered: records.filter((record) => record.triggered).length,
    started: records.filter((record) => record.started).length,
    ended: records.filter((record) => record.ended).length,
    transitionRan: records.filter((record) => record.transitionRan).length,
    transitionEnded: records.filter((record) => record.transitionEnded).length,
    revealed: final.length,
    skipped: connected.filter((record) => !record.observed || record.element.dataset.reveal === "instant").length,
    detached: records.length - connected.length,
    untracked: Array.from(document.querySelectorAll<HTMLElement>("main .reveal-item")).filter((element) => !state?.records.has(element)).length,
    lastDetails,
    captures: records.filter((record) => record.frames.before && record.element.matches(".reveal-title, .project-explorer")).map((record) => ({
      label: revealDebugLabel(record.element),
      values: [frameText("AVANT (pending)", record.frames.before), frameText("DÉPART (visible)", record.frames.start), frameText("PENDANT (CSS actif)", record.frames.during), frameText("APRÈS (fin CSS ou repos)", record.frames.after)].join("\n\n"),
    })),
    elements: records.map((record) => `${revealDebugLabel(record.element)}\n  ${record.element.isConnected ? record.phase : "DOM remplacé"} / data-reveal=${record.element.dataset.reveal ?? "absent"}${record.detail.top === undefined ? "" : ` / top=${Math.round(record.detail.top)}px`}${record.detail.reason ? ` / ${record.detail.reason}` : ""}`).join("\n"),
    log: state?.log.join("\n") || "Aucun événement reçu.",
  };
}

export default function RevealDiagnostics() {
  const [snapshot, setSnapshot] = useState<ReturnType<typeof readSnapshot> | null>(null);
  const [demoState, setDemoState] = useState("Prêt : test CSS isolé, 70 px / 1 seconde.");
  const [demoValues, setDemoValues] = useState("");
  const demo = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (process.env.NODE_ENV !== "development") return;
    // Sampling is restricted to the diagnostic panel; there is no scroll listener.
    const timer = window.setInterval(() => {
      setSnapshot(readSnapshot());
      if (demo.current) setDemoValues(computedValues(demo.current));
    }, 100);
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onPreference = () => {
      demo.current?.removeAttribute("data-running");
      setDemoState(preference.matches ? "Test neutralisé : prefers-reduced-motion: reduce." : "Prêt : test CSS isolé, 70 px / 1 seconde.");
    };
    preference.addEventListener("change", onPreference);
    return () => { window.clearInterval(timer); preference.removeEventListener("change", onPreference); };
  }, []);

  function testReveal() {
    const element = demo.current;
    if (!element) return;
    element.removeAttribute("data-running");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setDemoState("Test neutralisé : prefers-reduced-motion: reduce.");
      return;
    }
    // A single layout read on explicit click restarts only the demonstration's CSS animation.
    void element.offsetWidth;
    element.dataset.running = "true";
    setDemoState("État appliqué — attente de l’événement animationstart.");
  }

  return (
    <aside className={styles.panel} aria-label="Diagnostic des révélations">
      <details open>
        <summary>Diagnostic révélations · RUN 13R-E · dev</summary>
        <button type="button" onClick={testReveal} disabled={snapshot?.motion === "reduce"}>Tester les révélations</button>
        <p>{snapshot?.motion === "reduce" ? "Test neutralisé : prefers-reduced-motion: reduce." : demoState}</p>
        <div className={styles.demoViewport}>
          <div ref={demo} className={styles.demo}
            onAnimationStart={() => setDemoState("animationstart reçu — animation CSS en cours.")}
            onAnimationEnd={() => setDemoState("animationend reçu — position normale retrouvée.")}
          >Élément de démonstration</div>
        </div>
        <details><summary>CSS calculé du test</summary><pre>{demoValues}</pre></details>
        {!snapshot ? <p>Lecture de l’état réel…</p> : <>
          <p>Mouvement détecté : <strong>{snapshot.motion}</strong><br />IntersectionObserver : {snapshot.observer ? "disponible" : "indisponible"}</p>
          <dl>
            <dt>Éléments enregistrés</dt><dd>{snapshot.found}</dd>
            <dt>Observés (cumul)</dt><dd>{snapshot.observed}</dd>
            <dt>En attente (pending)</dt><dd>{snapshot.pending}</dd>
            <dt>Déclenchés par IO</dt><dd>{snapshot.triggered}</dd>
            <dt>CSS start / end reçus</dt><dd>{snapshot.started} / {snapshot.ended}</dd>
            <dt>Transition run / end reçus</dt><dd>{snapshot.transitionRan} / {snapshot.transitionEnded}</dd>
            <dt>Révélés (opacité 1, au repos)</dt><dd>{snapshot.revealed}</dd>
            <dt>Sans entrée / instantanés</dt><dd>{snapshot.skipped}</dd>
            <dt>DOM remplacé / non suivi</dt><dd>{snapshot.detached} / {snapshot.untracked}</dd>
          </dl>
          {snapshot.motion === "reduce" && <p>Les effets cinématiques et le test sont neutralisés par la préférence d’accessibilité.</p>}
          <details open><summary>Dernier élément déclenché · CSS en direct</summary><pre>{snapshot.lastDetails}</pre></details>
          <details><summary>Captures titres / cartes · avant, pendant, après</summary>{snapshot.captures.map((capture, index) => <details key={index}><summary>{capture.label}</summary><pre>{capture.values}</pre></details>)}</details>
          <details><summary>Éléments observés ou ignorés</summary><pre>{snapshot.elements}</pre></details>
          <details><summary>Journal réel (40 derniers événements)</summary><pre>{snapshot.log}</pre></details>
        </>}
      </details>
    </aside>
  );
}
