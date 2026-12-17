"use client";

import Image from "next/image";
import { SITE_CONFIG } from "@/lib/seo/site";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { ConsultationForm } from "@/components/home/ConsultationForm";

export function ConsultationSection() {
  return (
    <section
      id="dang-ky-tu-van"
      aria-labelledby="consultation-heading"
      className="moly-doodle-light w-full scroll-mt-[96px] bg-[#eaf2ff] pt-[64px] dark:bg-transparent"
    >
      <div className="mx-auto flex w-full max-w-[1170px] flex-col items-stretch gap-[36px] px-4 lg:flex-row lg:items-end lg:gap-[46px] xl:px-0">
        {/* Left Info Column */}
        <ScrollReveal
          direction="left"
          className="flex w-full shrink-0 flex-col items-start gap-[20px] pb-[12px] lg:w-[560px] lg:pb-[46px]"
        >
          <div className="inline-flex rounded-[4px] bg-[#011337] px-[12px] py-[5px] dark:bg-[#16274a]">
            <span className="text-[11px] font-extrabold leading-normal tracking-[0.7px] text-[#ff7900]">
              BẮT ĐẦU TỪ MỤC TIÊU CỦA BẠN
            </span>
          </div>

          <h2
            id="consultation-heading"
            className="text-[26px] font-black leading-[35px] text-[#011337] dark:text-white sm:text-[30px] sm:leading-[40px]"
          >
            <span className="block">Cùng MolyStudy tìm</span>
            <span className="block">lộ trình ôn thi CSCA phù hợp.</span>
          </h2>

          {/* Moly Artwork Preview */}
          <div className="group relative h-[210px] w-full overflow-hidden rounded-[10px] border-b-[5px] border-l-[5px] border-r border-t border-[#011337] shadow-[0_10px_24px_rgba(1,19,55,0.12)] dark:border-r-slate-700 dark:border-t-slate-700 dark:border-b-[#ff7900] dark:border-l-[#ff7900]">
            <Image
              src="/images/figma/moly-artwork-preview.png"
              alt="Hành trình chinh phục kỳ thi CSCA và du học Trung Quốc cùng MolyStudy"
              fill
              sizes="(max-width: 1024px) 100vw, 560px"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              priority={false}
            />
          </div>

          {/* Direct Contact Box */}
          <div className="flex w-full flex-wrap items-center justify-between gap-4 rounded-[8px] border border-[#dce4f0] bg-white px-[20px] py-[16px] shadow-[0_4px_14px_rgba(1,19,55,0.04)] dark:border-slate-700/80 dark:bg-[#0d1528]/94">
            <div className="flex flex-col items-start gap-[3px]">
              <span className="text-[10.5px] font-bold leading-normal tracking-[0.5px] text-[#64748b] dark:text-slate-400">
                TƯ VẤN TRỰC TIẾP QUA ZALO / HOTLINE
              </span>
              <a
                href={SITE_CONFIG.hotlineHref}
                className="text-[22px] font-black leading-normal text-[#011337] transition-colors hover:text-[#ff7900] dark:text-white"
              >
                {SITE_CONFIG.hotlineDisplay}
              </a>
            </div>

            <div className="flex items-center gap-[8px]">
              <a
                href={SITE_CONFIG.zaloUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-[5px] bg-[#eaf2ff] px-[12px] py-[6px] text-[12px] font-bold text-[#011337] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#011337] hover:text-white dark:bg-[#16274a] dark:text-slate-100 dark:hover:bg-[#ff7900]"
              >
                Zalo
              </a>
              <a
                href={SITE_CONFIG.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-[5px] bg-[#eaf2ff] px-[12px] py-[6px] text-[12px] font-bold text-[#011337] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#011337] hover:text-white dark:bg-[#16274a] dark:text-slate-100 dark:hover:bg-[#ff7900]"
              >
                Facebook
              </a>
              <a
                href={SITE_CONFIG.tiktokUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-[5px] bg-[#eaf2ff] px-[12px] py-[6px] text-[12px] font-bold text-[#011337] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#011337] hover:text-white dark:bg-[#16274a] dark:text-slate-100 dark:hover:bg-[#ff7900]"
              >
                TikTok
              </a>
            </div>
          </div>
        </ScrollReveal>

        {/* Right Navy Form Card */}
        <ScrollReveal
          direction="right"
          delayMs={100}
          className="w-full lg:w-[564px] lg:shrink-0"
        >
          <ConsultationForm
            listenToPrefillEvent
            className="rounded-t-[12px] py-[38px] shadow-[0_-4px_30px_rgba(1,19,55,0.18)]"
          />
        </ScrollReveal>
      </div>
    </section>
  );
}
