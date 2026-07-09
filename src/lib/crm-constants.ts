export type InquiryStatus =
  | "NEW" | "CONTACTED" | "NEGOTIATING" | "SAMPLE_SENT"
  | "QUOTATION_SENT" | "WAITING_CUSTOMER" | "PRODUCTION"
  | "SHIPPING" | "COMPLETED" | "CANCELLED";

export const PIPELINE_STAGES: { key: InquiryStatus; label: string; color: string; icon: string }[] = [
  { key: "NEW", label: "신규 문의", color: "bg-emerald-100 text-emerald-700 border-emerald-300", icon: "🟢" },
  { key: "CONTACTED", label: "연락 완료", color: "bg-yellow-100 text-yellow-700 border-yellow-300", icon: "🟡" },
  { key: "NEGOTIATING", label: "협상 중", color: "bg-orange-100 text-orange-700 border-orange-300", icon: "🟠" },
  { key: "SAMPLE_SENT", label: "샘플 발송", color: "bg-blue-100 text-blue-700 border-blue-300", icon: "🔵" },
  { key: "QUOTATION_SENT", label: "견적 발송", color: "bg-purple-100 text-purple-700 border-purple-300", icon: "🟣" },
  { key: "WAITING_CUSTOMER", label: "고객 대기", color: "bg-amber-100 text-amber-700 border-amber-300", icon: "🟤" },
  { key: "PRODUCTION", label: "생산 중", color: "bg-gray-100 text-gray-700 border-gray-300", icon: "⚙" },
  { key: "SHIPPING", label: "배송 중", color: "bg-sky-100 text-sky-700 border-sky-300", icon: "🚚" },
  { key: "COMPLETED", label: "완료", color: "bg-green-100 text-green-700 border-green-300", icon: "✅" },
  { key: "CANCELLED", label: "취소", color: "bg-red-100 text-red-700 border-red-300", icon: "❌" },
];
