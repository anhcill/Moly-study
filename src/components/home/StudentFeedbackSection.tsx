"use client";

import Image from "next/image";
import { useState } from "react";
import { X } from "lucide-react";
import { TESTIMONIALS } from "@/lib/data/home";
import { SITE_CONFIG } from "@/lib/seo/site";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export function StudentFeedbackSection() {
  const [videoModalOpen, setVideoModalOpen] = useState(false);

  return (
    <section
      id="cam-nhan-hoc-vien"
      aria-labelledby="student-feedback-heading"
      className="w-full scroll-mt-[110px] bg-white pb-[56px] pt-[32px] dark:bg-transparent"
    >
      <div className="mx-auto flex w-full max-w-[1170px] flex-col items-center gap-[26px] px-4 xl:px-0">
        {/* Header */}
        <ScrollReveal direction="up">
          <div className="flex flex-col items-center gap-[8px] text-center">
            <h2
              id="student-feedback-heading"
              className="text-[24px] font-black leading-[32px] text-[#011337] dark:text-white sm:text-[28px] sm:leading-[36px]"
            >
              Học viên nói gì về MolyStudy
            </h2>
            <p className="max-w-[760px] text-[14.5px] font-normal leading-[22px] text-[#475569] dark:text-slate-300">
              Hành trình học qua góc nhìn người học — nội dung minh họa bố cục, sẵn sàng thay bằng chia sẻ xác thực.
            </p>
          </div>
        </ScrollReveal>

        {/* Testimonials Split */}
        <div className="flex w-full flex-col items-center gap-[24px] lg:flex-row">
          {/* Video Showcase Card */}
          <ScrollReveal direction="left" className="w-full lg:w-[370px] lg:shrink-0">
            <button
              type="button"
              onClick={() => setVideoModalOpen(true)}
              className="group relative h-[224px] w-full overflow-hidden rounded-[8px] text-left shadow-[0_10px_26px_rgba(1,19,55,0.16)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_34px_rgba(1,19,55,0.24)]"
              style={{
                backgroundImage:
                  "linear-gradient(127.86deg, rgb(1, 19, 55) 0%, rgb(16, 46, 107) 80%)",
              }}
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(255,121,0,0.2),transparent_62%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              />

              <div className="absolute left-[18px] top-[18px] rounded-[4px] bg-[#ff7900] px-[10px] py-[5px]">
                <span className="text-[10px] font-extrabold leading-normal tracking-[0.6px] text-white">
                  VIDEO TRẢI NGHIỆM
                </span>
              </div>

              {/* Play Button with Pulsing Ripple Ring */}
              <div className="absolute left-1/2 top-[74px] flex h-[58px] w-[58px] -translate-x-1/2 items-center justify-center">
                <span
                  aria-hidden="true"
                  className="animate-ping-soft pointer-events-none absolute inset-0 rounded-full bg-red-500/70"
                />
                <span className="relative z-10 flex h-[58px] w-[58px] items-center justify-center rounded-full border-[3px] border-white/90 bg-[#ff0000] shadow-lg transition-transform duration-300 group-hover:scale-110">
                  <Image
                    src="/images/figma/icon-play.svg"
                    alt="Xem video trải nghiệm"
                    width={22}
                    height={22}
                    unoptimized
                    className="block"
                  />
                </span>
              </div>

              <div className="absolute inset-x-[20px] top-[158px] text-center text-[14px] font-bold leading-[20px] text-white">
                <p>Trải nghiệm lớp học trực tuyến &amp;</p>
                <p>luyện đề mô phỏng trên MolyCSCA</p>
              </div>
            </button>
          </ScrollReveal>

          {/* Review Cards + Dots */}
          <div className="flex w-full flex-1 flex-col items-center gap-[16px]">
            <div className="grid w-full grid-cols-1 gap-[18px] md:grid-cols-2">
              {TESTIMONIALS.map((review, idx) => (
                <ScrollReveal
                  key={review.avatar}
                  delayMs={(idx + 1) * 90}
                  direction="up"
                  className="h-full"
                >
                  <article className="group flex h-full items-start gap-[14px] rounded-[6px] bg-white py-[20px] pl-[20px] pr-[14px] drop-shadow-[0px_4px_7px_rgba(1,19,55,0.1)] transition-all duration-300 hover:-translate-y-1 hover:drop-shadow-[0px_12px_20px_rgba(1,19,55,0.14)] dark:border dark:border-slate-700/80 dark:bg-[#0d1528]/94 dark:drop-shadow-[0_10px_24px_rgba(0,0,0,0.45)]">
                    <div className="flex flex-1 flex-col items-start gap-[12px]">
                      <div className="flex items-center gap-[12px]">
                        <div className="flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-full bg-[#eaf2ff] transition-colors duration-200 group-hover:bg-[#011337] dark:bg-[#16274a] dark:group-hover:bg-[#ff7900]">
                          <span className="text-[14px] font-extrabold leading-none text-[#011337] transition-colors duration-200 group-hover:text-white dark:text-sky-200">
                            {review.avatar}
                          </span>
                        </div>
                        <div className="flex flex-col items-start gap-[3px] text-[14px] font-bold">
                          <p className="leading-[19px] text-[#0b1528] dark:text-white">
                            {review.name}
                          </p>
                          <p
                            aria-label="Đánh giá 5 trên 5 sao"
                            className="leading-[16px] tracking-[2px] text-[#f5b700]"
                          >
                            ★★★★★
                          </p>
                        </div>
                      </div>

                      <p className="text-[13.5px] italic leading-[22px] text-[#475569] dark:text-slate-300">
                        {review.quote}
                      </p>
                    </div>

                    {/* Navy Scrollbar Indicator */}
                    <div
                      aria-hidden="true"
                      className="h-[96px] w-[4px] shrink-0 rounded-[2px] bg-[#011337] transition-colors duration-300 group-hover:bg-[#ff7900] dark:bg-[#ff7900]/85"
                    />
                  </article>
                </ScrollReveal>
              ))}
            </div>

            <div className="flex items-center justify-center">
              <Image
                src="/images/figma/review-dots.svg"
                alt=""
                width={42}
                height={10}
                unoptimized
                className="block dark:brightness-0 dark:invert"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Video Preview Modal */}
      {videoModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Trải nghiệm lớp học MolyStudy và MolyCSCA"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#011337]/75 p-4 backdrop-blur-xs"
          onClick={() => setVideoModalOpen(false)}
        >
          <div
            className="animate-modal-in relative w-full max-w-[640px] rounded-[10px] border border-white/20 bg-[#011337] p-6 text-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setVideoModalOpen(false)}
              aria-label="Đóng cửa sổ"
              className="absolute right-4 top-4 rounded-full bg-white/10 p-2 text-white transition-colors hover:bg-white/20"
            >
              <X className="h-4 w-4" />
            </button>
            <span className="inline-block rounded bg-[#ff7900] px-2.5 py-1 text-[11px] font-extrabold tracking-wider">
              VIDEO TRẢI NGHIỆM
            </span>
            <h3 className="mt-3 text-[20px] font-extrabold">
              Trải nghiệm lớp học trực tuyến &amp; luyện đề mô phỏng trên MolyCSCA
            </h3>
            <p className="mt-2 text-[14px] leading-[22px] text-[#dce7fa]">
              Video giới thiệu thực tế sẽ được gắn trực tiếp tại đây. Bạn có thể trải nghiệm ngay hệ thống thi thử mô phỏng CSCA miễn phí trên MolyCSCA hoặc đăng ký học thử cùng mentor MolyStudy.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={SITE_CONFIG.ecosystem.molycsca}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-shimmer rounded-[6px] bg-[#16a34a] px-5 py-2.5 text-[13px] font-bold text-white transition-all hover:-translate-y-0.5 hover:bg-[#15803d]"
              >
                TRẢI NGHIỆM MOLYCSCA.COM →
              </a>
              <a
                href="#dang-ky-tu-van"
                onClick={() => setVideoModalOpen(false)}
                className="btn-shimmer rounded-[6px] bg-[#ff7900] px-5 py-2.5 text-[13px] font-bold text-white transition-all hover:-translate-y-0.5 hover:bg-[#e56d00]"
              >
                ĐĂNG KÝ TƯ VẤN LỘ TRÌNH
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
