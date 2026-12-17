"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { Menu, X } from "lucide-react";
import {
  FAQ_ITEMS,
  FEATURED_COURSES,
  MAIN_NAV_ITEMS,
  SECONDARY_PROGRAMS,
  TEACHERS,
} from "@/lib/data/home";
import { SITE_CONFIG } from "@/lib/seo/site";
import { ScrollProgressBar } from "@/components/ui/ScrollProgressBar";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];

    const items: Array<{ category: string; title: string; href: string }> = [
      ...FEATURED_COURSES.map((c) => ({
        category: "Khóa học CSCA",
        title: `${c.code} — ${c.headlineLines.join(" ")}`,
        href: "#khoa-hoc-csca",
      })),
      ...SECONDARY_PROGRAMS.map((p) => ({
        category: "Chương trình",
        title: `${p.code} — ${p.headline}`,
        href: "#khoa-hoc-csca",
      })),
      ...TEACHERS.map((t) => ({
        category: "Mentor / Giáo viên",
        title: `${t.name} (${t.specialty})`,
        href: "#doi-ngu-giao-vien",
      })),
      ...FAQ_ITEMS.map((f) => ({
        category: "Sổ tay Moly • FAQ",
        title: f.question,
        href: "#cau-hoi-thuong-gap",
      })),
    ];

    return items.filter((item) => item.title.toLowerCase().includes(q)).slice(0, 6);
  }, [searchQuery]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-shadow duration-300",
        scrolled
          ? "shadow-[0_8px_28px_rgba(1,19,55,0.22)] dark:shadow-[0_8px_28px_rgba(0,0,0,0.5)]"
          : "shadow-[0_2px_12px_rgba(1,19,55,0.12)] dark:shadow-[0_2px_14px_rgba(0,0,0,0.35)]"
      )}
    >
      {/* 01 / Top Utility Bar */}
      <div className="w-full border-b border-[#dce4f0] bg-white py-[8px] transition-colors dark:border-slate-800/90 dark:bg-[#080f1f]">
        <div className="mx-auto flex min-h-[24px] w-full max-w-[1170px] items-center justify-between gap-3 px-4 xl:px-0">
          <a
            href={SITE_CONFIG.hotlineHref}
            className="group inline-flex shrink-0 items-center gap-[6px] text-[13px] font-semibold leading-[18px] text-[#475569] transition-colors hover:text-[#011337] dark:text-slate-300 dark:hover:text-white"
          >
            <Image
              src="/images/figma/icon-phone.svg"
              alt=""
              width={14}
              height={14}
              unoptimized
              className="block shrink-0 transition-transform duration-200 group-hover:-rotate-12 dark:brightness-0 dark:invert"
            />
            <span>{SITE_CONFIG.hotlineDisplay}</span>
          </a>

          <p className="hidden text-center text-[14.5px] font-bold leading-[20px] text-[#011337] dark:text-slate-100 md:block">
            {SITE_CONFIG.tagline}
          </p>

          <div className="flex shrink-0 items-center gap-3">
            <ThemeToggle />
            <a
              href={SITE_CONFIG.ecosystem.molycsca}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 text-[13px] font-medium leading-[18px] text-[#475569] transition-colors hover:text-[#ff7900] dark:text-slate-300 dark:hover:text-[#ff7900]"
            >
              Đăng nhập / Đăng ký
            </a>
          </div>
        </div>
      </div>

      {/* 02 / Main Navigation (#011337) */}
      <div className="w-full bg-[#011337] py-[16px] transition-colors dark:border-b dark:border-slate-800/80 dark:bg-[#050c1d]/95 dark:backdrop-blur-md lg:py-[18px]">
        <div className="mx-auto flex h-[48px] w-full max-w-[1170px] items-center justify-between gap-3 px-4 xl:px-0">
          {/* Logo / MolyStudy */}
          <Link
            href="/"
            aria-label="MolyStudy — Trang chủ"
            className="group flex shrink-0 items-center gap-[10px]"
          >
            <Image
              src="/images/figma/logo-moly-mark.svg"
              alt="Logo MolyStudy"
              width={34}
              height={34}
              unoptimized
              className="block shrink-0 transition-transform duration-300 group-hover:scale-105"
            />
            <span className="flex flex-col items-start gap-px whitespace-nowrap">
              <span className="flex items-start gap-px text-[22px] leading-[24px] tracking-[-0.5px]">
                <span className="font-black text-white">moly</span>
                <span className="font-medium text-[#ff7900]">study</span>
              </span>
              <span className="text-[8.5px] font-semibold leading-[11px] tracking-[1.1px] text-white">
                {SITE_CONFIG.shortTagline}
              </span>
            </span>
          </Link>

          {/* Desktop NavLinks — 6 custom items requested */}
          <nav
            aria-label="Điều hướng chính MolyStudy"
            className="hidden items-center gap-[12px] lg:flex xl:gap-[14px]"
          >
            {MAIN_NAV_ITEMS.map((item) => (
              <div key={item.label} className="group relative flex items-center">
                <a
                  href={item.href}
                  className="relative inline-flex items-center gap-[3px] whitespace-nowrap py-2 text-[11px] font-bold leading-[18px] tracking-[0.2px] text-white transition-colors duration-200 hover:text-[#ff7900] xl:text-[11.5px]"
                >
                  <span>{item.label}</span>
                  {item.children && item.children.length > 0 && (
                    <Image
                      src="/images/figma/icon-chevron.svg"
                      alt=""
                      width={12}
                      height={12}
                      unoptimized
                      className="block shrink-0 transition-transform duration-200 group-hover:rotate-180"
                    />
                  )}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-[2px] left-0 h-[2px] w-full origin-left scale-x-0 rounded-full bg-[#ff7900] transition-transform duration-250 ease-out group-hover:scale-x-100"
                  />
                </a>

                {item.children && item.children.length > 0 && (
                  <div className="invisible absolute left-0 top-full z-50 w-[278px] translate-y-2 pt-2 opacity-0 transition-all duration-200 ease-out group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                    <div className="flex flex-col gap-1 rounded-[8px] border border-[#dce4f0] bg-white p-2 shadow-[0_14px_32px_rgba(1,19,55,0.18)] dark:border-slate-700 dark:bg-[#0d162c] dark:shadow-[0_16px_36px_rgba(0,0,0,0.55)]">
                      {item.children.map((child) => (
                        <a
                          key={child.label}
                          href={child.href}
                          target={child.external ? "_blank" : undefined}
                          rel={child.external ? "noopener noreferrer" : undefined}
                          className="group/item flex flex-col gap-0.5 rounded-[6px] px-3 py-2 text-left transition-all duration-150 hover:translate-x-0.5 hover:bg-[#eaf2ff] dark:hover:bg-slate-800/90"
                        >
                          <span className="text-[13px] font-bold text-[#011337] transition-colors group-hover/item:text-[#1b4396] dark:text-slate-100 dark:group-hover/item:text-[#ff7900]">
                            {child.label}
                          </span>
                          <span className="text-[12px] leading-[17px] text-[#475569] dark:text-slate-400">
                            {child.description}
                          </span>
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="flex shrink-0 items-center gap-[10px]">
            <button
              type="button"
              onClick={() => setSearchOpen((prev) => !prev)}
              aria-label="Tìm kiếm khóa học và tài liệu CSCA"
              aria-expanded={searchOpen}
              className="flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-[3px] border-2 border-[#f5b700] bg-[#011337] transition-all duration-200 hover:scale-105 hover:bg-[#0b2a6b] hover:shadow-[0_0_12px_rgba(245,183,0,0.35)] active:scale-95 dark:bg-[#081229]"
            >
              <Image
                src="/images/figma/icon-search.svg"
                alt=""
                width={18}
                height={18}
                unoptimized
                className="block"
              />
            </button>

            <a
              href={SITE_CONFIG.ecosystem.molycsca}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-shimmer hidden items-center justify-center whitespace-nowrap rounded-[5px] bg-[#16a34a] px-[16px] py-[11px] text-[12.5px] font-bold leading-[18px] text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#15803d] hover:shadow-[0_6px_18px_rgba(22,163,74,0.38)] active:translate-y-0 sm:inline-flex xl:px-[18px] xl:text-[13px]"
            >
              LUYỆN ĐỀ ONLINE
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? "Đóng menu" : "Mở menu điều hướng"}
              aria-expanded={mobileMenuOpen}
              className="flex h-[40px] w-[40px] items-center justify-center rounded-[5px] border border-white/25 text-white transition-colors hover:bg-white/10 lg:hidden"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Inline Quick Search Bar */}
        {searchOpen && (
          <div className="animate-modal-in mx-auto mt-3 w-full max-w-[1170px] px-4 xl:px-0">
            <div className="rounded-[8px] border border-white/15 bg-[#061c4b] p-3 shadow-lg dark:border-slate-700 dark:bg-[#0d162c]">
              <div className="flex items-center gap-2">
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Tìm kiếm môn thi CSCA, mentor, lộ trình, câu hỏi thường gặp..."
                  aria-label="Tìm kiếm nội dung trên MolyStudy"
                  autoFocus
                  className="w-full rounded-[6px] border border-white/20 bg-white px-3.5 py-2 text-[14px] text-[#0b1528] placeholder:text-[#64748b] focus:border-[#ff7900] focus:outline-none dark:border-slate-700 dark:bg-[#070d1b] dark:text-slate-100 dark:placeholder:text-slate-400"
                />
                <button
                  type="button"
                  onClick={() => {
                    setSearchOpen(false);
                    setSearchQuery("");
                  }}
                  className="rounded-[6px] bg-white/10 px-3 py-2 text-[13px] font-semibold text-white transition-colors hover:bg-white/20"
                >
                  Đóng
                </button>
              </div>
              {searchQuery.trim().length > 0 && (
                <div className="mt-2 flex flex-col gap-1">
                  {searchResults.length > 0 ? (
                    searchResults.map((result) => (
                      <a
                        key={`${result.category}-${result.title}`}
                        href={result.href}
                        onClick={() => {
                          setSearchOpen(false);
                          setSearchQuery("");
                        }}
                        className="flex items-center justify-between rounded-[6px] px-3 py-2 text-[13px] text-white transition-colors hover:bg-white/10"
                      >
                        <span className="font-medium">{result.title}</span>
                        <span className="ml-3 shrink-0 rounded bg-[#ff7900]/20 px-2 py-0.5 text-[11px] font-bold text-[#ff7900]">
                          {result.category}
                        </span>
                      </a>
                    ))
                  ) : (
                    <p className="px-3 py-2 text-[13px] text-[#cbd5e1]">
                      Không tìm thấy kết quả phù hợp. Thử từ khóa như &ldquo;Toán&rdquo;, &ldquo;Vật lý&rdquo;, &ldquo;MolyCourse&rdquo;...
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <nav
            aria-label="Menu di động"
            className="animate-modal-in mx-auto mt-3 flex w-full max-w-[1170px] flex-col gap-1 border-t border-white/15 px-4 pt-3 lg:hidden"
          >
            {MAIN_NAV_ITEMS.map((item) => (
              <div key={item.label} className="flex flex-col">
                <a
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-[6px] px-3 py-2.5 text-[13px] font-bold tracking-[0.3px] text-white transition-colors hover:bg-white/10"
                >
                  {item.label}
                </a>
                {item.children && (
                  <div className="mb-1 flex flex-col pl-5">
                    {item.children.map((child) => (
                      <a
                        key={child.label}
                        href={child.href}
                        target={child.external ? "_blank" : undefined}
                        rel={child.external ? "noopener noreferrer" : undefined}
                        onClick={() => setMobileMenuOpen(false)}
                        className="py-1.5 text-[12.5px] text-[#cbd5e1] transition-colors hover:text-[#ff7900]"
                      >
                        • {child.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <a
              href={SITE_CONFIG.ecosystem.molycsca}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 flex items-center justify-center rounded-[5px] bg-[#16a34a] px-4 py-2.5 text-[13px] font-bold text-white"
            >
              LUYỆN ĐỀ ONLINE
            </a>
          </nav>
        )}
      </div>

      {/* Scroll Reading Progress Bar */}
      <ScrollProgressBar />
    </header>
  );
}
