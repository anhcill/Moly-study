"use client";

import Image from "next/image";
import { useState } from "react";
import { LEARNING_MODE_OPTIONS, SUBJECT_OPTIONS } from "@/lib/data/home";
import { openConsultationModal } from "@/lib/consultation-prefill";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { cn } from "@/lib/utils";

export function RoadmapSelectorSection() {
  const [selectedSubject, setSelectedSubject] = useState<string>(
    SUBJECT_OPTIONS[0].id
  );
  const [selectedMode, setSelectedMode] = useState<string>(
    LEARNING_MODE_OPTIONS[0].id
  );

  return (
    <section
      id="chon-lo-trinh"
      aria-labelledby="roadmap-selector-heading"
      className="moly-doodle-light w-full scroll-mt-[110px] bg-[#eaf2ff] pb-[56px] pt-[52px] dark:bg-transparent"
    >
      <div className="mx-auto flex w-full max-w-[1170px] flex-col items-center gap-[26px] px-4 xl:px-0">
        {/* Section Header */}
        <ScrollReveal className="w-full" direction="up">
          <div className="relative flex w-full flex-col items-center justify-center gap-3">
            <h2
              id="roadmap-selector-heading"
              className="max-w-[680px] text-center text-[24px] font-extrabold leading-[33px] text-[#011337] dark:text-white sm:text-[28px] sm:leading-[37px]"
            >
              <span className="block">Lộ trình luyện thi CSCA</span>
              <span className="block">
                theo đúng môn học &amp; mục tiêu của bạn
              </span>
            </h2>
            <a
              href="#nhom-mon-csca"
              className="group inline-flex items-center text-[14px] font-bold leading-[20px] text-[#1b4396] transition-colors hover:text-[#ff7900] dark:text-sky-300 dark:hover:text-[#ff7900] lg:absolute lg:right-0 lg:top-[28px]"
            >
              <span>Tìm hiểu kỳ thi CSCA</span>
              <span className="ml-1.5 inline-block transition-transform duration-200 group-hover:translate-x-1">
                →
              </span>
            </a>
          </div>
        </ScrollReveal>

        {/* Selector Card */}
        <ScrollReveal className="w-full" delayMs={100} direction="scale">
          <div className="flex w-full flex-col items-center gap-[24px] rounded-[8px] bg-white px-[20px] pb-[34px] pt-[32px] shadow-[0px_6px_18px_0px_rgba(1,19,55,0.06)] dark:border dark:border-slate-800 dark:bg-[#0d1528]/94 dark:shadow-[0_14px_34px_rgba(0,0,0,0.45)] sm:px-[36px]">
            {/* Group 1: Subjects */}
            <div className="flex w-full flex-col items-start gap-[14px]">
              <p className="text-[16px] font-bold leading-[22px] text-[#011337] dark:text-white">
                1. Hãy chọn nhóm môn CSCA bạn cần chuẩn bị
              </p>
              <div
                role="radiogroup"
                aria-label="Chọn nhóm môn CSCA"
                className="grid w-full grid-cols-1 gap-[14px] md:grid-cols-2 lg:grid-cols-3 lg:gap-[16px]"
              >
                {SUBJECT_OPTIONS.map((option) => {
                  const isSelected = selectedSubject === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      onClick={() => setSelectedSubject(option.id)}
                      className={cn(
                        "flex items-start gap-[12px] rounded-[6px] px-[18px] py-[16px] text-left transition-all duration-200 active:scale-[0.99]",
                        isSelected
                          ? "border-2 border-[#011337] bg-[#eaf2ff] shadow-[0_6px_16px_rgba(1,19,55,0.08)] dark:border-[#ff7900] dark:bg-[#142342]"
                          : "border-[1.5px] border-[#dce4f0] bg-white hover:-translate-y-0.5 hover:border-[#94a3b8] hover:shadow-[0_6px_14px_rgba(1,19,55,0.05)] dark:border-slate-700/80 dark:bg-[#111c34] dark:hover:border-slate-500"
                      )}
                    >
                      <span
                        className={cn(
                          "mt-[1px] shrink-0 transition-transform duration-200",
                          isSelected && "scale-110"
                        )}
                      >
                        <Image
                          src={
                            isSelected
                              ? "/images/figma/radio-circle-checked.svg"
                              : "/images/figma/radio-circle-unchecked.svg"
                          }
                          alt=""
                          width={18}
                          height={18}
                          unoptimized
                          className="block dark:brightness-0 dark:invert"
                        />
                      </span>
                      <span className="flex flex-col gap-[3px]">
                        <span className="text-[15px] font-bold leading-[20px] text-[#0b1528] dark:text-white">
                          {option.title}
                        </span>
                        <span className="text-[13px] font-normal leading-[18px] text-[#475569] dark:text-slate-300">
                          {option.subtitle}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Group 2: Learning Mode */}
            <div className="flex w-full flex-col items-start gap-[14px]">
              <p className="text-[16px] font-bold leading-[22px] text-[#011337] dark:text-white">
                2. Chọn hình thức học phù hợp với nhịp học của bạn
              </p>
              <div
                role="radiogroup"
                aria-label="Chọn hình thức học"
                className="grid w-full grid-cols-1 gap-[14px] md:grid-cols-3 lg:gap-[16px]"
              >
                {LEARNING_MODE_OPTIONS.map((option) => {
                  const isSelected = selectedMode === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      onClick={() => setSelectedMode(option.id)}
                      className={cn(
                        "flex items-start gap-[12px] rounded-[6px] px-[18px] py-[16px] text-left transition-all duration-200 active:scale-[0.99]",
                        isSelected
                          ? "border-2 border-[#011337] bg-[#eaf2ff] shadow-[0_6px_16px_rgba(1,19,55,0.08)] dark:border-[#ff7900] dark:bg-[#142342]"
                          : "border-[1.5px] border-[#dce4f0] bg-white hover:-translate-y-0.5 hover:border-[#94a3b8] hover:shadow-[0_6px_14px_rgba(1,19,55,0.05)] dark:border-slate-700/80 dark:bg-[#111c34] dark:hover:border-slate-500"
                      )}
                    >
                      <span
                        className={cn(
                          "mt-[1px] shrink-0 transition-transform duration-200",
                          isSelected && "scale-110"
                        )}
                      >
                        <Image
                          src={
                            isSelected
                              ? "/images/figma/radio-circle-checked.svg"
                              : "/images/figma/radio-circle-unchecked.svg"
                          }
                          alt=""
                          width={18}
                          height={18}
                          unoptimized
                          className="block dark:brightness-0 dark:invert"
                        />
                      </span>
                      <span className="flex flex-col gap-[3px]">
                        <span className="text-[15px] font-bold leading-[20px] text-[#0b1528] dark:text-white">
                          {option.title}
                        </span>
                        <span className="text-[13px] font-normal leading-[18px] text-[#475569] dark:text-slate-300">
                          {option.subtitle}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Consult Roadmap CTA */}
            <button
              type="button"
              onClick={() =>
                openConsultationModal({
                  subjectGroup: selectedSubject,
                  learningMode: selectedMode,
                })
              }
              className="btn-shimmer flex min-h-[62px] w-full max-w-[520px] cursor-pointer flex-col items-center justify-center rounded-[6px] bg-[#ff7900] px-[24px] py-[12px] text-center text-[13.5px] font-bold leading-[20px] text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#e56d00] hover:shadow-[0_12px_26px_rgba(255,121,0,0.34)] active:translate-y-0 sm:text-[14px]"
            >
              <span>XÁC ĐỊNH MÔN THI VÀ HÌNH THỨC HỌC</span>
              <span>CLICK VÀO ĐÂY ĐỂ NHẬN TƯ VẤN LỘ TRÌNH MIỄN PHÍ</span>
            </button>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
