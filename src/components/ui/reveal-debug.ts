type Phase = "found" | "observed" | "intersection" | "triggered" | "skipped" | "instant" | "animationstart" | "animationend" | "animationcancel" | "transitionrun" | "transitionstart" | "transitionend" | "transitioncancel";

type Detail = {
  reason?: string;
  intersecting?: boolean;
  ratio?: number;
  top?: number;
  animation?: string;
  property?: string;
};

export type RevealCSSFrame = { at: number; state: string; values: string };

export type RevealDebugRecord = {
  element: HTMLElement;
  phase: Phase;
  detail: Detail;
  observed: boolean;
  triggered: boolean;
  started: boolean;
  ended: boolean;
  transitionRan: boolean;
  transitionEnded: boolean;
  frames: { before?: RevealCSSFrame; start?: RevealCSSFrame; during?: RevealCSSFrame; after?: RevealCSSFrame };
  triggeredAt?: number;
  intersection?: Detail;
};

export type RevealDebugStore = {
  records: Map<HTMLElement, RevealDebugRecord>;
  lastTriggered?: HTMLElement;
  log: string[];
};

// This store is initialized only by a development effect with ?debugReveal=1.
let store: RevealDebugStore | undefined;

export function getRevealDebugStore() {
  return store;
}

export function revealDebugLabel(element: HTMLElement) {
  const section = element.closest("section[id]")?.id ?? "hors section";
  const name = element.querySelector("h3")?.textContent ?? element.textContent ?? element.tagName;
  return `${section} · ${element.tagName.toLowerCase()} · ${name.trim().replace(/\s+/g, " ").slice(0, 48)}`;
}

export function revealAnimatedElement(element: HTMLElement) {
  return element.querySelector<HTMLElement>(".reveal-title-content") ?? element;
}

export function captureRevealCSS(element: HTMLElement): RevealCSSFrame {
  const target = revealAnimatedElement(element);
  const css = getComputedStyle(target);
  const active = target.getAnimations().map((animation) => `${animation.playState} @ ${String(animation.currentTime)}ms`).join(", ");
  return {
    at: performance.now(),
    state: element.dataset.reveal ?? "absent",
    values: [
      `CSS version: ${css.getPropertyValue("--reveal-css-version").trim() || "absente"}`,
      `opacity: ${css.opacity}`,
      `transform: ${css.transform}`,
      `translate: ${css.translate} / scale: ${css.scale}`,
      `transition-property: ${css.transitionProperty}`,
      `transition-duration: ${css.transitionDuration} / delay: ${css.transitionDelay}`,
      `animation-name: ${css.animationName}`,
      `animation-duration: ${css.animationDuration} / delay: ${css.animationDelay}`,
      `play-state: ${css.animationPlayState}`,
      `display: ${css.display} / visibility: ${css.visibility}`,
      `top: ${Math.round(target.getBoundingClientRect().top)}px`,
      `animations / transitions actives: ${active || "aucune"}`,
    ].join("\n"),
  };
}

export function sampleRevealCSS(record: RevealDebugRecord) {
  if (!record.triggeredAt || !record.element.isConnected) return;
  const target = revealAnimatedElement(record.element);
  const active = target.getAnimations().some((animation) => animation.playState === "running" || animation.pending);
  const elapsed = performance.now() - record.triggeredAt;
  if (active && (record.started || record.transitionRan) && elapsed >= 100 && !record.frames.during) record.frames.during = captureRevealCSS(record.element);
  if (!active && elapsed >= 350 && !record.frames.after) record.frames.after = captureRevealCSS(record.element);
}

export function createRevealTrace(root: HTMLElement) {
  if (process.env.NODE_ENV !== "development" || new URLSearchParams(window.location.search).get("debugReveal") !== "1") return;
  const state: RevealDebugStore = store ??= { records: new Map(), log: [] };
  const items = Array.from(root.querySelectorAll<HTMLElement>(".reveal-item"));

  function record(element: HTMLElement, phase: Phase, detail: Detail = {}) {
    const previous = state.records.get(element);
    const value: RevealDebugRecord = previous ?? { element, phase, detail, observed: false, triggered: false, started: false, ended: false, transitionRan: false, transitionEnded: false, frames: {} };
    value.phase = phase;
    value.detail = detail;
    if (phase === "intersection") value.intersection = detail;
    if (phase === "observed") {
      value.observed = true;
      value.frames.before = captureRevealCSS(element);
    }
    if (phase === "triggered") {
      value.triggered = true;
      value.triggeredAt = performance.now();
      state.lastTriggered = element;
      value.frames.start = captureRevealCSS(element);
    }
    if (phase === "animationstart") value.started = true;
    if (phase === "animationend") value.ended = true;
    if (phase === "transitionrun") value.transitionRan = true;
    if (phase === "transitionend") value.transitionEnded = true;
    if (phase === "animationstart" || phase === "transitionstart") value.frames.start = captureRevealCSS(element);
    if (phase === "animationend" || phase === "transitionend") value.frames.after = captureRevealCSS(element);
    state.records.set(element, value);
    // Keep the event trail bounded; IntersectionObserver's initial outside events are in the record.
    if (phase !== "found" && !(phase === "intersection" && !detail.intersecting)) {
      const info = detail.reason ?? detail.animation ?? detail.property ?? (detail.intersecting ? `ratio ${detail.ratio?.toFixed(3)}, top ${Math.round(detail.top ?? 0)}px` : "");
      state.log.push(`${(performance.now() / 1000).toFixed(2)}s ${phase} · ${revealDebugLabel(element)} ${info}`);
      if (state.log.length > 40) state.log.shift();
    }
  }

  items.forEach((item) => record(item, "found"));
  const onAnimation = (event: AnimationEvent) => {
    if (!(event.target instanceof HTMLElement) || event.pseudoElement) return;
    const item = event.target.closest<HTMLElement>(".reveal-item");
    if (!item || !state.records.has(item) || revealAnimatedElement(item) !== event.target || !event.animationName.startsWith("reveal-")) return;
    record(item, event.type as Phase, { animation: event.animationName });
  };
  const events = ["animationstart", "animationend", "animationcancel"] as const;
  events.forEach((event) => root.addEventListener(event, onAnimation));
  const onTransition = (event: TransitionEvent) => {
    if (!(event.target instanceof HTMLElement) || event.pseudoElement || !["opacity", "translate", "scale", "transform"].includes(event.propertyName)) return;
    const item = event.target.closest<HTMLElement>(".reveal-item");
    if (!item || !state.records.get(item)?.triggered || revealAnimatedElement(item) !== event.target) return;
    // These transform transitions belong to hover; the cards reveal via translate and scale.
    if (event.propertyName === "transform" && item.matches(".project-card, .contact-cta")) return;
    record(item, event.type as Phase, { property: event.propertyName });
  };
  const transitionEvents = ["transitionrun", "transitionstart", "transitionend", "transitioncancel"] as const;
  transitionEvents.forEach((event) => root.addEventListener(event, onTransition));

  return {
    record,
    all(phase: Phase, reason: string) { items.forEach((item) => record(item, phase, { reason })); },
    cleanup() {
      events.forEach((event) => root.removeEventListener(event, onAnimation));
      transitionEvents.forEach((event) => root.removeEventListener(event, onTransition));
      items.forEach((item) => state.records.delete(item));
      if (state.lastTriggered && items.includes(state.lastTriggered)) state.lastTriggered = undefined;
    },
  };
}
