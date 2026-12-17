"use client";

import { IMPACT_STATS } from "@/lib/data/home";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { cn } from "@/lib/utils";

export function HighlightsStrip() {
  return (
    <section
      aria-label="Thành tựu và cam kết tại MolyStudy"
      className="w-full bg-white pb-[44px] pt-[16px] dark:bg-transparent lg:pb-[52px] lg:pt-[22px]"
    >
      <div className="mx-auto w-full max-w-[1170px] px-4 xl:px-0">
        <div className="grid w-full grid-cols-2 gap-x-[24px] gap-y-[24px] lg:grid-cols-4 lg:gap-x-[36px]">
          {IMPACT_STATS.map((stat, idx) => (
            <ScrollReveal
              key={stat.id}
              delayMs={idx * 90}
              direction="up"
              animateOnMount
              className="h-full"
            >
              <div className="group flex h-full flex-col items-start gap-[6px] rounded-[8px] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 dark:border dark:border-slate-800/80 dark:bg-[#0d1528]/88 dark:p-[16px] dark:hover:border-slate-700">
                <p
                  className={cn(
                    "text-[26px] font-semibold leading-[34px] tracking-[-0.4px] text-[#011337] transition-colors duration-300 dark:text-white sm:text-[32px] sm:leading-[40px]",
                    stat.accent
                      ? "group-hover:text-[#ff7900]"
                      : "group-hover:text-[#1b4396] dark:group-hover:text-sky-400"
                  )}
                >
                  {stat.target !== undefined ? (
                    <AnimatedCounter
                      target={stat.target}
                      prefix={stat.prefix}
                      suffix={stat.suffix}
                      padDigits={stat.padDigits}
                      durationMs={stat.target <= 20 ? 950 : 1650}
                      delayMs={idx * 120}
                    />
                  ) : (
                    stat.staticValue
                  )}
                </p>

                <p className="text-[13.5px] font-normal leading-[21px] text-[#475569] dark:text-slate-300 sm:text-[14px]">
                  {stat.description}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
