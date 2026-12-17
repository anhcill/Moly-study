"use client";

import { useEffect } from "react";

function findScrollableAncestor(
  target: EventTarget | null,
  deltaY: number
): HTMLElement | null {
  let el = target instanceof HTMLElement ? target : null;
  while (el && el !== document.body && el !== document.documentElement) {
    const style = window.getComputedStyle(el);
    const overflowY = style.overflowY;
    const isScrollable =
      (overflowY === "auto" || overflowY === "scroll") &&
      el.scrollHeight > el.clientHeight + 1;

    if (isScrollable) {
      const canScrollDown =
        deltaY > 0 && el.scrollTop + el.clientHeight < el.scrollHeight - 1;
      const canScrollUp = deltaY < 0 && el.scrollTop > 1;
      if (canScrollDown || canScrollUp) {
        return el;
      }
    }
    el = el.parentElement;
  }
  return null;
}

export function SmoothScrollEnhancer() {
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isCoarsePointer = window.matchMedia("(pointer: coarse)").matches;

    if (prefersReduced || isCoarsePointer) {
      return;
    }

    let targetY = window.scrollY;
    let currentY = window.scrollY;
    let rafId = 0;
    let lastTime = 0;
    let isAnimating = false;

    const getMaxScroll = () =>
      Math.max(
        0,
        document.documentElement.scrollHeight - window.innerHeight
      );

    const stopAnimation = () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
      isAnimating = false;
      currentY = window.scrollY;
      targetY = window.scrollY;
    };

    const tick = (now: number) => {
      const dt = lastTime ? Math.min(0.05, (now - lastTime) / 1000) : 1 / 60;
      lastTime = now;

      // Frame-rate-independent exponential smoothing (silky on 60/120/144Hz)
      const factor = 1 - Math.exp(-10.5 * dt);
      currentY += (targetY - currentY) * factor;

      if (Math.abs(targetY - currentY) < 0.6) {
        window.scrollTo({ top: targetY, behavior: "instant" });
        isAnimating = false;
        rafId = 0;
        return;
      }

      window.scrollTo({ top: currentY, behavior: "instant" });
      rafId = window.requestAnimationFrame(tick);
    };

    const handleWheel = (event: WheelEvent) => {
      if (
        event.defaultPrevented ||
        event.ctrlKey ||
        event.metaKey ||
        event.altKey ||
        event.shiftKey
      ) {
        return;
      }

      if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) {
        return;
      }

      // Preserve native scroll inside open modals or scrollable inner dropdowns
      if (document.querySelector('[role="dialog"][aria-modal="true"]')) {
        stopAnimation();
        return;
      }

      if (findScrollableAncestor(event.target, event.deltaY)) {
        stopAnimation();
        return;
      }

      // Let precision trackpad micro-gestures use native OS inertia
      const isPrecisionTrackpad =
        event.deltaMode === 0 && Math.abs(event.deltaY) < 28;
      if (isPrecisionTrackpad) {
        stopAnimation();
        return;
      }

      event.preventDefault();

      let delta = event.deltaY;
      if (event.deltaMode === 1) {
        delta *= 36;
      } else if (event.deltaMode === 2) {
        delta *= window.innerHeight * 0.85;
      }

      // Clamp extreme single wheel spikes while keeping responsive feel
      delta = Math.max(-280, Math.min(280, delta));

      if (!isAnimating) {
        currentY = window.scrollY;
        targetY = window.scrollY;
        lastTime = performance.now();
        isAnimating = true;
      }

      targetY = Math.max(0, Math.min(getMaxScroll(), targetY + delta * 1.05));

      if (!rafId) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const handleInterrupt = () => {
      if (isAnimating) {
        stopAnimation();
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (
        event.key === "ArrowDown" ||
        event.key === "ArrowUp" ||
        event.key === "PageDown" ||
        event.key === "PageUp" ||
        event.key === "Home" ||
        event.key === "End" ||
        event.key === " "
      ) {
        stopAnimation();
      }
    };

    window.addEventListener("wheel", handleWheel, { passive: false });
    window.addEventListener("mousedown", handleInterrupt, { passive: true });
    window.addEventListener("touchstart", handleInterrupt, { passive: true });
    window.addEventListener("keydown", handleKeyDown, { passive: true });
    window.addEventListener("resize", handleInterrupt, { passive: true });
    window.addEventListener("hashchange", handleInterrupt, { passive: true });

    return () => {
      stopAnimation();
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("mousedown", handleInterrupt);
      window.removeEventListener("touchstart", handleInterrupt);
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleInterrupt);
      window.removeEventListener("hashchange", handleInterrupt);
    };
  }, []);

  return null;
}
