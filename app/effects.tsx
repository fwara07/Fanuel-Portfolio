"use client";

import { useEffect } from "react";

const ease = (t: number) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t));

// Counts a stat like "10,000+" up from 0. Prefix, separators and suffix are kept.
function countUp(el: HTMLElement) {
  const final = el.dataset.count ?? el.textContent ?? "";
  const match = final.match(/^(\D*)([\d,]+)(.*)$/);
  if (!match) return;
  const [, prefix, digits, suffix] = match;
  const target = Number(digits.replace(/,/g, ""));
  const duration = 1600;
  const start = performance.now();

  const frame = (now: number) => {
    const t = Math.min((now - start) / duration, 1);
    const value = Math.round(target * ease(t));
    el.textContent = `${prefix}${value.toLocaleString("en-US")}${suffix}`;
    if (t < 1) requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
}

/**
 * Page-wide motion: scroll reveals, the cursor light, card spotlights,
 * stat count-ups and the timeline line that draws itself on scroll.
 * Everything is skipped when the visitor prefers reduced motion.
 */
export function Effects() {
  useEffect(() => {
    const root = document.documentElement;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduced) {
      document
        .querySelectorAll<HTMLElement>("[data-reveal]")
        .forEach((el) => el.classList.add("in"));
      return;
    }

    /* Scroll reveals and count-ups ---------------------------------- */
    const counters = document.querySelectorAll<HTMLElement>("[data-count]");
    counters.forEach((el) => {
      const text = el.textContent ?? "";
      el.dataset.count = text;
      el.textContent = text.replace(/[\d,]+/, "0");
    });

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target as HTMLElement;
          if (el.dataset.count !== undefined) {
            const delay = Number(el.dataset.countDelay ?? 0);
            window.setTimeout(() => countUp(el), delay);
          } else {
            el.classList.add("in");
          }
          observer.unobserve(el);
        }
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.12 },
    );
    document
      .querySelectorAll<HTMLElement>("[data-reveal], [data-count]")
      .forEach((el) => observer.observe(el));

    /* Timeline progress --------------------------------------------- */
    const timelines = document.querySelectorAll<HTMLElement>("[data-progress]");
    const updateProgress = () => {
      const anchor = window.innerHeight * 0.65;
      timelines.forEach((el) => {
        const rect = el.getBoundingClientRect();
        const p = Math.min(Math.max((anchor - rect.top) / rect.height, 0), 1);
        el.style.setProperty("--p", p.toFixed(4));
      });
    };

    /* Cursor light + card spotlights (mouse and pen only) ----------- */
    const spots = Array.from(document.querySelectorAll<HTMLElement>(".spot"));
    let mx = -1000;
    let my = -1000;
    let queued = false;

    const paint = () => {
      queued = false;
      root.style.setProperty("--mx", `${mx}px`);
      root.style.setProperty("--my", `${my}px`);
      for (const el of spots) {
        const rect = el.getBoundingClientRect();
        if (rect.bottom < 0 || rect.top > window.innerHeight) continue;
        el.style.setProperty("--x", `${mx - rect.left}px`);
        el.style.setProperty("--y", `${my - rect.top}px`);
      }
      updateProgress();
    };
    const queue = () => {
      if (!queued) {
        queued = true;
        requestAnimationFrame(paint);
      }
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      mx = event.clientX;
      my = event.clientY;
      root.classList.add("pointer-on");
      queue();
    };
    const onLeave = () => root.classList.remove("pointer-on");

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    updateProgress();

    return () => {
      observer.disconnect();
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
    };
  }, []);

  return (
    <div aria-hidden className="cursor-layer">
      <div className="cursor-grid" />
      <div className="cursor-glow" />
    </div>
  );
}
