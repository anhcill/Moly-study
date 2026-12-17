"use client";

import { useState } from "react";
import {
  FEATURED_COURSES,
  SECONDARY_PROGRAMS,
  type CourseFilter,
} from "@/lib/data/home";
import { triggerConsultationPrefill } from "@/lib/consultation-prefill";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { cn } from "@/lib/utils";

const FILTER_TABS: Array<{ id: CourseFilter; label: string }> = [
  { id: "all", label: "TẤT CẢ CHƯƠNG TRÌNH" },
  { id: "online", label: "LỚP ONLINE" },
  { id: "video", label: "KHÓA VIDEO MOLYCOURSE" },
];

export function CoursesOverviewSection() {
  const [activeFilter, setActiveFilter] = useState<CourseFilter>("all");

  const visibleFeatured =
    activeFilter === "video"
      ? []
      : FEATURED_COURSES.filter(
          (c) => activeFilter === "all" || c.category === activeFilter
        );

  const visibleSecondary = SECONDARY_PROGRAMS.filter(
    (p) => activeFilter === "all" || p.category === activeFilter
  );

  return (
    <section
      id="khoa-hoc-csca"
      aria-labelledby="courses-heading"
      className="w-full scroll-mt-[110px] bg-white py-[56px] dark:bg-transparent"
    >
      <div className="mx-auto flex w-full max-w-[1170px] flex-col items-center gap-[26px] px-4 xl:px-0">
        {/* Header */}
        <ScrollReveal direction="up">
          <div className="flex flex-col items-center gap-[10px] text-center">
            <h2
              id="courses-heading"
              className="text-[24px] font-black leading-[32px] text-[#011337] dark:text-white sm:text-[28px] sm:leading-[36px]"
            >
              KHÓA HỌC LUYỆN THI CSCA TẠI MOLYSTUDY
            </h2>
            <p className="max-w-[820px] text-[15px] font-normal leading-[22px] text-[#475569] dark:text-slate-300">
              Mỗi mục tiêu, một lộ trình phù hợp — kết hợp lớp online cùng giáo viên và khóa video chủ động trên MolyCourse.
            </p>

            {/* Filter Tabs */}
            <div
              role="tablist"
              aria-label="Lọc chương trình học CSCA"
              className="flex flex-wrap items-center justify-center gap-[10px] pt-[6px]"
            >
              {FILTER_TABS.map((tab) => {
                const isActive = activeFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveFilter(tab.id)}
                    className={cn(
                      "rounded-[5px] px-[18px] py-[9px] text-[12px] font-bold leading-normal tracking-[0.4px] transition-all duration-200 active:scale-[0.97]",
                      isActive
                        ? "bg-[#011337] text-white shadow-[0_6px_14px_rgba(1,19,55,0.2)] dark:bg-[#ff7900]"
                        : "bg-[#f3f5f9] text-[#011337] hover:-translate-y-0.5 hover:bg-[#e5ecf6] dark:border dark:border-slate-700/80 dark:bg-[#0d1528]/90 dark:text-slate-200 dark:hover:bg-[#162442]"
                    )}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>
        </ScrollReveal>

        {/* Featured 3-Column Courses Row */}
        {visibleFeatured.length > 0 && (
          <div
            key={`featured-${activeFilter}`}
            className="animate-slide-swap grid w-full grid-cols-1 gap-[24px] md:grid-cols-3"
          >
            {visibleFeatured.map((course, idx) => (
              <ScrollReveal
                key={course.code}
                delayMs={idx * 90}
                direction="up"
                className="h-full"
              >
                <article className="group flex h-full flex-col items-start gap-[14px] rounded-[8px] border-[1.5px] border-[#dce4f0] bg-white p-[24px] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#011337]/40 hover:shadow-[0px_14px_30px_rgba(1,19,55,0.1)] dark:border-slate-700/80 dark:bg-[#0d1528]/94 dark:hover:border-[#ff7900]/60 dark:hover:shadow-[0_16px_34px_rgba(0,0,0,0.5)]">
                  <div className="flex w-full items-center justify-between">
                    <span className="text-[12px] font-extrabold leading-[16px] text-[#1b4396] dark:text-sky-300">
                      {course.code}
                    </span>
                    <span className="rounded-[4px] bg-[#eaf2ff] px-[10px] py-[4px] text-[11px] font-bold leading-[14px] text-[#011337] transition-colors duration-200 group-hover:bg-[#011337] group-hover:text-white dark:bg-[#16274a] dark:text-sky-200 dark:group-hover:bg-[#ff7900] dark:group-hover:text-white">
                      {course.modeBadge}
                    </span>
                  </div>

                  <h3 className="text-[20px] font-extrabold leading-[27px] text-[#011337] dark:text-white">
                    <span className="block">{course.headlineLines[0]}</span>
                    <span className="block">{course.headlineLines[1]}</span>
                  </h3>

                  <p className="min-h-[42px] text-[13.5px] font-normal leading-[21px] text-[#475569] dark:text-slate-300">
                    {course.description}
                  </p>

                  <ul className="flex w-full flex-col text-[13px] font-medium leading-[22px] text-[#0b1528] dark:text-slate-200">
                    {course.bullets.map((bullet) => (
                      <li key={bullet}>• &nbsp;{bullet}</li>
                    ))}
                  </ul>

                  <div className="mt-auto h-px w-full bg-[#dce4f0] dark:bg-slate-800" />

                  <button
                    type="button"
                    onClick={() =>
                      triggerConsultationPrefill({
                        subjectGroup: course.subjectValue,
                        learningMode: "Lớp Online cùng giáo viên",
                      })
                    }
                    className="inline-flex items-center text-[14px] font-bold leading-[20px] text-[#ff7900] transition-all duration-200 group-hover:translate-x-1 hover:text-[#e56d00]"
                  >
                    {course.ctaText}
                  </button>
                </article>
              </ScrollReveal>
            ))}
          </div>
        )}

        {/* Secondary Compact Programs Row */}
        {visibleSecondary.length > 0 && (
          <div
            key={`secondary-${activeFilter}`}
            className={cn(
              "animate-slide-swap grid w-full grid-cols-1 gap-[24px]",
              visibleSecondary.length === 2 ? "md:grid-cols-2" : "md:grid-cols-1"
            )}
          >
            {visibleSecondary.map((program, idx) => (
              <ScrollReveal
                key={program.code}
                delayMs={idx * 100}
                direction="up"
                className="h-full"
              >
                <article className="group flex h-full flex-col items-start gap-[10px] rounded-[6px] border-l-4 border-[#011337] bg-[#f3f5f9] px-[26px] py-[22px] transition-all duration-300 hover:-translate-y-1 hover:bg-[#eaf2ff] hover:shadow-[0_10px_24px_rgba(1,19,55,0.08)] dark:border-y dark:border-r dark:border-slate-800 dark:border-l-4 dark:border-l-[#ff7900] dark:bg-[#0d1528]/94 dark:hover:bg-[#121e38]">
                  <div className="flex w-full items-center justify-between">
                    <span className="text-[12px] font-extrabold leading-normal text-[#1b4396] dark:text-sky-300">
                      {program.code}
                    </span>
                    <span className="rounded-[4px] bg-[#011337] px-[10px] py-[4px] text-[10.5px] font-bold leading-normal text-white transition-colors duration-200 group-hover:bg-[#ff7900] dark:bg-[#16274a]">
                      {program.badge}
                    </span>
                  </div>

                  <h3 className="text-[19px] font-extrabold leading-[25px] text-[#011337] dark:text-white">
                    {program.headline}
                  </h3>

                  <p className="min-h-[42px] text-[13.5px] font-normal leading-[21px] text-[#475569] dark:text-slate-300">
                    {program.description}
                  </p>

                  <button
                    type="button"
                    onClick={() =>
                      triggerConsultationPrefill({
                        subjectGroup: program.subjectValue,
                        learningMode: program.modeValue,
                      })
                    }
                    className="inline-flex items-center text-[13.5px] font-bold leading-normal text-[#ff7900] transition-all duration-200 group-hover:translate-x-1 hover:text-[#e56d00]"
                  >
                    {program.ctaText}
                  </button>
                </article>
              </ScrollReveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
