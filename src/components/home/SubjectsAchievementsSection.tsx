"use client";

import { ACHIEVEMENT_SLOTS, SUBJECT_PILLS } from "@/lib/data/home";
import { triggerConsultationPrefill } from "@/lib/consultation-prefill";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export function SubjectsAchievementsSection() {
  return (
    <section
      id="nhom-mon-csca"
      aria-labelledby="subjects-achievements-heading"
      className="w-full scroll-mt-[110px] bg-white pb-[46px] pt-[34px] dark:bg-transparent"
    >
      <div
        id="thanh-tich-hoc-vien"
        className="mx-auto flex w-full max-w-[1170px] scroll-mt-[110px] flex-col items-center gap-[22px] px-4 xl:px-0"
      >
        <ScrollReveal direction="up">
          <h2
            id="subjects-achievements-heading"
            className="text-center text-[22px] font-black leading-[30px] text-[#011337] dark:text-white sm:text-[26px] sm:leading-[34px]"
          >
            05 NHÓM MÔN THI CSCA &amp; KHÔNG GIAN THÀNH TÍCH HỌC VIÊN
          </h2>
        </ScrollReveal>

        {/* 5 Orange Subject Pills */}
        <div className="grid w-full grid-cols-1 gap-[12px] sm:grid-cols-2 lg:grid-cols-5 lg:gap-[14px]">
          {SUBJECT_PILLS.map((pill, idx) => (
            <ScrollReveal key={pill.label} delayMs={idx * 75} direction="up">
              <button
                type="button"
                onClick={() =>
                  triggerConsultationPrefill({ subjectGroup: pill.subjectValue })
                }
                className="btn-shimmer flex w-full items-center justify-center rounded-[6px] bg-[#ff7900] px-[16px] py-[14px] text-[14px] font-bold leading-[20px] text-white shadow-[0_6px_16px_rgba(255,121,0,0.22)] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:bg-[#e56d00] hover:shadow-[0_12px_24px_rgba(255,121,0,0.36)] active:translate-y-0 active:scale-[0.98]"
              >
                <span className="whitespace-nowrap">{pill.label}</span>
              </button>
            </ScrollReveal>
          ))}
        </div>

        {/* Achievement Proof Slots */}
        <div className="grid w-full grid-cols-1 gap-[20px] md:grid-cols-2">
          {ACHIEVEMENT_SLOTS.map((slot, idx) => (
            <ScrollReveal key={slot.title} delayMs={idx * 100} direction="up">
              <div className="group flex items-center gap-[18px] rounded-[6px] border border-[#dce4f0] bg-[#f3f5f9] px-[22px] py-[18px] transition-all duration-300 hover:-translate-y-1 hover:border-[#011337]/30 hover:bg-white hover:shadow-[0_10px_24px_rgba(1,19,55,0.08)] dark:border-slate-700/80 dark:bg-[#0d1528]/94 dark:hover:border-[#ff7900]/50 dark:hover:bg-[#121e38]">
                <div className="flex shrink-0 flex-col items-center justify-center rounded-[6px] bg-[#011337] px-[16px] py-[10px] transition-transform duration-300 group-hover:scale-105 dark:bg-[#16274a]">
                  <span className="text-[18px] font-black leading-normal text-[#ff7900]">
                    {slot.score}
                  </span>
                  <span className="text-[9px] font-bold leading-normal text-white">
                    {slot.status}
                  </span>
                </div>
                <div className="flex flex-1 flex-col items-start gap-[4px] text-[13px]">
                  <h3 className="font-extrabold leading-normal text-[#011337] dark:text-white">
                    {slot.title}
                  </h3>
                  <p className="leading-[19px] text-[#475569] dark:text-slate-300">
                    {slot.description}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
