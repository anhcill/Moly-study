"use client";

export interface ConsultationPrefillDetail {
  subjectGroup?: string;
  learningMode?: string;
}

const PREFILL_EVENT_NAME = "molystudy:prefill-consultation";
const OPEN_MODAL_EVENT_NAME = "molystudy:open-consultation-modal";

export function triggerConsultationPrefill(detail: ConsultationPrefillDetail) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(
    new CustomEvent<ConsultationPrefillDetail>(PREFILL_EVENT_NAME, { detail })
  );
  const section = document.getElementById("dang-ky-tu-van");
  if (section) {
    section.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

export function subscribeConsultationPrefill(
  handler: (detail: ConsultationPrefillDetail) => void
) {
  const listener = (event: Event) => {
    const customEvent = event as CustomEvent<ConsultationPrefillDetail>;
    handler(customEvent.detail ?? {});
  };
  window.addEventListener(PREFILL_EVENT_NAME, listener);
  return () => window.removeEventListener(PREFILL_EVENT_NAME, listener);
}

export function openConsultationModal(detail: ConsultationPrefillDetail = {}) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(
    new CustomEvent<ConsultationPrefillDetail>(OPEN_MODAL_EVENT_NAME, { detail })
  );
}

export function subscribeConsultationModal(
  handler: (detail: ConsultationPrefillDetail) => void
) {
  const listener = (event: Event) => {
    const customEvent = event as CustomEvent<ConsultationPrefillDetail>;
    handler(customEvent.detail ?? {});
  };
  window.addEventListener(OPEN_MODAL_EVENT_NAME, listener);
  return () => window.removeEventListener(OPEN_MODAL_EVENT_NAME, listener);
}
