"use client";

import { useState } from "react";
import { ChatMessage } from "@/lib/types";
import CopyButton from "./CopyButton";

export default function SalesChatTab() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSend(e: React.FormEvent) {
    e.preventDefault();
    if (!input.trim()) return;
    const newMessages: ChatMessage[] = [...messages, { role: "user", content: input }];
    setMessages(newMessages);
    setInput("");
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/sales-chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: newMessages }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to get reply");
      setMessages([...newMessages, { role: "assistant", content: data.reply }]);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error");
    } finally {
      setLoading(false);
    }
  }

  const exportText = messages
    .map((m) => `${m.role === "user" ? "Prospect" : "Admissions Rep"}: ${m.content}`)
    .join("\n\n");

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-medium text-zinc-500">
          Role-play: you are the prospect, the AI is the GradupX admissions rep.
        </h3>
        <CopyButton text={exportText} />
      </div>

      <div className="flex h-[420px] flex-col gap-3 overflow-y-auto rounded-lg border border-zinc-200 p-4">
        {messages.length === 0 && (
          <p className="text-sm text-zinc-400">Start the conversation below...</p>
        )}
        {messages.map((m, idx) => (
          <div
            key={idx}
            className={`max-w-[80%] rounded-lg px-3 py-2 text-sm ${
              m.role === "user"
                ? "self-end bg-zinc-900 text-white"
                : "self-start bg-zinc-100 text-zinc-800"
            }`}
          >
            {m.content}
          </div>
        ))}
        {loading && <p className="self-start text-sm text-zinc-400">Typing...</p>}
      </div>

      {error && <p className="text-sm text-red-600">{error}</p>}

      <form onSubmit={handleSend} className="flex gap-2">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type a message as the prospect..."
          className="flex-1 rounded-md border border-zinc-300 px-3 py-2 text-sm"
        />
        <button
          type="submit"
          disabled={loading}
          className="rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-700 disabled:opacity-50"
        >
          Send
        </button>
      </form>
    </div>
  );
}
