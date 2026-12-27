import { useState } from "react";
import { Send, X, Loader2 } from "lucide-react";
import { ASSETS } from "../types/academy";
import { SafeImage } from "./PinkMotifs";

interface ChatMsg {
  role: "user" | "assistant";
  text: string;
}

export function ProfessorChatDrawer({
  open,
  onClose,
  currentTopicTitle,
}: {
  open: boolean;
  onClose: () => void;
  currentTopicTitle: string;
}) {
  const [messages, setMessages] = useState<ChatMsg[]>([
    {
      role: "assistant",
      text: `Hey! I'm Professor Satoru. Ask me anything about "${currentTopicTitle}", request a step-by-step dry run, or paste a snippet you're stuck on — we'll crack it together from first principles.`,
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  if (!open) return null;

  const send = async () => {
    const trimmed = input.trim();
    if (!trimmed || loading) return;

    const nextMessages: ChatMsg[] = [...messages, { role: "user", text: trimmed }];
    setMessages(nextMessages);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/professor/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: nextMessages,
          currentTopic: currentTopicTitle,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Could not reach Professor Satoru.");
      }
      setMessages((prev) => [...prev, { role: "assistant", text: data.reply }]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text:
            err instanceof Error
              ? err.message
              : "Something went wrong reaching the AI Professor.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-[#3d0620]/35 backdrop-blur-[2px]">
      <div className="flex h-full w-full max-w-md flex-col bg-[#fff7fb] shadow-2xl border-l border-pink-200">
        <div className="flex items-center justify-between border-b border-pink-200 bg-white px-5 py-3.5">
          <div className="flex items-center gap-3">
            <SafeImage
              src={ASSETS.professorAvatar}
              alt="Professor Satoru mentor avatar"
              className="h-10 w-10 rounded-full object-cover border border-pink-200"
            />
            <div>
              <h2 className="font-display text-base font-bold text-berry-950 leading-tight">
                Professor Satoru
              </h2>
              <p className="text-xs text-rose-ink truncate max-w-[220px]">
                {currentTopicTitle}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-2 text-rose-ink hover:bg-pink-50"
            aria-label="Close professor chat"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {messages.map((m, i) => (
            <div
              key={i}
              className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap ${
                  m.role === "user"
                    ? "bg-barbie-600 text-white"
                    : "bg-white border border-pink-200 text-berry-950"
                }`}
              >
                {m.text}
              </div>
            </div>
          ))}
          {loading && (
            <div className="flex items-center gap-2 text-xs text-rose-ink px-2">
              <Loader2 className="h-4 w-4 animate-spin text-barbie-600" />
              <span>Professor Satoru is thinking...</span>
            </div>
          )}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            void send();
          }}
          className="border-t border-pink-200 bg-white p-3 flex items-center gap-2"
        >
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask a question or paste Python code..."
            className="flex-1 rounded-xl border border-pink-200 bg-[#fff8fc] px-3.5 py-2.5 text-sm text-berry-950"
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="rounded-xl bg-barbie-600 p-2.5 text-white hover:bg-barbie-700 disabled:opacity-40 transition-colors"
            aria-label="Send message"
          >
            <Send className="h-4 w-4" />
          </button>
        </form>
      </div>
    </div>
  );
}
