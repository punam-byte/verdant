import React from 'react';
import { CheckCircle, MessageSquare, Mail, Bell, X, Send } from 'lucide-react';

export interface OrderReplyBannerData {
  orderId: string;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  total: number;
  fulfillment: string;
  date: string;
  replyMessage: string;
  gmailVerified?: boolean;
  gmailMessageId?: string;
}

interface OrderReplyToastProps {
  data: OrderReplyBannerData | null;
  onDismiss: () => void;
  onOpenNotifications: () => void;
  onOpenGmailHub: () => void;
}

export const OrderReplyToast: React.FC<OrderReplyToastProps> = ({
  data,
  onDismiss,
  onOpenNotifications,
  onOpenGmailHub,
}) => {
  if (!data) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-5 right-5 z-50 w-[calc(100vw-2.5rem)] max-w-md bg-[#13241B] text-[#FAF9F6] rounded-2xl shadow-2xl border border-[#2D5A3F] p-5 space-y-3 transition-all"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-[#2D5A3F] text-[#A7F3D0] flex items-center justify-center shrink-0">
            <CheckCircle className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs font-mono uppercase tracking-wider text-[#88C5A0] font-semibold">
              Order Reply Sent Successfully
            </div>
            <h4 className="font-serif text-base font-bold text-white leading-snug">
              Thank you, {data.customerName} · {data.orderId}
            </h4>
          </div>
        </div>

        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss order reply notification"
          className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 text-[#C8DCD0] flex items-center justify-center transition-colors shrink-0"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Exact Reply Sent to Customer */}
      <div className="p-3 rounded-xl bg-[#1B3326] border border-[#2D5A3F]/60 text-xs text-[#E5EFE7] leading-relaxed">
        {data.replyMessage}
      </div>

      {/* Channel Delivery Verification */}
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] font-mono text-[#B5D8C3]">
        <span className="inline-flex items-center gap-1">
          <MessageSquare className="w-3 h-3 text-[#7DD3FC]" />
          SMS +91 {data.customerPhone}
        </span>
        <span className="inline-flex items-center gap-1">
          <Mail className="w-3 h-3 text-[#FCD34D]" />
          {data.gmailVerified ? `Gmail Verified (${data.gmailMessageId?.slice(0, 6)})` : data.customerEmail}
        </span>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2 pt-1">
        <button
          type="button"
          onClick={() => {
            onDismiss();
            onOpenNotifications();
          }}
          className="flex-1 py-2 px-3 bg-[#FAF9F6] hover:bg-white text-[#13241B] text-xs font-semibold rounded-xl transition-colors flex items-center justify-center gap-1.5 whitespace-nowrap"
        >
          <Bell className="w-3.5 h-3.5 text-[#2D5A3F]" />
          <span>View Notification Center</span>
        </button>

        {!data.gmailVerified && (
          <button
            type="button"
            onClick={() => {
              onDismiss();
              onOpenGmailHub();
            }}
            className="py-2 px-3 bg-[#254F39] hover:bg-[#2E6247] text-white text-xs font-semibold rounded-xl transition-colors flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0"
          >
            <Send className="w-3.5 h-3.5" />
            <span>Send Gmail Reply</span>
          </button>
        )}
      </div>
    </div>
  );
};
