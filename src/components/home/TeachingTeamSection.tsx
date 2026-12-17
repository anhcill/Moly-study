"use client";

import Image from "next/image";
import { useState } from "react";
import { TEACHERS } from "@/lib/data/home";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { cn } from "@/lib/utils";

export function TeachingTeamSection() {
  const [offset, setOffset] = useState(0);

  const orderedTeachers = TEACHERS.map(
    (_, idx) => TEACHERS[(idx + offset) % TEACHERS.length]
  );

  const handlePrev = () => {
    setOffset((prev) => (prev - 1 + TEACHERS.length) % TEACHERS.length);
  };

  const handleNext = () => {
    setOffset((prev) => (prev + 1) % TEACHERS.length);
  };

  return (
    <section
      id="doi-ngu-giao-vien"
      aria-labelledby="teaching-team-heading"
      className="w-full scroll-mt-[110px] bg-white pb-[52px] pt-[44px] dark:bg-transparent"
    >
      <div className="mx-auto flex w-full max-w-[1280px] flex-col items-center gap-[28px] px-4">
        {/* Header */}
        <ScrollReveal direction="up">
          <div className="flex flex-col items-center gap-[8px] text-center">
            <h2
              id="teaching-team-heading"
              className="text-[24px] font-black leading-[32px] text-[#011337] dark:text-white sm:text-[28px] sm:leading-[36px]"
            >
              ĐỘI NGŨ GIÁO VIÊN &amp; GIA SƯ ĐỒNG HÀNH TẠI MOLYSTUDY
            </h2>
            <p className="max-w-[760px] text-[15px] font-normal leading-[22px] text-[#475569] dark:text-slate-300">
              Những giáo viên và gia sư trực tiếp đồng hành cùng học viên trên nền tảng MolyCSCA &amp; MolyCourse.
            </p>
          </div>
        </ScrollReveal>

        {/* Carousel Row */}
        <div className="flex w-full items-center justify-center gap-[12px] xl:gap-[20px]">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Xem giáo viên trước"
            className="hidden h-[38px] w-[38px] shrink-0 items-center justify-center rounded-full bg-[#011337] transition-all duration-200 hover:scale-110 hover:bg-[#ff7900] hover:shadow-md active:scale-95 dark:border dark:border-slate-700 dark:bg-slate-800 md:flex"
          >
            <Image
              src="/images/figma/icon-arrow-prev.svg"
              alt=""
              width={18}
              height={18}
              unoptimized
              className="block"
            />
          </button>

          <div
            key={offset}
            className="animate-slide-swap grid w-full max-w-[1146px] grid-cols-1 gap-[24px] md:grid-cols-3"
          >
            {orderedTeachers.map((teacher, idx) => (
              <ScrollReveal
                key={teacher.name}
                delayMs={idx * 90}
                direction="up"
                className="h-full"
              >
                <article className="group flex h-full flex-col items-center gap-[10px] rounded-[6px] border-b-[5px] border-l-[5px] border-r border-t border-[#011337] bg-white px-[18px] pb-[22px] pt-[18px] transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_18px_36px_rgba(1,19,55,0.14)] dark:border-r-slate-700 dark:border-t-slate-700 dark:border-b-[#ff7900] dark:border-l-[#ff7900] dark:bg-[#0d1528]/95 dark:hover:shadow-[0_18px_38px_rgba(0,0,0,0.55)]">
                  {/* Portrait Backdrop */}
                  <div
                    className="relative h-[220px] w-full overflow-hidden rounded-[12px]"
                    style={{
                      backgroundImage:
                        "linear-gradient(123.69deg, rgb(1, 19, 55) 0%, rgb(14, 47, 114) 76.923%)",
                    }}
                  >
                    {/* Subtle hover light sheen */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    />

                    {/* Diagonal Cut matching card background */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -left-[20px] top-[152px] flex h-[104px] w-[120%] items-center justify-center"
                    >
                      <div className="h-[64px] w-full -rotate-6 bg-white dark:bg-[#0d1528]" />
                    </div>

                    {/* Brand Tag */}
                    <div className="absolute left-[14px] top-[14px] rounded-[4px] bg-white/14 px-[10px] py-[4px]">
                      <span className="text-[10px] font-bold leading-[14px] tracking-[0.8px] text-white">
                        MOLY CSCA
                      </span>
                    </div>

                    {/* Avatar Circle */}
                    <div className="absolute left-1/2 top-[44px] flex h-[116px] w-[116px] -translate-x-1/2 items-center justify-center rounded-full border-2 border-white/35 bg-white/12 transition-all duration-300 group-hover:scale-105 group-hover:border-[#ff7900]/80 group-hover:bg-white/18">
                      <span className="text-[36px] font-black leading-[42px] text-white">
                        {teacher.initials}
                      </span>
                    </div>
                  </div>

                  <p className="text-center text-[28px] font-black leading-[34px] text-[#ff7900] lg:text-[32px] lg:leading-[38px]">
                    {teacher.specialty}
                  </p>

                  <p className="text-center text-[13px] font-medium leading-[18px] text-[#475569] dark:text-slate-300">
                    {teacher.role}
                  </p>

                  <h3 className="text-center text-[22px] font-extrabold leading-[28px] text-[#011337] dark:text-white">
                    {teacher.name}
                  </h3>

                  <p className="min-h-[40px] text-center text-[13px] font-normal leading-[20px] text-[#475569] dark:text-slate-300">
                    {teacher.bio}
                  </p>
                </article>
              </ScrollReveal>
            ))}
          </div>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Xem giáo viên tiếp theo"
            className="hidden h-[38px] w-[38px] shrink-0 items-center justify-center rounded-full bg-[#011337] transition-all duration-200 hover:scale-110 hover:bg-[#ff7900] hover:shadow-md active:scale-95 dark:border dark:border-slate-700 dark:bg-slate-800 md:flex"
          >
            <Image
              src="/images/figma/icon-arrow-next.svg"
              alt=""
              width={18}
              height={18}
              unoptimized
              className="block"
            />
          </button>
        </div>

        {/* Interactive Synced Dots Indicator */}
        <div
          role="tablist"
          aria-label="Chọn vị trí hiển thị đội ngũ giáo viên"
          className="flex items-center justify-center gap-[8px]"
        >
          {TEACHERS.map((teacher, index) => {
            const isActive = offset === index;
            return (
              <button
                key={teacher.name}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`Hiển thị từ ${teacher.name}`}
                onClick={() => setOffset(index)}
                className={cn(
                  "h-[9px] rounded-full transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]",
                  isActive
                    ? "w-[26px] bg-[#ff7900] shadow-[0_0_8px_rgba(255,121,0,0.45)]"
                    : "w-[9px] bg-[#cbd5e1] hover:bg-[#94a3b8] dark:bg-slate-600 dark:hover:bg-slate-400"
                )}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
