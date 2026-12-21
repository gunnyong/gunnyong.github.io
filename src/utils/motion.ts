let sharedRevealObserver: IntersectionObserver | null = null;

function isReducedMotion(): boolean {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getRevealObserver(): IntersectionObserver | null {
  if (typeof window === "undefined" || typeof IntersectionObserver === "undefined") {
    return null;
  }
  if (!sharedRevealObserver) {
    sharedRevealObserver = new IntersectionObserver(
      (entries, observer) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
  }
  return sharedRevealObserver;
}

export function revealOnScroll(delayMs = 0) {
  return (el: HTMLElement) => {
    el.classList.add("ui-reveal");
    if (delayMs > 0) {
      el.style.setProperty("--reveal-delay", `${delayMs}ms`);
    }

    if (isReducedMotion()) {
      el.classList.add("is-visible");
      return;
    }

    const observer = getRevealObserver();
    if (!observer) {
      el.classList.add("is-visible");
      return;
    }
    observer.observe(el);
  };
}

export function spotlightTilt(maxTilt = 4.5) {
  return (el: HTMLElement) => {
    el.classList.add("ui-spotlight-card");

    if (
      typeof window === "undefined" ||
      isReducedMotion() ||
      !window.matchMedia("(hover: hover) and (pointer: fine)").matches
    ) {
      return;
    }

    let rafId = 0;

    const handleMove = (event: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      const px = rect.width ? x / rect.width : 0.5;
      const py = rect.height ? y / rect.height : 0.5;

      if (rafId) window.cancelAnimationFrame(rafId);
      rafId = window.requestAnimationFrame(() => {
        const rx = (0.5 - py) * maxTilt;
        const ry = (px - 0.5) * maxTilt;
        el.style.setProperty("--mx", `${x.toFixed(1)}px`);
        el.style.setProperty("--my", `${y.toFixed(1)}px`);
        el.style.setProperty("--rx", `${rx.toFixed(2)}deg`);
        el.style.setProperty("--ry", `${ry.toFixed(2)}deg`);
        el.style.setProperty("--spot-opacity", "1");
      });
    };

    const handleLeave = () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      el.style.setProperty("--rx", "0deg");
      el.style.setProperty("--ry", "0deg");
      el.style.setProperty("--spot-opacity", "0");
    };

    el.addEventListener("pointermove", handleMove, { passive: true });
    el.addEventListener("pointerleave", handleLeave, { passive: true });
  };
}
