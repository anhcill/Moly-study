"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface AnimatedCounterProps {
  target: number;
  prefix?: string;
  suffix?: string;
  padDigits?: number;
  durationMs?: number;
  delayMs?: number;
  className?: string;
}

function formatCounterValue(value: number, padDigits?: number): string {
  const rounded = Math.round(value);
  if (padDigits && padDigits > 0) {
    return String(rounded).padStart(padDigits, "0");
  }
  if (rounded >= 1000) {
    return rounded.toLocaleString("vi-VN");
  }
  return String(rounded);
}

export function AnimatedCounter({
  target,
  prefix = "",
  suffix = "",
  padDigits,
  durationMs,
  delayMs = 0,
  className,
}: AnimatedCounterProps) {
  const containerRef = useRef<HTMLSpanElement>(null);
  const [displayValue, setDisplayValue] = useState(0);

  const finalText = `${prefix}${formatCounterValue(target, padDigits)}${suffix}`;

  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let rafId = 0;
    let timeoutId = 0;
    let started = false;

    const startAnimation = () => {
      if (started) return;
      started = true;

      if (prefersReduced) {
        rafId = window.requestAnimationFrame(() => setDisplayValue(target));
        return;
      }

      const duration = durationMs ?? (target <= 20 ? 900 : 1650);

      const begin = () => {
        const startTime = performance.now();

        const step = (now: number) => {
          const elapsed = now - startTime;
          const progress = Math.min(1, elapsed / duration);
          // Smooth easeOutQuart deceleration so final digits settle cleanly
          const eased = 1 - Math.pow(1 - progress, 4);
          setDisplayValue(target * eased);

          if (progress < 1) {
            rafId = window.requestAnimationFrame(step);
          } else {
            setDisplayValue(target);
          }
        };

        rafId = window.requestAnimationFrame(step);
      };

      if (delayMs > 0) {
        timeoutId = window.setTimeout(begin, delayMs);
      } else {
        begin();
      }
    };

    if (typeof IntersectionObserver === "undefined") {
      startAnimation();
      return () => {
        window.cancelAnimationFrame(rafId);
        window.clearTimeout(timeoutId);
      };
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            startAnimation();
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -24px 0px" }
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(timeoutId);
    };
  }, [target, durationMs, delayMs]);

  return (
    <span ref={containerRef} className={cn("inline-block tabular-nums", className)}>
      <span className="sr-only">{finalText}</span>
      <span aria-hidden="true">
        {prefix}
        {formatCounterValue(displayValue, padDigits)}
        {suffix}
      </span>
    </span>
  );
}
