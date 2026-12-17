"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { HERO_SLIDES } from "@/lib/data/home";
import { openConsultationModal } from "@/lib/consultation-prefill";
import { cn } from "@/lib/utils";

export function HeroSection() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [selectedOptions, setSelectedOptions] = useState<Record<number, string>>({
    0: "B",
    1: "B",
    2: "B",
    3: "B",
    4: "B",
  });

  useEffect(() => {
    if (isPaused) return;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);

    return () => window.clearInterval(timer);
  }, [isPaused]);

  const handlePrev = () => {
    setActiveSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const handleNext = () => {
    setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  return (
    <section
      aria-labelledby="hero-heading"
      className="moly-doodle-light relative w-full overflow-x-clip bg-white pb-[24px] pt-[30px] dark:bg-transparent sm:pt-[40px] lg:pb-[32px] lg:pt-[48px]"
    >
      <div className="mx-auto flex w-full max-w-[1170px] flex-col items-center gap-[32px] px-4 lg:flex-row lg:items-center lg:gap-[36px] xl:px-0">
        {/* Hero Left Column — Clean & Ultra-Clear */}
        <div className="flex w-full shrink-0 flex-col items-start gap-[18px] lg:w-[400px]">
          <h1
            id="hero-heading"
            className="animate-hero-in text-[32px] font-black leading-[40px] tracking-[-0.6px] text-[#011337] dark:text-white sm:text-[38px] sm:leading-[46px]"
            style={{ animationDelay: "60ms" }}
          >
            <span className="block">Chinh phục CSCA.</span>
            <span className="block text-[#1b4396] dark:text-sky-400">Mở lối tương lai.</span>
          </h1>

          <button
            type="button"
            onClick={() => openConsultationModal()}
            style={{ animationDelay: "140ms" }}
            className="animate-hero-in btn-shimmer flex w-full cursor-pointer flex-col items-center justify-center rounded-[7px] bg-[#ff7900] px-[22px] py-[14px] text-center text-[13.5px] font-extrabold leading-[20px] text-white shadow-[0_10px_24px_rgba(255,121,0,0.28)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#e56d00] hover:shadow-[0_14px_28px_rgba(255,121,0,0.4)] active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#011337] dark:focus-visible:outline-[#f5b700]"
          >
            <span>NHẬN TƯ VẤN LỘ TRÌNH CSCA MIỄN PHÍ</span>
            <span className="text-[12.5px] font-bold text-white/95">
              CHỌN ĐÚNG MÔN &amp; LỚP PHÙ HỢP
            </span>
          </button>

          <div
            className="animate-hero-in flex flex-wrap items-center gap-x-[18px] gap-y-1 text-[13px] font-semibold leading-[18px] text-[#475569] dark:text-slate-300"
            style={{ animationDelay: "220ms" }}
          >
            <span className="inline-flex items-center gap-1.5">
              <span className="font-extrabold text-[#16a34a] dark:text-emerald-400">✓</span>
              <span>5 nhóm môn CSCA</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="font-extrabold text-[#16a34a] dark:text-emerald-400">✓</span>
              <span>Thi thử trên MolyCSCA</span>
            </span>
          </div>
        </div>

        {/* Hero Right Column: Smooth Sliding Showcase Banner */}
        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocusCapture={() => setIsPaused(true)}
          onBlurCapture={() => setIsPaused(false)}
          className="animate-hero-in group/banner relative w-full overflow-hidden rounded-[14px] border border-[#0b2a6b]/15 shadow-[0_18px_44px_rgba(1,19,55,0.18)] lg:h-[416px] lg:w-[734px] lg:shrink-0"
          style={{
            animationDelay: "120ms",
            backgroundImage:
              "linear-gradient(132.5deg, rgb(5, 27, 74) 0%, rgb(11, 42, 107) 42.308%, rgb(18, 59, 143) 76.923%)",
          }}
        >
          {/* Ambient Glow SVG (gentle breathing glow) */}
          <div
            aria-hidden="true"
            className="animate-glow-breathe pointer-events-none absolute left-[358.5px] top-[-25px] h-[390px] w-[390px]"
          >
            <Image
              src="/images/figma/ambient-glow.svg"
              alt=""
              width={390}
              height={390}
              unoptimized
              loading="eager"
              className="block"
            />
          </div>

          {/* Smooth Horizontal Sliding Track */}
          <div
            className="relative z-10 flex h-full w-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
            style={{ transform: `translate3d(-${activeSlide * 100}%, 0, 0)` }}
          >
            {HERO_SLIDES.map((slide, slideIndex) => {
              const isCurrent = slideIndex === activeSlide;
              const currentSelected = selectedOptions[slideIndex] ?? "B";

              return (
                <div
                  key={slide.title}
                  aria-hidden={!isCurrent}
                  className={cn(
                    "flex w-full shrink-0 flex-col items-center gap-[22px] px-[24px] pb-[56px] pt-[28px] transition-opacity duration-500 ease-out md:flex-row md:px-[32px] md:pr-[26px] lg:h-[380px] lg:pb-[48px] lg:pt-[32px]",
                    isCurrent ? "opacity-100" : "opacity-35"
                  )}
                >
                  {/* Banner Copy */}
                  <div
                    className={cn(
                      "flex w-full shrink-0 flex-col items-start gap-[13px] transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] md:w-[344px]",
                      isCurrent
                        ? "translate-y-0 opacity-100"
                        : "translate-y-2 opacity-60"
                    )}
                  >
                    <div className="flex items-center gap-[5px] text-[19px] leading-[22px]">
                      <span className="font-black text-white">
                        {slide.brandLeft}
                      </span>
                      <span className="font-bold text-[#ff7900]">
                        {slide.brandRight}
                      </span>
                    </div>

                    <p className="text-[12.5px] font-bold leading-[16px] tracking-[1px] text-[#cbd5e1]">
                      {slide.eyebrow}
                    </p>

                    <p className="text-[40px] font-black leading-[46px] tracking-[-1.2px] text-white sm:text-[52px] sm:leading-[56px]">
                      {slide.title}
                    </p>

                    <ul className="flex flex-col gap-[7px] text-[13px] font-semibold leading-[19px] text-[#f5b700]">
                      {slide.bullets.map((bullet) => (
                        <li key={bullet} className="whitespace-pre-wrap">
                          {bullet}
                        </li>
                      ))}
                    </ul>

                    {slide.ctaHref === "#dang-ky-tu-van" ? (
                      <button
                        type="button"
                        tabIndex={isCurrent ? 0 : -1}
                        onClick={() => openConsultationModal()}
                        className="btn-shimmer group inline-flex cursor-pointer items-center gap-[10px] rounded-full bg-[#ff7900] py-[12px] pl-[22px] pr-[18px] text-[14px] font-extrabold leading-[18px] text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#e56d00] hover:shadow-[0_10px_22px_rgba(255,121,0,0.4)]"
                      >
                        <span>{slide.ctaLabel}</span>
                        <span className="flex h-[22px] w-[22px] items-center justify-center rounded-full bg-white text-[15px] font-black leading-none text-[#ff7900] transition-transform duration-200 group-hover:translate-x-0.5">
                          ›
                        </span>
                      </button>
                    ) : (
                      <a
                        href={slide.ctaHref}
                        tabIndex={isCurrent ? 0 : -1}
                        target={slide.external ? "_blank" : undefined}
                        rel={slide.external ? "noopener noreferrer" : undefined}
                        className="btn-shimmer group inline-flex items-center gap-[10px] rounded-full bg-[#ff7900] py-[12px] pl-[22px] pr-[18px] text-[14px] font-extrabold leading-[18px] text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#e56d00] hover:shadow-[0_10px_22px_rgba(255,121,0,0.4)]"
                      >
                        <span>{slide.ctaLabel}</span>
                        <span className="flex h-[22px] w-[22px] items-center justify-center rounded-full bg-white text-[15px] font-black leading-none text-[#ff7900] transition-transform duration-200 group-hover:translate-x-0.5">
                          ›
                        </span>
                      </a>
                    )}
                  </div>

                  {/* Interactive Floating MolyCSCA Monitor Mockup */}
                  <div
                    className={cn(
                      "animate-float-slow flex shrink-0 flex-col items-center transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]",
                      isCurrent ? "scale-100 opacity-100" : "scale-95 opacity-60"
                    )}
                  >
                    <div className="flex h-[232px] w-[312px] max-w-full flex-col rounded-[10px] border-[1.5px] border-[rgba(96,165,250,0.6)] bg-[#060f24] p-[8px] shadow-[0_14px_30px_rgba(0,0,0,0.38)]">
                      <div className="flex flex-1 flex-col gap-[9px] overflow-hidden rounded-[6px] bg-white px-[13px] py-[12px]">
                        <div className="flex w-full items-center justify-between">
                          <span className="text-[11.5px] font-extrabold leading-[15px] text-[#011337]">
                            {slide.monitorHeader}
                          </span>
                          <span className="inline-flex items-center gap-1 rounded-[4px] bg-[#ff7900] px-[8px] py-[3px] text-[10.5px] font-extrabold leading-[14px] text-white">
                            <span className="h-[5px] w-[5px] animate-pulse rounded-full bg-white" />
                            {slide.monitorTimer}
                          </span>
                        </div>

                        <div className="text-[11px] font-bold leading-[16px] text-[#0b1528]">
                          <p>{slide.questionLine1}</p>
                          <p>{slide.questionLine2}</p>
                        </div>

                        <div className="flex w-full flex-col gap-[6px]">
                          {slide.options.map((option) => {
                            const isSelected = currentSelected === option.key;
                            return (
                              <button
                                key={option.key}
                                type="button"
                                tabIndex={isCurrent ? 0 : -1}
                                onClick={() =>
                                  setSelectedOptions((prev) => ({
                                    ...prev,
                                    [slideIndex]: option.key,
                                  }))
                                }
                                className={cn(
                                  "flex w-full items-start rounded-[5px] px-[10px] py-[6px] text-left text-[11px] leading-[15px] transition-all duration-150",
                                  isSelected
                                    ? "scale-[1.01] border-[1.5px] border-[#011337] bg-[#eaf2ff] font-extrabold text-[#011337] shadow-xs"
                                    : "bg-[#f3f5f9] font-semibold text-[#475569] hover:translate-x-0.5 hover:bg-[#e8edf5]"
                                )}
                              >
                                <span className="whitespace-pre">
                                  {option.label}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                    <div className="h-[22px] w-[54px] bg-[#cbd5e1]" />
                    <div className="h-[8px] w-[122px] rounded-[4px] bg-[#e2e8f0]" />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Bottom Slider Controls & Animated Progress Dots */}
          <div className="absolute bottom-[14px] left-1/2 z-20 flex -translate-x-1/2 items-center gap-[12px]">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Slide trước"
              className="flex h-[24px] w-[24px] items-center justify-center rounded-full bg-white/12 text-white/85 transition-all duration-200 hover:scale-110 hover:bg-[#ff7900] hover:text-white active:scale-95"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
            </button>

            <div
              role="tablist"
              aria-label="Chọn nội dung nổi bật MolyStudy"
              className="flex items-center gap-[8px]"
            >
              {HERO_SLIDES.map((s, index) => {
                const isActive = index === activeSlide;
                return (
                  <button
                    key={s.title}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Slide ${index + 1}: ${s.title}`}
                    onClick={() => setActiveSlide(index)}
                    className={cn(
                      "relative h-[8px] overflow-hidden rounded-full transition-all duration-300",
                      isActive
                        ? "w-[30px] bg-white/30 shadow-[0_0_8px_rgba(255,121,0,0.45)]"
                        : "w-[8px] bg-white/40 hover:bg-white/75"
                    )}
                  >
                    {isActive && (
                      <span
                        key={`progress-${activeSlide}`}
                        style={{
                          animationPlayState: isPaused ? "paused" : "running",
                        }}
                        className="animate-progress-fill absolute inset-0 rounded-full bg-[#ff7900]"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Slide tiếp theo"
              className="flex h-[24px] w-[24px] items-center justify-center rounded-full bg-white/12 text-white/85 transition-all duration-200 hover:scale-110 hover:bg-[#ff7900] hover:text-white active:scale-95"
            >
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
