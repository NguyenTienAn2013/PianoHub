import { Loader2, MessageSquareText, RotateCcw, Send, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import type { ChatMessage } from '../types/exam';

interface EzSuChatProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  prefillContext: string | null;
  onClearPrefill: () => void;
  activeQuestionContext?: string;
}

const STARTER_PROMPTS = [
  'Giải thích hiện tượng gió Lào ở Bắc Trung Bộ dễ nhớ nhất?',
  'Tóm tắt nhanh nguyên nhân thắng lợi và ý nghĩa phong trào Tây Sơn',
  'Phân biệt mùa lũ sông ngòi miền Bắc và Trung Bộ',
  'Mẹo nhớ tên các nhân vật & sự kiện Lịch sử 8 cuối học kì I',
];

const STORAGE_KEY = 'ezsu_chat_history_v1';

function loadMessages(): ChatMessage[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as ChatMessage[];
    return Array.isArray(parsed) ? parsed.slice(-30) : [];
  } catch {
    return [];
  }
}

/** Safe inline bold formatter returning React nodes (zero raw HTML injection). */
function renderSafeFormattedLine(line: string, keyPrefix: string) {
  const parts = line.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <strong key={`${keyPrefix}-${idx}`} className="font-semibold text-slate-900">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <span key={`${keyPrefix}-${idx}`}>{part}</span>;
  });
}

function SafeMessageText({ text }: { text: string }) {
  const lines = text.split('\n');
  return (
    <div className="space-y-1.5 text-[13.5px] leading-relaxed">
      {lines.map((line, i) => {
        const trimmed = line.trim();
        if (!trimmed) return <div key={i} className="h-1" />;
        if (trimmed.startsWith('- ') || trimmed.startsWith('• ') || trimmed.startsWith('* ')) {
          return (
            <div key={i} className="flex gap-2 pl-1">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-700" aria-hidden="true" />
              <span>{renderSafeFormattedLine(trimmed.slice(2), `b-${i}`)}</span>
            </div>
          );
        }
        return <p key={i}>{renderSafeFormattedLine(trimmed, `p-${i}`)}</p>;
      })}
    </div>
  );
}

export function EzSuChat({
  open,
  onOpenChange,
  prefillContext,
  onClearPrefill,
  activeQuestionContext,
}: EzSuChatProps) {
  const [messages, setMessages] = useState<ChatMessage[]>(loadMessages);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(messages.slice(-30)));
    } catch {
      // Ignore storage errors
    }
  }, [messages]);

  useEffect(() => {
    if (open) {
      scrollEndRef.current?.scrollIntoView({ behavior: 'smooth' });
      window.setTimeout(() => inputRef.current?.focus(), 120);
    }
  }, [open, messages.length, loading]);

  useEffect(() => {
    if (prefillContext && open) {
      setInput(`Giải thích giúp em câu này: ${prefillContext}`);
      onClearPrefill();
    }
  }, [prefillContext, open, onClearPrefill]);

  const sendMessage = async (rawText: string) => {
    const trimmed = rawText.trim();
    if (!trimmed || loading) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: trimmed,
      timestamp: Date.now(),
    };

    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput('');
    setLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: nextHistory
            .filter((m) => !m.isError)
            .slice(-10)
            .map((m) => ({ role: m.role, text: m.text })),
          questionContext: activeQuestionContext,
        }),
      });

      const data = (await response.json()) as { reply?: string; error?: string };
      if (!response.ok || !data.reply) {
        setMessages((prev) => [
          ...prev,
          {
            id: `err-${Date.now()}`,
            role: 'assistant',
            text: data.error || 'Chưa nhận được phản hồi từ EZ Sử. Bạn thử lại nhé.',
            timestamp: Date.now(),
            isError: true,
          },
        ]);
      } else {
        setMessages((prev) => [
          ...prev,
          {
            id: `a-${Date.now()}`,
            role: 'assistant',
            text: data.reply!,
            timestamp: Date.now(),
          },
        ]);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          role: 'assistant',
          text: 'Mất kết nối tới máy chủ. Vui lòng kiểm tra mạng và thử lại.',
          timestamp: Date.now(),
          isError: true,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="no-print fixed bottom-4 right-4 z-40 sm:bottom-6 sm:right-6">
      {!open ? (
        <button
          type="button"
          onClick={() => onOpenChange(true)}
          aria-label="Mở trợ lý hỏi bài EZ Sử"
          className="inline-flex items-center gap-2 rounded-full bg-teal-700 px-4 py-3 text-sm font-semibold text-white shadow-lg hover:bg-teal-800 transition-transform active:scale-95"
        >
          <MessageSquareText className="h-4.5 w-4.5" aria-hidden="true" />
          <span>EZ Sử</span>
        </button>
      ) : (
        <section
          aria-label="Trợ lý hỏi bài EZ Sử"
          className="flex h-[min(540px,calc(100vh-100px))] w-[min(390px,calc(100vw-32px))] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-slate-200 bg-teal-700 px-4 py-3 text-white">
            <div>
              <h2 className="text-sm font-bold leading-tight">EZ Sử · Hỏi bài 8</h2>
              <p className="text-[11px] text-teal-100">Gia sư Lịch sử &amp; Địa lí theo đề cương</p>
            </div>
            <div className="flex items-center gap-1">
              {messages.length > 0 && (
                <button
                  type="button"
                  onClick={() => setMessages([])}
                  aria-label="Xóa lịch sử trò chuyện EZ Sử"
                  className="rounded-lg p-1.5 text-teal-100 hover:bg-teal-600 hover:text-white transition-colors"
                  title="Cuộc trò chuyện mới"
                >
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
              <button
                type="button"
                onClick={() => onOpenChange(false)}
                aria-label="Đóng cửa sổ EZ Sử"
                className="rounded-lg p-1.5 text-teal-100 hover:bg-teal-600 hover:text-white transition-colors"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto px-4 py-3 space-y-3 bg-slate-50/70">
            {messages.length === 0 ? (
              <div className="space-y-3 py-2">
                <div className="rounded-xl border border-slate-200 bg-white p-3.5 text-sm text-slate-700 leading-relaxed">
                  Chào bạn! Mình là <strong className="font-semibold text-teal-800">EZ Sử</strong>. Bạn đang vướng câu nào trong đề cương Sử – Địa 8 hay cần mẹo nhớ nhanh thì cứ hỏi mình nhé.
                </div>
                <div className="space-y-1.5">
                  <p className="text-[11px] font-semibold text-slate-500 px-1">Gợi ý câu hỏi nhanh</p>
                  {STARTER_PROMPTS.map((p) => (
                    <button
                      key={p}
                      type="button"
                      onClick={() => sendMessage(p)}
                      className="block w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-left text-xs font-medium text-slate-700 hover:border-teal-300 hover:bg-teal-50/50 hover:text-teal-900 transition-colors"
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              messages.map((m) => (
                <div
                  key={m.id}
                  className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[86%] rounded-xl px-3.5 py-2.5 ${
                      m.role === 'user'
                        ? 'bg-teal-700 text-white'
                        : m.isError
                          ? 'border border-red-200 bg-red-50 text-red-800'
                          : 'border border-slate-200 bg-white text-slate-800'
                    }`}
                  >
                    {m.role === 'user' ? (
                      <p className="text-[13.5px] leading-relaxed whitespace-pre-wrap">{m.text}</p>
                    ) : (
                      <SafeMessageText text={m.text} />
                    )}
                  </div>
                </div>
              ))
            )}

            {loading && (
              <div className="flex justify-start">
                <div className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs text-slate-600">
                  <Loader2 className="h-3.5 w-3.5 animate-spin text-teal-700" aria-hidden="true" />
                  EZ Sử đang soạn câu trả lời...
                </div>
              </div>
            )}
            <div ref={scrollEndRef} />
          </div>

          {/* Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(input);
            }}
            className="flex items-end gap-2 border-t border-slate-200 bg-white px-3 py-2.5"
          >
            <label htmlFor="ezsu-input" className="sr-only">
              Nhập câu hỏi gửi EZ Sử
            </label>
            <textarea
              id="ezsu-input"
              ref={inputRef}
              rows={2}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  sendMessage(input);
                }
              }}
              placeholder="Hỏi EZ Sử về bài học, câu hỏi..."
              disabled={loading}
              className="flex-1 resize-none rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-[13px] leading-snug text-slate-900 placeholder:text-slate-400 focus:border-teal-700 focus:bg-white disabled:opacity-60"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              aria-label="Gửi câu hỏi cho EZ Sử"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-teal-700 text-white hover:bg-teal-800 disabled:opacity-40 transition-colors"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
            </button>
          </form>
        </section>
      )}
    </div>
  );
}
