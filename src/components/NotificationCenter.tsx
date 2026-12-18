import React, { useState } from 'react';
import {
  Bell,
  Mail,
  MessageSquare,
  CheckCircle,
  X,
  Phone,
  Copy,
  Check,
  ShieldCheck,
  Send,
  Sparkles,
} from 'lucide-react';

export interface DispatchNotification {
  id: string;
  type: 'sms' | 'email';
  channel?: 'order_reply' | 'gmail_api' | 'sms_reply' | 'system';
  verifiedTransmission?: boolean;
  gmailMessageId?: string;
  gmailThreadId?: string;
  orderId?: string;
  recipient: string;
  sender: string;
  timestamp: string;
  subject?: string;
  title: string;
  content: string;
  status: 'Delivered' | 'Sent' | 'Verified Transmission';
  details?: {
    orderId?: string;
    items?: string[];
    total?: string;
    address?: string;
  };
}

interface NotificationCenterProps {
  isOpen: boolean;
  onClose: () => void;
  notifications: DispatchNotification[];
  onResendSMS: () => void;
  onResendEmail: () => void;
  onClearNotifications: () => void;
  onSendViaGmail?: (item: DispatchNotification) => void;
  onOpenGmailHub?: () => void;
}

export const NotificationCenter: React.FC<NotificationCenterProps> = ({
  isOpen,
  onClose,
  notifications,
  onResendSMS,
  onResendEmail,
  onClearNotifications,
  onSendViaGmail,
  onOpenGmailHub,
}) => {
  const [activeTab, setActiveTab] = useState<'all' | 'order_reply' | 'gmail_api' | 'sms'>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [actionNotice, setActionNotice] = useState<string | null>(null);

  if (!isOpen) return null;

  const gmailVerifiedCount = notifications.filter(
    (n) => n.channel === 'gmail_api' || n.verifiedTransmission
  ).length;
  const orderReplyCount = notifications.filter(
    (n) => n.channel === 'order_reply' || Boolean(n.orderId)
  ).length;

  const filtered = notifications.filter((n) => {
    if (activeTab === 'order_reply') return n.channel === 'order_reply' || Boolean(n.orderId);
    if (activeTab === 'gmail_api') return n.channel === 'gmail_api' || Boolean(n.verifiedTransmission);
    if (activeTab === 'sms') return n.type === 'sms';
    return true;
  });

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard?.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const triggerResendSMS = () => {
    onResendSMS();
    setActionNotice('Customer SMS confirmation dispatched to +91 8320406768');
    setTimeout(() => setActionNotice(null), 3000);
  };

  const triggerResendEmail = () => {
    onResendEmail();
    setActionNotice('Order & account update logged for majumderp937@gmail.com');
    setTimeout(() => setActionNotice(null), 3000);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-lg bg-white shadow-2xl flex flex-col justify-between">
          {/* Header */}
          <div className="p-6 border-b border-[#E7ECE4] bg-[#FAF9F6]">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-[#1A3828] text-white flex items-center justify-center shadow-sm">
                  <Bell className="w-5 h-5 text-[#88C5A0]" />
                </div>
                <div>
                  <h3 className="font-serif text-xl font-bold text-[#13241B]">
                    Notification & Reply Center
                  </h3>
                  <p className="text-[11px] text-[#788E81] font-mono">
                    Order Replies · Verified Gmail Transmissions · SMS (8320406768)
                  </p>
                </div>
              </div>
              <button
                onClick={onClose}
                aria-label="Close notification center"
                className="w-8 h-8 rounded-full bg-white hover:bg-[#EAEFE8] border border-[#DCE4DA] flex items-center justify-center text-[#465A4F] transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Verified Gmail & Order Reply Assurance Notice */}
            <div className="p-3 bg-[#EEF4ED] border border-[#D1E2CF] rounded-xl text-xs text-[#2D5A3F] leading-relaxed flex items-center justify-between gap-3">
              <div>
                <strong>Verified Transmission Log:</strong> Every customer order reply and every email sent via the <strong>Gmail API</strong> is logged here as a verified transmission.
              </div>
              {onOpenGmailHub && (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenGmailHub();
                  }}
                  className="px-2.5 py-1.5 text-[11px] font-semibold bg-[#1A3828] text-white rounded-lg hover:bg-[#254F39] transition-colors shrink-0 whitespace-nowrap"
                >
                  Open Gmail
                </button>
              )}
            </div>

            {/* Quick Action Buttons */}
            <div className="flex gap-2 mt-4">
              <button
                onClick={triggerResendSMS}
                className="flex-1 py-2 px-3 text-xs font-semibold text-[#1A3828] bg-white border border-[#DCE4DA] hover:bg-[#EAEFE8] rounded-lg transition-colors flex items-center justify-center gap-1.5 shadow-xs whitespace-nowrap"
              >
                <MessageSquare className="w-3.5 h-3.5 text-[#2D5A3F]" />
                <span>Send Test SMS Reply</span>
              </button>

              <button
                onClick={triggerResendEmail}
                className="flex-1 py-2 px-3 text-xs font-semibold text-[#1A3828] bg-white border border-[#DCE4DA] hover:bg-[#EAEFE8] rounded-lg transition-colors flex items-center justify-center gap-1.5 shadow-xs whitespace-nowrap"
              >
                <Mail className="w-3.5 h-3.5 text-[#2D5A3F]" />
                <span>Log Email Reply</span>
              </button>
            </div>

            {/* Notification Toast */}
            {actionNotice && (
              <div className="mt-3 p-2.5 bg-[#1A3828] text-white text-xs rounded-lg flex items-center gap-1.5">
                <CheckCircle className="w-3.5 h-3.5 text-[#88C5A0] shrink-0" />
                <span>{actionNotice}</span>
              </div>
            )}

            {/* Tabs */}
            <div className="flex items-center gap-1 mt-4 border-b border-[#E7ECE4] pb-1 overflow-x-auto">
              <button
                onClick={() => setActiveTab('all')}
                className={`pb-1.5 px-2.5 text-xs font-medium border-b-2 transition-colors whitespace-nowrap shrink-0 ${
                  activeTab === 'all'
                    ? 'border-[#1A3828] text-[#13241B]'
                    : 'border-transparent text-[#788E81] hover:text-[#13241B]'
                }`}
              >
                All ({notifications.length})
              </button>
              <button
                onClick={() => setActiveTab('order_reply')}
                className={`pb-1.5 px-2.5 text-xs font-medium border-b-2 transition-colors flex items-center gap-1 whitespace-nowrap shrink-0 ${
                  activeTab === 'order_reply'
                    ? 'border-[#1A3828] text-[#13241B]'
                    : 'border-transparent text-[#788E81] hover:text-[#13241B]'
                }`}
              >
                <Sparkles className="w-3 h-3" />
                <span>Order Replies ({orderReplyCount})</span>
              </button>
              <button
                onClick={() => setActiveTab('gmail_api')}
                className={`pb-1.5 px-2.5 text-xs font-medium border-b-2 transition-colors flex items-center gap-1 whitespace-nowrap shrink-0 ${
                  activeTab === 'gmail_api'
                    ? 'border-[#1A3828] text-[#13241B]'
                    : 'border-transparent text-[#788E81] hover:text-[#13241B]'
                }`}
              >
                <ShieldCheck className="w-3 h-3 text-[#2D5A3F]" />
                <span>Verified Gmail ({gmailVerifiedCount})</span>
              </button>
              <button
                onClick={() => setActiveTab('sms')}
                className={`pb-1.5 px-2.5 text-xs font-medium border-b-2 transition-colors flex items-center gap-1 whitespace-nowrap shrink-0 ${
                  activeTab === 'sms'
                    ? 'border-[#1A3828] text-[#13241B]'
                    : 'border-transparent text-[#788E81] hover:text-[#13241B]'
                }`}
              >
                <Phone className="w-3 h-3" />
                <span>SMS</span>
              </button>
            </div>
          </div>

          {/* Messages Body */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {filtered.length === 0 ? (
              <div className="py-12 text-center text-[#788E81] text-xs space-y-2">
                <p>No transmissions found in this filter.</p>
                <p>Place an order or send an email via the Gmail Hub to log a verified transmission.</p>
              </div>
            ) : (
              filtered.map((item) => {
                const isGmailVerified = item.channel === 'gmail_api' || item.verifiedTransmission;
                return (
                  <div
                    key={item.id}
                    className={`p-4 rounded-2xl border shadow-xs space-y-3 ${
                      isGmailVerified
                        ? 'border-[#B8D4B6] bg-[#F4F9F3]'
                        : 'border-[#E7ECE4] bg-[#FAF9F6]'
                    }`}
                  >
                    {/* Item Header */}
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <div
                          className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${
                            isGmailVerified
                              ? 'bg-[#1A3828] text-[#A7F3D0]'
                              : item.type === 'sms'
                              ? 'bg-[#E0F2FE] text-[#0284C7]'
                              : 'bg-[#FEF3C7] text-[#D97706]'
                          }`}
                        >
                          {isGmailVerified ? (
                            <ShieldCheck className="w-4 h-4" />
                          ) : item.type === 'sms' ? (
                            <MessageSquare className="w-4 h-4" />
                          ) : (
                            <Mail className="w-4 h-4" />
                          )}
                        </div>
                        <div>
                          <div className="text-xs font-bold text-[#13241B]">{item.title}</div>
                          <div className="text-[11px] text-[#788E81] font-mono">
                            To: <strong className="text-[#13241B]">{item.recipient}</strong>
                          </div>
                        </div>
                      </div>

                      <div className="text-right shrink-0">
                        <span
                          className={`inline-flex items-center gap-1 text-[10px] font-mono px-2 py-0.5 rounded-full font-bold ${
                            isGmailVerified
                              ? 'bg-[#1A3828] text-white'
                              : 'bg-[#EAEFE8] text-[#2D5A3F]'
                          }`}
                        >
                          <CheckCircle className="w-3 h-3" />
                          <span>{isGmailVerified ? 'Verified Gmail' : item.status}</span>
                        </span>
                        <div className="text-[10px] text-[#9CAE9F] font-mono mt-1">
                          {item.timestamp}
                        </div>
                      </div>
                    </div>

                    {/* Verified Gmail API Proof Metadata */}
                    {isGmailVerified && (
                      <div className="p-2.5 bg-white rounded-xl border border-[#C8DBC4] text-[11px] font-mono text-[#1A3828] flex flex-wrap items-center justify-between gap-2">
                        <span>✓ Gmail API Verified Transmission</span>
                        {item.gmailMessageId && (
                          <span className="text-[#55695C]">
                            Msg ID: {item.gmailMessageId}
                          </span>
                        )}
                      </div>
                    )}

                    {/* Subject if email */}
                    {item.subject && (
                      <div className="text-xs font-semibold text-[#1A3828] bg-white p-2 rounded-lg border border-[#EEF2EB]">
                        Subject: {item.subject}
                      </div>
                    )}

                    {/* Content View */}
                    <div className="p-3 bg-white rounded-xl border border-[#EEF2EB] text-xs text-[#33463B] font-mono whitespace-pre-line leading-relaxed">
                      {item.content}
                    </div>

                    {/* Actions Row */}
                    <div className="flex items-center justify-between gap-2 text-[11px] text-[#788E81]">
                      <span className="truncate">From: {item.sender}</span>
                      <div className="flex items-center gap-3 shrink-0">
                        {item.type === 'email' && !isGmailVerified && onSendViaGmail && (
                          <button
                            onClick={() => onSendViaGmail(item)}
                            className="hover:text-[#13241B] flex items-center gap-1 text-[#1A3828] font-semibold"
                          >
                            <Send className="w-3 h-3" />
                            <span>Send via Gmail</span>
                          </button>
                        )}
                        <button
                          onClick={() => handleCopy(item.id, item.content)}
                          className="hover:text-[#13241B] flex items-center gap-1 text-[#2D5A3F] font-medium"
                        >
                          {copiedId === item.id ? (
                            <>
                              <Check className="w-3 h-3 text-[#2D5A3F]" />
                              <span>Copied!</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3 h-3" />
                              <span>Copy</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* Footer */}
          <div className="p-4 border-t border-[#E7ECE4] bg-[#FAF9F6] flex items-center justify-between text-xs text-[#55695C]">
            <button
              onClick={onClearNotifications}
              className="text-[#B91C1C] hover:underline text-xs"
            >
              Clear Message History
            </button>
            <span className="font-mono text-[11px]">
              Recipient: 8320406768 · majumderp937@gmail.com
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
