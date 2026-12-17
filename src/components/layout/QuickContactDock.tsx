"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { SITE_CONFIG } from "@/lib/seo/site";
import { cn } from "@/lib/utils";

export function QuickContactDock() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowScrollTop(window.scrollY > 360);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <aside
        aria-label="Liên hệ tư vấn nhanh"
        className="fixed right-[18px] top-[299px] z-40 hidden flex-col items-center gap-[8px] xl:flex"
      >
        <div className="rounded-[4px] bg-[#ff7900] px-[7px] py-[3px] shadow-sm">
          <span className="text-[10px] font-extrabold leading-normal text-white">
            Tư vấn
          </span>
        </div>

        {/* Form button + slide-out tooltip */}
        <a
          href="#dang-ky-tu-van"
          aria-label="Đăng ký tư vấn lộ trình"
          className="group relative flex h-[44px] w-[44px] items-center justify-center rounded-full border-2 border-white/35 bg-[#0b2a6b] shadow-md transition-all duration-200 hover:scale-110 hover:shadow-[0_8px_18px_rgba(11,42,107,0.4)]"
        >
          <span className="pointer-events-none absolute right-[54px] translate-x-2 whitespace-nowrap rounded-[6px] bg-[#011337] px-3 py-1.5 text-[12px] font-bold text-white opacity-0 shadow-lg transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100">
            Đăng ký tư vấn
          </span>
          <Image
            src="/images/figma/icon-form.svg"
            alt=""
            width={18}
            height={18}
            unoptimized
            className="block"
          />
        </a>

        {/* Zalo button + slide-out tooltip */}
        <a
          href={SITE_CONFIG.zaloUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Nhắn Zalo MolyStudy"
          className="group relative flex h-[44px] w-[44px] items-center justify-center rounded-full border-2 border-white/35 bg-[#0068ff] shadow-md transition-all duration-200 hover:scale-110 hover:shadow-[0_8px_18px_rgba(0,104,255,0.45)]"
        >
          <span className="pointer-events-none absolute right-[54px] translate-x-2 whitespace-nowrap rounded-[6px] bg-[#0068ff] px-3 py-1.5 text-[12px] font-bold text-white opacity-0 shadow-lg transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100">
            Nhắn Zalo ngay
          </span>
          <Image
            src="/images/figma/icon-zalo.svg"
            alt=""
            width={18}
            height={18}
            unoptimized
            className="block"
          />
        </a>

        {/* Phone button + subtle pulsing ring + tooltip */}
        <a
          href={SITE_CONFIG.hotlineHref}
          aria-label={`Gọi hotline ${SITE_CONFIG.hotlineDisplay}`}
          className="group relative flex h-[44px] w-[44px] items-center justify-center rounded-full border-2 border-white/35 bg-[#ff7900] shadow-md transition-all duration-200 hover:scale-110 hover:shadow-[0_8px_20px_rgba(255,121,0,0.5)]"
        >
          <span
            aria-hidden="true"
            className="animate-ping-soft pointer-events-none absolute inset-0 rounded-full bg-[#ff7900]/70"
          />
          <span className="pointer-events-none absolute right-[54px] translate-x-2 whitespace-nowrap rounded-[6px] bg-[#ff7900] px-3 py-1.5 text-[12px] font-bold text-white opacity-0 shadow-lg transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100">
            {SITE_CONFIG.hotlineDisplay}
          </span>
          <Image
            src="/images/figma/icon-phone-white.svg"
            alt=""
            width={18}
            height={18}
            unoptimized
            className="relative z-10 block"
          />
        </a>
      </aside>

      {/* Smooth Back-to-Top Floating Button */}
      <button
        type="button"
        onClick={handleScrollTop}
        aria-label="Cuộn lên đầu trang"
        tabIndex={showScrollTop ? 0 : -1}
        className={cn(
          "fixed bottom-[24px] right-[18px] z-40 flex h-[44px] w-[44px] items-center justify-center rounded-full border border-white/25 bg-[#011337] text-white shadow-[0_10px_24px_rgba(1,19,55,0.28)] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:bg-[#ff7900] hover:shadow-[0_12px_26px_rgba(255,121,0,0.4)] active:scale-95",
          showScrollTop
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none translate-y-4 opacity-0"
        )}
      >
        <ArrowUp className="h-4 w-4" />
      </button>
    </>
  );
}
