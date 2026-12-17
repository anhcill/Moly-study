import { SITE_CONFIG } from "@/lib/seo/site";

export function SiteFooter() {
  return (
    <footer className="moly-doodle-navy flex w-full flex-col bg-[#011337] text-white dark:border-t dark:border-slate-800/80 dark:bg-[#050c1d]/92">
      <div className="w-full pb-[48px] pt-[52px]">
        <div className="mx-auto grid w-full max-w-[1170px] grid-cols-1 gap-[36px] px-4 md:grid-cols-3 lg:gap-[44px] xl:px-0">
          {/* Col 1: Programs */}
          <div className="flex flex-col items-start gap-[14px]">
            <h2 className="text-[15px] font-extrabold leading-normal tracking-[0.4px] text-white">
              HỆ THỐNG ĐÀO TẠO MOLYSTUDY
            </h2>

            <div className="flex items-start gap-[2px] text-[24px] leading-normal">
              <span className="font-black text-white">moly</span>
              <span className="font-medium text-[#ff7900]">study</span>
            </div>

            <ul className="flex flex-col text-[13.5px] font-normal leading-[24px] text-white">
              <li>• &nbsp;Lớp Toán CSCA Online cùng giáo viên</li>
              <li>• &nbsp;Lớp Vật lý &amp; Hóa học CSCA chuyên sâu</li>
              <li>• &nbsp;Lớp Tiếng Trung CSCA (Xã hội &amp; Tự nhiên)</li>
              <li>• &nbsp;Khóa học Video chủ động trên MolyCourse</li>
              <li>• &nbsp;Hệ thống luyện đề &amp; từ vựng MolyCSCA</li>
            </ul>

            <a
              href="#lo-trinh-csca"
              className="inline-flex items-center justify-center rounded-[5px] border-[1.5px] border-white bg-[#011337] px-[18px] py-[10px] text-[12px] font-bold leading-[16px] text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-white hover:text-[#011337]"
            >
              XEM LỘ TRÌNH &gt;
            </a>
          </div>

          {/* Col 2: Contact */}
          <div className="flex flex-col items-start gap-[14px]">
            <h2 className="text-[15px] font-extrabold leading-normal tracking-[0.4px] text-white">
              LIÊN HỆ &amp; TƯ VẤN TRỰC TIẾP
            </h2>

            <a
              href={SITE_CONFIG.hotlineHref}
              className="text-[13.5px] font-semibold leading-[22px] text-white transition-colors hover:text-[#ff7900]"
            >
              Hotline / Zalo: &nbsp;{SITE_CONFIG.hotlineDisplay}
            </a>

            <a
              href={SITE_CONFIG.ecosystem.molycsca}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[13.5px] font-semibold leading-[22px] text-white transition-colors hover:text-[#ff7900]"
            >
              Luyện đề CSCA: &nbsp;molycsca.com
            </a>

            <a
              href={SITE_CONFIG.ecosystem.molycourse}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[13.5px] font-semibold leading-[22px] text-white transition-colors hover:text-[#ff7900]"
            >
              Khóa học Video: &nbsp;molycourse.online
            </a>

            <p className="text-[13px] font-extrabold leading-normal tracking-[0.5px] text-[#ff7900]">
              THỜI GIAN HỖ TRỢ TƯ VẤN
            </p>

            <div className="text-[13px] font-normal leading-[22px] text-white">
              <p>Sáng: 08:30 – 12:00 (Thứ Hai – Chủ Nhật)</p>
              <p>Chiều: 13:30 – 17:30 (Thứ Hai – Chủ Nhật)</p>
              <p>Tối: 18:30 – 21:30 (Tư vấn trực tuyến)</p>
            </div>
          </div>

          {/* Col 3: Community */}
          <div className="flex flex-col items-start gap-[12px]">
            <h2 className="text-[15px] font-extrabold leading-normal tracking-[0.4px] text-white">
              KẾT NỐI CỘNG ĐỒNG MOLY
            </h2>

            <a
              href={SITE_CONFIG.zaloUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full flex-col gap-[2px] rounded-[6px] border border-white/18 bg-white/8 px-[14px] py-[11px] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#ff7900]/60 hover:bg-white/14"
            >
              <span className="text-[13px] font-bold leading-[18px] text-white">
                Zalo Tư vấn MolyStudy
              </span>
              <span className="text-[12px] font-normal leading-[16px] text-white/90">
                Nhắn trực tiếp • {SITE_CONFIG.hotlineDisplay}
              </span>
            </a>

            <a
              href={SITE_CONFIG.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full flex-col gap-[2px] rounded-[6px] border border-white/18 bg-white/8 px-[14px] py-[11px] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#ff7900]/60 hover:bg-white/14"
            >
              <span className="text-[13px] font-bold leading-[18px] text-white">
                Facebook Fanpage MolyStudy
              </span>
              <span className="text-[12px] font-normal leading-[16px] text-white/90">
                Cập nhật lịch khai giảng &amp; tài liệu CSCA
              </span>
            </a>

            <a
              href={SITE_CONFIG.tiktokUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full flex-col gap-[2px] rounded-[6px] border border-white/18 bg-white/8 px-[14px] py-[11px] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#ff7900]/60 hover:bg-white/14"
            >
              <span className="text-[13px] font-bold leading-[18px] text-white">
                TikTok MolyStudy CSCA
              </span>
              <span className="text-[12px] font-normal leading-[16px] text-white/90">
                Chia sẻ mẹo giải đề &amp; kinh nghiệm du học
              </span>
            </a>
          </div>
        </div>
      </div>

      {/* Copyright Bar */}
      <div className="w-full bg-[#000a20] py-[15px]">
        <div className="mx-auto flex w-full max-w-[1170px] flex-col items-center justify-between gap-2 px-4 text-[12.5px] text-white sm:flex-row xl:px-0">
          <p className="font-normal">
            Copyright 2026 © MolyStudy — Hệ sinh thái học tập Moly
          </p>
          <p className="font-medium">
            molycsca.com &nbsp;•&nbsp; molycourse.online &nbsp;•&nbsp; Hotline: 0812 352 005
          </p>
        </div>
      </div>
    </footer>
  );
}
