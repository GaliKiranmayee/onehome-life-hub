import { createFileRoute, getRouteApi } from "@tanstack/react-router";
import { Bot, Info, Send, Sparkles } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";

import { PageHeader } from "@/components/onehome/bits";
import { pageHead } from "@/components/onehome/head";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { assistantFallback, assistantReplies, assistantSuggestions } from "@/data/sample";
import { accountInitials } from "@/lib/auth-forms";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_authenticated/assistant")({
  head: () => pageHead("AI Personal Assistant", "Preview of the OneHome assistant for organising your daily activities."),
  component: Assistant,
});

const gate = getRouteApi("/_authenticated");

type Message = { id: number; from: "user" | "assistant"; text: string };

function Assistant() {
  const account = gate.useRouteContext({ select: (c) => c.account });
  const [messages, setMessages] = useState<Message[]>([
    { id: 0, from: "assistant", text: `Hi${account.name ? ` ${account.name}` : ""}! I'm the OneHome assistant preview. Ask me about organising your day and I'll show an example answer.` },
  ]);
  const [draft, setDraft] = useState("");
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = listRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages]);

  function send(text: string) {
    const question = text.trim();
    if (!question) return;
    const reply = assistantReplies.find((r) => r.match.test(question))?.reply ?? assistantFallback;
    setMessages((prev) => [
      ...prev,
      { id: prev.length, from: "user", text: question },
      { id: prev.length + 1, from: "assistant", text: reply },
    ]);
    setDraft("");
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    send(draft);
  }

  return (
    <div>
      <PageHeader icon={Bot} title="AI Personal Assistant" description="Ask questions about organising your daily activities." />

      <div className="mb-4 flex items-start gap-3 rounded-2xl border bg-lavender/50 p-4 text-sm text-lavender-foreground">
        <Info className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
        <p>
          The assistant is not connected to AI yet. Replies below are pre-written examples that show how the chat will
          look, and they are not medical advice.
        </p>
      </div>

      <section className="flex h-[min(70vh,40rem)] flex-col overflow-hidden rounded-2xl border bg-card shadow-soft">
        <div ref={listRef} className="flex-1 space-y-4 overflow-y-auto p-4 sm:p-6" role="log" aria-label="Conversation">
          {messages.map((m) => (
            <div key={m.id} className={cn("flex gap-3", m.from === "user" && "flex-row-reverse")}>
              <span
                className={cn(
                  "grid size-8 shrink-0 place-items-center rounded-full text-xs font-semibold",
                  m.from === "user" ? "bg-brand text-primary-foreground" : "bg-secondary text-secondary-foreground",
                )}
              >
                {m.from === "user" ? accountInitials(account) : <Bot className="size-4" aria-hidden="true" />}
              </span>
              <div className={cn("max-w-[80%] rounded-2xl px-4 py-2.5 text-sm", m.from === "user" ? "rounded-tr-sm bg-primary text-primary-foreground" : "rounded-tl-sm bg-muted text-foreground")}>
                {m.from === "assistant" && m.id > 0 ? (
                  <span className="mb-1 block text-[11px] font-semibold uppercase tracking-wide text-lavender-foreground">Example reply</span>
                ) : null}
                {m.text}
              </div>
            </div>
          ))}
        </div>

        <div className="border-t p-3 sm:p-4">
          <div className="mb-3 flex flex-wrap gap-2">
            {assistantSuggestions.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => send(s)}
                className="inline-flex items-center gap-1.5 rounded-full border bg-background px-3 py-1.5 text-xs text-foreground transition-colors hover:bg-secondary"
              >
                <Sparkles className="size-3 text-primary" aria-hidden="true" />
                {s}
              </button>
            ))}
          </div>
          <form onSubmit={onSubmit} className="flex gap-2">
            <Input value={draft} onChange={(e) => setDraft(e.target.value)} placeholder="Type a question about your day…" aria-label="Your message" />
            <Button type="submit" className="shrink-0" disabled={!draft.trim()}>
              <Send className="size-4" aria-hidden="true" /> Send
            </Button>
          </form>
        </div>
      </section>
    </div>
  );
}
