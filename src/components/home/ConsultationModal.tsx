"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";
import {
  subscribeConsultationModal,
  type ConsultationPrefillDetail,
} from "@/lib/consultation-prefill";
import { ConsultationForm } from "@/components/home/ConsultationForm";

export function ConsultationModal() {
  const [open, setOpen] = useState(false);
  const [prefill, setPrefill] = useState<ConsultationPrefillDetail>({});
  const [instanceKey, setInstanceKey] = useState(0);

  useEffect(() => {
    return subscribeConsultationModal((detail) => {
      setPrefill(detail);
      setInstanceKey((k) => k + 1);
      setOpen(true);
    });
  }, []);

  useEffect(() => {
    if (!open) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Đăng ký tư vấn lộ trình CSCA"
      className="fixed inset-0 z-[60] flex items-center justify-center overflow-y-auto bg-[#011337]/72 p-4 backdrop-blur-[3px]"
      onClick={() => setOpen(false)}
    >
      <div
        className="animate-modal-in relative my-auto w-full max-w-[564px] overflow-visible rounded-[14px] border border-white/15 shadow-[0_24px_60px_rgba(1,19,55,0.45)]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={() => setOpen(false)}
          aria-label="Đóng biểu mẫu đăng ký tư vấn"
          className="absolute right-3.5 top-3.5 z-20 flex h-8 w-8 items-center justify-center rounded-full bg-white/12 text-white/90 transition-all duration-200 hover:scale-105 hover:bg-[#ff7900] hover:text-white active:scale-95"
        >
          <X className="h-4 w-4" />
        </button>

        <ConsultationForm
          key={instanceKey}
          initialPrefill={prefill}
          autoFocusFirst
          className="rounded-[14px] pb-[34px] pt-[38px]"
        />
      </div>
    </div>
  );
}
