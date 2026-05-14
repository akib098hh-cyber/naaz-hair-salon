import { X } from "lucide-react";

interface ToastProps {
  message: string;
  onClose: () => void;
}

export default function Toast({ message, onClose }: ToastProps) {
  return (
    <div
      className="fixed bottom-24 right-5 z-50 flex items-center gap-3 px-5 py-4 rounded-2xl font-semibold text-sm shadow-xl"
      style={{
        background: "#1b4332",
        color: "white",
        maxWidth: 340,
        boxShadow: "0 12px 32px rgba(0,0,0,0.3)",
      }}
      role="alert"
      data-ocid="booking.success_state"
    >
      <span className="flex-1">{message}</span>
      <button
        type="button"
        onClick={onClose}
        className="shrink-0 hover:opacity-70 transition-opacity"
        aria-label="Dismiss notification"
        data-ocid="booking.toast.close_button"
      >
        <X size={18} />
      </button>
    </div>
  );
}
