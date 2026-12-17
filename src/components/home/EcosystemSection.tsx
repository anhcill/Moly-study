import { ECOSYSTEM_PLATFORMS } from "@/lib/data/home";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export function EcosystemSection() {
  return (
    <section
      id="he-sinh-thai-moly"
      aria-labelledby="ecosystem-heading"
      className="w-full scroll-mt-[110px] bg-white pb-[60px] pt-[58px] dark:bg-transparent"
    >
      <div className="mx-auto flex w-full max-w-[1170px] flex-col items-center gap-[28px] px-4 xl:px-0">
        {/* Header */}
        <ScrollReveal direction="up">
          <div className="flex flex-col items-center gap-[8px] text-center">
            <h2
              id="ecosystem-heading"
              className="text-[24px] font-black leading-[32px] text-[#011337] dark:text-white sm:text-[28px] sm:leading-[36px]"
            >
              HỆ SINH THÁI HỌC TẬP MOLYSTUDY
            </h2>
            <p className="max-w-[740px] text-[15px] font-normal leading-[22px] text-[#475569] dark:text-slate-300">
              Học trên lớp. Luyện tập mỗi ngày. Kết nối đầy đủ công cụ để bạn chủ động trên hành trình du học.
            </p>
          </div>
        </ScrollReveal>

        {/* 3 Ecosystem Cards */}
        <div className="grid w-full grid-cols-1 gap-[24px] md:grid-cols-3">
          {ECOSYSTEM_PLATFORMS.map((platform, idx) => (
            <ScrollReveal
              key={platform.name}
              delayMs={idx * 95}
              direction="up"
              className="h-full"
            >
              <article className="group flex h-full flex-col items-start gap-[14px] rounded-[8px] border-x border-b border-t-4 border-[#011337] bg-white p-[24px] transition-all duration-300 hover:-translate-y-1.5 hover:border-t-[#ff7900] hover:shadow-[0px_14px_30px_rgba(1,19,55,0.11)] dark:border-x-slate-700/80 dark:border-b-slate-700/80 dark:border-t-[#ff7900] dark:bg-[#0d1528]/94 dark:hover:shadow-[0_16px_34px_rgba(0,0,0,0.5)]">
                <span className="text-[11px] font-bold leading-[16px] tracking-[0.6px] text-[#ff7900]">
                  {platform.eyebrow}
                </span>
                <h3 className="text-[22px] font-extrabold leading-[28px] text-[#011337] transition-colors duration-200 group-hover:text-[#1b4396] dark:text-white dark:group-hover:text-[#ff7900]">
                  {platform.name}
                </h3>
                <p className="flex-1 text-[14px] font-normal leading-[22px] text-[#475569] dark:text-slate-300">
                  {platform.description}
                </p>
                <a
                  href={platform.href}
                  target={platform.external ? "_blank" : undefined}
                  rel={platform.external ? "noopener noreferrer" : undefined}
                  className="inline-flex items-center text-[14px] font-bold leading-[20px] text-[#1b4396] transition-all duration-200 group-hover:translate-x-1 hover:text-[#ff7900] dark:text-sky-300 dark:hover:text-[#ff7900]"
                >
                  {platform.linkText}
                </a>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
