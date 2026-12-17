"use client";

import Image from "next/image";
import { useState } from "react";
import { ROADMAP_STEPS } from "@/lib/data/home";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { cn } from "@/lib/utils";

export function RoadmapTimelineSection() {
  const [expandedStep, setExpandedStep] = useState<number>(2);

  return (
    <section
      id="lo-trinh-csca"
      aria-labelledby="roadmap-timeline-heading"
      className="moly-doodle-light w-full scroll-mt-[110px] bg-[#f3f5f9] pb-[56px] pt-[52px] dark:bg-transparent"
    >
      <div className="relative mx-auto flex w-full max-w-[1170px] flex-col items-start gap-[16px] px-4 xl:px-0">
        {/* Vertical Navy Timeline Connector Line */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-[40px] left-[59px] top-[40px] hidden w-[4px] bg-[#011337] dark:bg-sky-500/40 sm:block xl:left-[43px]"
        />

        {/* Step 1 / Intro Header Card */}
        <ScrollReveal className="relative z-10 w-full" direction="up">
          <div className="flex w-full items-start gap-[20px] rounded-[6px] bg-white px-[24px] py-[24px] shadow-[0_2px_10px_rgba(1,19,55,0.03)] dark:border dark:border-slate-800 dark:bg-[#0d1528]/94 sm:gap-[24px] sm:px-[28px]">
            <div className="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-full bg-[#011337] dark:bg-[#1b4396]">
              <span className="text-[14px] font-extrabold leading-none text-white">
                1
              </span>
            </div>
            <div className="flex flex-1 flex-col items-start gap-[6px]">
              <h2
                id="roadmap-timeline-heading"
                className="text-[22px] font-black leading-[30px] text-[#011337] dark:text-white sm:text-[26px] sm:leading-[34px]"
              >
                CSCA Roadmap At MolyStudy
              </h2>
              <p className="text-[15px] font-normal leading-[22px] text-[#475569] dark:text-slate-300">
                Lộ trình 5 bước rõ ràng — từ lúc xác định mục tiêu du học Trung Quốc đến khi tự tin bước vào phòng thi CSCA.
              </p>
            </div>
          </div>
        </ScrollReveal>

        {/* Steps 2 - 6 Smooth Accordion Rows */}
        {ROADMAP_STEPS.map((item, idx) => {
          const isOpen = expandedStep === item.step;
          const isExternal = item.ctaHref.startsWith("http");

          return (
            <ScrollReveal
              key={item.step}
              delayMs={(idx + 1) * 65}
              className="relative z-10 w-full"
              direction="up"
            >
              <div
                className={cn(
                  "w-full rounded-[6px] bg-white transition-all duration-300 dark:border dark:border-slate-800 dark:bg-[#0d1528]/94",
                  isOpen
                    ? "border-l-4 border-[#011337] px-[24px] pb-[22px] pt-[20px] shadow-[0_8px_22px_rgba(1,19,55,0.07)] dark:border-l-4 dark:border-l-[#ff7900] dark:shadow-[0_12px_28px_rgba(0,0,0,0.4)] sm:px-[28px]"
                    : "px-[24px] py-[18px] hover:shadow-[0_4px_14px_rgba(1,19,55,0.05)] dark:hover:border-slate-700 sm:px-[28px]"
                )}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() =>
                    setExpandedStep((prev) =>
                      prev === item.step ? 0 : item.step
                    )
                  }
                  className="group flex w-full items-center justify-between gap-4 text-left"
                >
                  <div className="flex items-center gap-[20px] sm:gap-[24px]">
                    <div
                      className={cn(
                        "relative flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-full transition-all duration-300",
                        isOpen
                          ? "bg-[#ff7900] shadow-[0_0_0_5px_rgba(255,121,0,0.16)]"
                          : "bg-[#011337] group-hover:scale-105 group-hover:bg-[#1b4396] dark:bg-slate-800 dark:ring-1 dark:ring-slate-600"
                      )}
                    >
                      <span className="text-[14px] font-extrabold leading-none text-white">
                        {item.step}
                      </span>
                    </div>
                    <h3
                      className={cn(
                        "text-[15px] font-extrabold leading-[22px] transition-colors duration-200 sm:text-[16px]",
                        isOpen
                          ? "text-[#011337] dark:text-white"
                          : "text-[#0b1528] group-hover:text-[#1b4396] dark:text-slate-100 dark:group-hover:text-[#ff7900]"
                      )}
                    >
                      {item.title}
                    </h3>
                  </div>

                  <span className="shrink-0 transition-transform duration-300">
                    {isOpen ? (
                      <Image
                        src="/images/figma/icon-chevron-up.svg"
                        alt=""
                        width={20}
                        height={20}
                        unoptimized
                        className="block dark:brightness-0 dark:invert"
                      />
                    ) : (
                      <Image
                        src="/images/figma/icon-chevron-down.svg"
                        alt=""
                        width={20}
                        height={20}
                        unoptimized
                        className="block transition-transform duration-200 group-hover:translate-y-0.5 dark:brightness-0 dark:invert"
                      />
                    )}
                  </span>
                </button>

                <div className="moly-accordion-content" data-open={isOpen}>
                  <div className="moly-accordion-inner">
                    <div className="flex flex-col items-start justify-between gap-4 pt-[12px] sm:pl-[58px] lg:flex-row lg:items-center">
                      <p className="flex-1 text-[14px] font-normal leading-[22px] text-[#475569] dark:text-slate-300">
                        {item.description}
                      </p>
                      <a
                        href={item.ctaHref}
                        target={isExternal ? "_blank" : undefined}
                        rel={isExternal ? "noopener noreferrer" : undefined}
                        className="shrink-0 text-[13.5px] font-bold text-[#ff7900] transition-all duration-200 hover:translate-x-1 hover:text-[#e56d00]"
                      >
                        {item.ctaLabel}
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          );
        })}
      </div>
    </section>
  );
}
