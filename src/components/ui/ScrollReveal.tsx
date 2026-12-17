"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

type RevealDirection = "up" | "left" | "right" | "scale" | "none";
type RevealPhase = "initial" | "hidden" | "visible";

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
  direction?: RevealDirection;
  animateOnMount?: boolean;
}

const HIDDEN_TRANSFORM: Record<RevealDirection, string> = {
  up: "translate-y-[32px] opacity-0",
  left: "-translate-x-[32px] opacity-0",
  right: "translate-x-[32px] opacity-0",
  scale: "scale-[0.95] translate-y-[16px] opacity-0",
  none: "opacity-0",
};

export function ScrollReveal({
  children,
  className,
  delayMs = 0,
  direction = "up",
  animateOnMount = false,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<RevealPhase>("initial");

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced || typeof IntersectionObserver === "undefined") {
      return;
    }

    let cancelled = false;
    let revealed = false;
    let raf1 = 0;
    let raf2 = 0;

    const rect = node.getBoundingClientRect();
    const isNearViewport = rect.top < window.innerHeight * 0.96;

    if (isNearViewport) {
      if (!animateOnMount) {
        return;
      }

      raf1 = window.requestAnimationFrame(() => {
        if (cancelled) return;
        setPhase("hidden");
        raf2 = window.requestAnimationFrame(() => {
          if (cancelled) return;
          revealed = true;
          setPhase("visible");
        });
      });

      return () => {
        cancelled = true;
        window.cancelAnimationFrame(raf1);
        window.cancelAnimationFrame(raf2);
      };
    }

    raf1 = window.requestAnimationFrame(() => {
      if (!cancelled && !revealed) {
        setPhase("hidden");
      }
    });

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            revealed = true;
            window.cancelAnimationFrame(raf1);
            setPhase("visible");
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -36px 0px" }
    );

    observer.observe(node);

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(raf1);
      window.cancelAnimationFrame(raf2);
      observer.disconnect();
    };
  }, [animateOnMount]);

  return (
    <div
      ref={ref}
      style={
        phase === "visible" && delayMs
          ? { transitionDelay: `${delayMs}ms` }
          : undefined
      }
      className={cn(
        "motion-reduce:transform-none motion-reduce:opacity-100 motion-reduce:transition-none",
        phase === "hidden" && HIDDEN_TRANSFORM[direction],
        phase === "visible" &&
          "translate-x-0 translate-y-0 scale-100 opacity-100 transition-[transform,opacity] duration-[800ms] ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform",
        className
      )}
    >
      {children}
    </div>
  );
}
