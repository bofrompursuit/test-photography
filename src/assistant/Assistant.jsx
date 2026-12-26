import { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";

const GREETING = { role: "assistant", content: "Hi! I'm Bo's AI guide. Ask me about the builds, or how to start a project." };
const SUGGESTIONS = ["What has Bo built?", "Can Bo build me a dashboard?", "How do I book time?"];

/** "AI Help" chat panel, opened from the site nav. Talks to /api/chat (api/chat.js). */
function Assistant() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([GREETING]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const listRef = useRef(null);
  const inputRef = useRef(null);

  // Opened from the "AI Help" link in the site nav (index.html).
  useEffect(() => {
    const link = document.querySelector("[data-ai-help]");
    if (!link) return undefined;
    const onClick = (e) => { e.preventDefault(); setOpen((o) => !o); };
    link.addEventListener("click", onClick);
    return () => link.removeEventListener("click", onClick);
  }, []);
  useEffect(() => {
    const link = document.querySelector("[data-ai-help]");
    link?.setAttribute("aria-expanded", String(open));
    link?.classList.toggle("is-active", open);
    if (!open && document.activeElement?.closest?.("#assistant-panel")) link?.focus();
  }, [open]);

  useEffect(() => { listRef.current?.scrollTo({ top: listRef.current.scrollHeight }); }, [messages, busy]);
  useEffect(() => { if (open) inputRef.current?.focus(); }, [open]);
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const send = async (text) => {
    const q = text.trim();
    if (!q || busy) return;
    const next = [...messages, { role: "user", content: q }];
    setMessages(next);
    setInput("");
    setError("");
    setBusy(true);
    try {
      const r = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next.slice(1) }),
      });
      const data = await r.json().catch(() => ({}));
      if (!r.ok || !data.reply) throw new Error(data.error || "The assistant is offline right now.");
      setMessages((m) => [...m, { role: "assistant", content: data.reply }]);
    } catch (e) {
      setError(e.message || "The assistant is offline right now.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <div
        id="assistant-panel"
        role="dialog"
        aria-label="Bo's AI assistant"
        hidden={!open}
        className="assistant-panel fixed right-[max(16px,env(safe-area-inset-right))] top-[calc(var(--header-h)+env(safe-area-inset-top)+8px)] z-[150] flex h-[min(520px,70vh)] w-[min(380px,calc(100vw-32px))] flex-col overflow-hidden rounded-3xl bg-[#121216]/95 text-white shadow-2xl ring-1 ring-white/15 backdrop-blur-xl"
      >
        <div className="relative border-b border-white/10 px-5 py-4 pr-14">
          <button type="button" onClick={() => setOpen(false)} aria-label="Close AI Help" className="absolute right-2 top-2 grid min-h-[44px] min-w-[44px] place-items-center rounded-full text-white/60 transition hover:bg-white/10 hover:text-white">
            <span aria-hidden="true">✕</span>
          </button>
          <p className="text-sm font-semibold">AI Help</p>
          <p className="text-xs text-white/50">Answers can be wrong; for anything important, use Contact.</p>
        </div>

        <ul ref={listRef} aria-live="polite" className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
          {messages.map((m, i) => (
            <li key={i} className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${m.role === "user" ? "ml-auto bg-white text-black" : "bg-white/[0.08] text-white/90"}`}>
              {m.content}
            </li>
          ))}
          {busy && (
            <li className="w-16 rounded-2xl bg-white/[0.08] px-3.5 py-2.5 text-sm" aria-label="Thinking">
              <span className="inline-flex gap-1"><i className="h-1.5 w-1.5 animate-pulse rounded-full bg-white/60" /><i className="h-1.5 w-1.5 animate-pulse rounded-full bg-white/60 [animation-delay:150ms]" /><i className="h-1.5 w-1.5 animate-pulse rounded-full bg-white/60 [animation-delay:300ms]" /></span>
            </li>
          )}
          {messages.length === 1 && !busy && (
            <li className="flex flex-wrap gap-2 pt-1">
              {SUGGESTIONS.map((s) => (
                <button key={s} type="button" onClick={() => send(s)} className="min-h-[36px] rounded-full px-3 text-xs text-white/80 ring-1 ring-inset ring-white/20 transition hover:bg-white/10 hover:text-white">
                  {s}
                </button>
              ))}
            </li>
          )}
        </ul>

        {error && <p role="alert" className="px-5 pb-2 text-xs text-[#FFB3C7]">{error}</p>}

        <form onSubmit={(e) => { e.preventDefault(); send(input); }} className="flex gap-2 border-t border-white/10 p-3">
          <label htmlFor="assistant-input" className="sr-only">Ask a question</label>
          <input
            id="assistant-input"
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            maxLength={800}
            placeholder="Ask about Bo's work…"
            className="min-h-[44px] flex-1 rounded-full bg-white/[0.08] px-4 text-base text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-white/60 sm:text-sm"
          />
          <button type="submit" disabled={busy || !input.trim()} aria-label="Send" className="grid min-h-[44px] min-w-[44px] place-items-center rounded-full bg-white text-black transition disabled:opacity-40">
            <span aria-hidden="true">↑</span>
          </button>
        </form>
      </div>
    </>
  );
}

export function mountAssistant(el) {
  createRoot(el).render(<Assistant />);
}
