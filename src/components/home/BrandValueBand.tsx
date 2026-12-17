import { ScrollReveal } from "@/components/ui/ScrollReveal";

export function BrandValueBand() {
  return (
    <section
      aria-label="Giá trị đồng hành của MolyStudy"
      className="moly-doodle-navy relative flex w-full flex-col items-center justify-center overflow-hidden bg-[#011337] px-4 py-[58px] text-center text-white dark:border-y dark:border-slate-800/80 dark:bg-[#08132b]/82"
    >
      <div
        aria-hidden="true"
        className="animate-glow-breathe pointer-events-none absolute left-1/2 top-1/2 h-[320px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,121,0,0.14)_0%,rgba(27,67,150,0.18)_45%,transparent_72%)]"
      />
      <ScrollReveal direction="up" className="relative z-10 flex flex-col items-center gap-[14px]">
        <h2 className="max-w-[1000px] text-[22px] font-black leading-[32px] sm:text-[28px] sm:leading-[38px]">
          <span>MOLYSTUDY — Hệ sinh thái đồng hành </span>
          <span className="text-[#ff7900]">CHINH PHỤC CSCA BÀI BẢN</span>
        </h2>
        <p className="max-w-[920px] text-[15px] font-normal leading-[24px] text-white sm:text-[15.5px]">
          Hãy để MolyStudy giúp bạn xây nền vững, tiết kiệm thời gian tự mày mò và tối ưu hóa cơ hội du học Trung Quốc.
        </p>
      </ScrollReveal>
    </section>
  );
}
