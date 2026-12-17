"use client";

import Image from "next/image";
import { useState } from "react";
import { FAQ_ITEMS } from "@/lib/data/home";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { cn } from "@/lib/utils";

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <section
      id="cau-hoi-thuong-gap"
      aria-labelledby="faq-heading"
      className="moly-doodle-light w-full scroll-mt-[110px] bg-[#f3f5f9] pb-[60px] pt-[56px] dark:bg-transparent"
    >
      <div className="mx-auto flex w-full max-w-[900px] flex-col items-start gap-[12px] px-4 xl:px-0">
        <ScrollReveal direction="up">
          <h2
            id="faq-heading"
            className="text-[22px] font-black leading-[30px] text-[#011337] dark:text-white sm:text-[26px] sm:leading-[34px]"
          >
            Câu hỏi thường gặp về kỳ thi &amp; lộ trình học CSCA
          </h2>
        </ScrollReveal>

        {FAQ_ITEMS.map((item, index) => {
          const isOpen = openIndex === index;
          return (
            <ScrollReveal
              key={item.question}
              delayMs={index * 60}
              direction="up"
              className="w-full"
            >
              <div
                className={cn(
                  "w-full rounded-[6px] bg-white transition-all duration-300 dark:border dark:border-slate-800 dark:bg-[#0d1528]/94",
                  isOpen
                    ? "border-l-[3px] border-[#011337] px-[22px] pb-[20px] pt-[18px] shadow-[0_6px_18px_rgba(1,19,55,0.06)] dark:border-l-[3px] dark:border-l-[#ff7900] dark:shadow-[0_10px_24px_rgba(0,0,0,0.4)]"
                    : "px-[22px] py-[16px] hover:shadow-[0_4px_12px_rgba(1,19,55,0.05)] dark:hover:border-slate-700"
                )}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() =>
                    setOpenIndex((prev) => (prev === index ? -1 : index))
                  }
                  className="group flex w-full items-center gap-[14px] text-left"
                >
                  <span className="shrink-0 transition-transform duration-200">
                    {isOpen ? (
                      <Image
                        src="/images/figma/icon-faq-chevron-up.svg"
                        alt=""
                        width={18}
                        height={18}
                        unoptimized
                        className="block dark:brightness-0 dark:invert"
                      />
                    ) : (
                      <Image
                        src="/images/figma/icon-faq-chevron-down.svg"
                        alt=""
                        width={18}
                        height={18}
                        unoptimized
                        className="block transition-transform duration-200 group-hover:translate-y-0.5 dark:brightness-0 dark:invert"
                      />
                    )}
                  </span>
                  <h3
                    className={cn(
                      "leading-[22px] transition-colors duration-200",
                      isOpen
                        ? "text-[15.5px] font-bold text-[#1b4396] dark:text-sky-300"
                        : "text-[15px] font-semibold text-[#0b1528] group-hover:text-[#1b4396] dark:text-slate-100 dark:group-hover:text-[#ff7900]"
                    )}
                  >
                    {item.question}
                  </h3>
                </button>

                <div className="moly-accordion-content" data-open={isOpen}>
                  <div className="moly-accordion-inner">
                    <div className="pl-[32px] pt-[10px]">
                      <p className="text-[14px] font-normal leading-[22px] text-[#475569] dark:text-slate-300">
                        {item.answer}
                        {item.ctaHighlight && (
                          <a
                            href="#dang-ky-tu-van"
                            className="font-bold text-[#ff7900] hover:underline"
                          >
                            {item.ctaHighlight}
                          </a>
                        )}
                      </p>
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
