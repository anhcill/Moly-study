"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { LEARNING_MODE_OPTIONS, SUBJECT_OPTIONS } from "@/lib/data/home";
import {
  subscribeConsultationPrefill,
  type ConsultationPrefillDetail,
} from "@/lib/consultation-prefill";
import { cn } from "@/lib/utils";

interface NavySelectProps {
  name: string;
  ariaLabel: string;
  placeholder: string;
  value: string;
  options: ReadonlyArray<{ readonly id: string; readonly title: string }>;
  onChange: (value: string) => void;
}

function NavySelect({
  name,
  ariaLabel,
  placeholder,
  value,
  options,
  onChange,
}: NavySelectProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.stopPropagation();
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  return (
    <div ref={containerRef} className="relative w-full">
      <input type="hidden" name={name} value={value} />
      <button
        type="button"
        aria-label={ariaLabel}
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className={cn(
          "flex w-full cursor-pointer items-center justify-between gap-2 border-b-[1.2px] bg-transparent px-[2px] py-[10px] text-left text-[14px] leading-[20px] transition-colors focus:outline-none",
          open
            ? "border-[#ff7900]"
            : value
              ? "border-[#ff7900]/80 hover:border-[#ff7900]"
              : "border-white/38 hover:border-white/70"
        )}
      >
        <span
          className={cn(
            "truncate",
            value ? "font-semibold text-white" : "text-white/80"
          )}
        >
          {value || placeholder}
        </span>
        <span
          aria-hidden="true"
          className={cn(
            "shrink-0 transition-transform duration-200",
            open && "rotate-180"
          )}
        >
          <Image
            src="/images/figma/icon-select.svg"
            alt=""
            width={16}
            height={16}
            unoptimized
            loading="eager"
            className="block"
          />
        </span>
      </button>

      {open && (
        <ul
          role="listbox"
          aria-label={ariaLabel}
          className="animate-modal-in absolute left-0 right-0 top-[calc(100%+6px)] z-30 max-h-[240px] overflow-y-auto rounded-[8px] border border-white/18 bg-[#051a45] p-1.5 shadow-[0_16px_36px_rgba(0,0,0,0.45)]"
        >
          {options.map((opt) => {
            const isSelected = value === opt.id;
            return (
              <li key={opt.id} role="option" aria-selected={isSelected}>
                <button
                  type="button"
                  onClick={() => {
                    onChange(opt.id);
                    setOpen(false);
                  }}
                  className={cn(
                    "flex w-full items-center justify-between rounded-[6px] px-3 py-2 text-left text-[13.5px] transition-colors",
                    isSelected
                      ? "bg-[#ff7900] font-bold text-white"
                      : "text-white/90 hover:bg-white/12 hover:text-white"
                  )}
                >
                  <span>{opt.title}</span>
                  {isSelected && <span className="text-[12px]">✓</span>}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

interface ConsultationFormProps {
  listenToPrefillEvent?: boolean;
  initialPrefill?: ConsultationPrefillDetail;
  autoFocusFirst?: boolean;
  className?: string;
}

export function ConsultationForm({
  listenToPrefillEvent = false,
  initialPrefill,
  autoFocusFirst = false,
  className,
}: ConsultationFormProps) {
  const [fullName, setFullName] = useState("");
  const [phoneOrZalo, setPhoneOrZalo] = useState("");
  const [facebookUrl, setFacebookUrl] = useState("");
  const [targetSchoolMajor, setTargetSchoolMajor] = useState("");
  const [subjectGroup, setSubjectGroup] = useState(
    initialPrefill?.subjectGroup ?? ""
  );
  const [learningMode, setLearningMode] = useState(
    initialPrefill?.learningMode ?? ""
  );
  const [goalAndSchedule, setGoalAndSchedule] = useState("");
  const [highlightPrefill, setHighlightPrefill] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  useEffect(() => {
    if (!listenToPrefillEvent) return;
    let timeoutId = 0;
    const unsubscribe = subscribeConsultationPrefill((detail) => {
      if (detail.subjectGroup) setSubjectGroup(detail.subjectGroup);
      if (detail.learningMode) setLearningMode(detail.learningMode);
      setHighlightPrefill(true);
      window.clearTimeout(timeoutId);
      timeoutId = window.setTimeout(() => setHighlightPrefill(false), 1400);
    });
    return () => {
      window.clearTimeout(timeoutId);
      unsubscribe();
    };
  }, [listenToPrefillEvent]);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setFeedback(null);

    try {
      const response = await fetch("/api/consultation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          phoneOrZalo,
          facebookUrl,
          targetSchoolMajor,
          subjectGroup,
          learningMode,
          goalAndSchedule,
        }),
      });

      const result = (await response.json()) as { ok: boolean; message: string };
      if (!response.ok || !result.ok) {
        setFeedback({ type: "error", message: result.message });
      } else {
        setFeedback({ type: "success", message: result.message });
        setFullName("");
        setPhoneOrZalo("");
        setFacebookUrl("");
        setTargetSchoolMajor("");
        setSubjectGroup("");
        setLearningMode("");
        setGoalAndSchedule("");
      }
    } catch {
      setFeedback({
        type: "error",
        message:
          "Kết nối bị gián đoạn. Vui lòng thử lại hoặc nhắn trực tiếp Zalo 0812 352 005.",
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={cn(
        "flex w-full flex-col items-center gap-[18px] px-[24px] py-[36px] transition-all duration-500 sm:px-[34px]",
        highlightPrefill &&
          "ring-2 ring-[#ff7900] ring-offset-2 ring-offset-[#eaf2ff] dark:ring-offset-[#070b14]",
        className
      )}
      style={{
        backgroundImage:
          "linear-gradient(113.54deg, rgb(1, 19, 55) 0%, rgb(10, 34, 85) 83.333%)",
      }}
    >
      <h3 className="text-center text-[20px] font-black leading-[26px] text-white">
        ĐĂNG KÝ TƯ VẤN LỘ TRÌNH CSCA
      </h3>

      <div className="grid w-full grid-cols-1 gap-[18px] sm:grid-cols-2">
        <input
          type="text"
          name="fullName"
          required
          autoFocus={autoFocusFirst}
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          placeholder="Họ và tên *"
          aria-label="Họ và tên"
          className="w-full border-b-[1.2px] border-white/38 bg-transparent px-[2px] py-[10px] text-[14px] leading-[20px] text-white transition-colors placeholder:text-white/90 focus:border-[#ff7900] focus:outline-none"
        />
        <input
          type="tel"
          name="phoneOrZalo"
          required
          value={phoneOrZalo}
          onChange={(e) => setPhoneOrZalo(e.target.value)}
          placeholder="Số điện thoại / Zalo *"
          aria-label="Số điện thoại hoặc Zalo"
          className="w-full border-b-[1.2px] border-white/38 bg-transparent px-[2px] py-[10px] text-[14px] leading-[20px] text-white transition-colors placeholder:text-white/90 focus:border-[#ff7900] focus:outline-none"
        />
      </div>

      <input
        type="text"
        name="facebookUrl"
        value={facebookUrl}
        onChange={(e) => setFacebookUrl(e.target.value)}
        placeholder="Link Facebook (nếu có)"
        aria-label="Link Facebook"
        className="w-full border-b-[1.2px] border-white/38 bg-transparent px-[2px] py-[10px] text-[14px] leading-[20px] text-white transition-colors placeholder:text-white/90 focus:border-[#ff7900] focus:outline-none"
      />

      <input
        type="text"
        name="targetSchoolMajor"
        value={targetSchoolMajor}
        onChange={(e) => setTargetSchoolMajor(e.target.value)}
        placeholder="Trường / Ngành du học Trung Quốc dự kiến"
        aria-label="Trường hoặc ngành du học Trung Quốc dự kiến"
        className="w-full border-b-[1.2px] border-white/38 bg-transparent px-[2px] py-[10px] text-[14px] leading-[20px] text-white transition-colors placeholder:text-white/90 focus:border-[#ff7900] focus:outline-none"
      />

      {/* Subject Group Custom Dropdown */}
      <NavySelect
        name="subjectGroup"
        ariaLabel="Nhóm môn CSCA bạn quan tâm"
        placeholder="Nhóm môn CSCA bạn quan tâm (Toán / Lý / Hóa / Tiếng Trung)"
        value={subjectGroup}
        options={SUBJECT_OPTIONS}
        onChange={setSubjectGroup}
      />

      {/* Learning Mode Custom Dropdown */}
      <NavySelect
        name="learningMode"
        ariaLabel="Hình thức học mong muốn"
        placeholder="Hình thức học mong muốn (Lớp Online / Khóa Video / Luyện đề)"
        value={learningMode}
        options={LEARNING_MODE_OPTIONS}
        onChange={setLearningMode}
      />

      <input
        type="text"
        name="goalAndSchedule"
        value={goalAndSchedule}
        onChange={(e) => setGoalAndSchedule(e.target.value)}
        placeholder="Mục tiêu học tập & khung giờ có thể nhận tư vấn"
        aria-label="Mục tiêu học tập và khung giờ có thể nhận tư vấn"
        className="w-full border-b-[1.2px] border-white/38 bg-transparent px-[2px] py-[10px] text-[14px] leading-[20px] text-white transition-colors placeholder:text-white/90 focus:border-[#ff7900] focus:outline-none"
      />

      {feedback && (
        <p
          role="status"
          className={`animate-modal-in w-full rounded-[6px] px-3 py-2 text-[13px] font-medium ${
            feedback.type === "success"
              ? "bg-[#16a34a]/20 text-[#bbf7d0]"
              : "bg-red-500/20 text-[#fecaca]"
          }`}
        >
          {feedback.message}
        </p>
      )}

      <div className="pt-[10px]">
        <button
          type="submit"
          disabled={submitting}
          className="btn-shimmer flex w-full min-w-[260px] items-center justify-center rounded-[6px] bg-[#ff7900] px-[24px] py-[14px] text-center text-[14px] font-bold leading-[20px] text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#e56d00] hover:shadow-[0_12px_24px_rgba(255,121,0,0.4)] active:translate-y-0 disabled:opacity-60 sm:w-[280px]"
        >
          {submitting ? "ĐANG GỬI ĐĂNG KÝ..." : "ĐĂNG KÝ TƯ VẤN MIỄN PHÍ"}
        </button>
      </div>
    </form>
  );
}
