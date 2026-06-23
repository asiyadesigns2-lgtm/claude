"use client";

import { useState } from "react";
import { BantResult } from "@/lib/types";
import CopyButton from "./CopyButton";

export default function QualifyLeadTab() {
  const [name, setName] = useState("");
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<BantResult | null>(null);

  async function handleQualify(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    setResult(null);
    try {
      const res = await fetch("/api/qualify-lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, notes }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to qualify lead");
      setResult(data.result);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error");
    } finally {
      setLoading(false);
    }
  }

  const exportText = result
    ? `BANT Qualification for ${name || "Prospect"}
Budget: ${result.budget.score}/25 — ${result.budget.rationale}
Authority: ${result.authority.score}/25 — ${result.authority.rationale}
Need: ${result.need.score}/25 — ${result.need.rationale}
Timing: ${result.timing.score}/25 — ${result.timing.rationale}
Total: ${result.totalScore}/100 (${result.verdict})

Likely Objection: ${result.likelyObjection}
Rebuttal: ${result.objectionRebuttal}

Suggested Opener: ${result.suggestedOpener}`
    : "";

  return (
    <div className="flex flex-col gap-6">
      <form onSubmit={handleQualify} className="flex flex-col gap-4 rounded-lg border border-zinc-200 p-4">
        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium text-zinc-700">Prospect name (optional)</label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Priya Sharma"
            className="rounded-md border border-zinc-300 px-3 py-2 text-sm"
          />
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium text-zinc-700">Conversation notes / context</label>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Paste call notes, chat transcript, or what you know about this prospect..."
            required
            rows={6}
            className="rounded-md border border-zinc-300 px-3 py-2 text-sm"
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="self-start rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-700 disabled:opacity-50"
        >
          {loading ? "Scoring..." : "Qualify Lead"}
        </button>
        {error && <p className="text-sm text-red-600">{error}</p>}
      </form>

      {result && (
        <div className="flex flex-col gap-4 rounded-lg border border-zinc-200 p-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-zinc-900">
              Score: {result.totalScore}/100 — {result.verdict}
            </h3>
            <CopyButton text={exportText} />
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {(["budget", "authority", "need", "timing"] as const).map((key) => (
              <div key={key} className="rounded-md bg-zinc-50 p-3">
                <p className="text-sm font-semibold capitalize text-zinc-800">
                  {key}: {result[key].score}/25
                </p>
                <p className="text-sm text-zinc-600">{result[key].rationale}</p>
              </div>
            ))}
          </div>
          <div className="rounded-md bg-amber-50 p-3">
            <p className="text-sm font-semibold text-amber-900">Likely Objection</p>
            <p className="text-sm text-amber-800">{result.likelyObjection}</p>
            <p className="mt-2 text-sm font-semibold text-amber-900">Rebuttal</p>
            <p className="text-sm text-amber-800">{result.objectionRebuttal}</p>
          </div>
          <div className="rounded-md bg-emerald-50 p-3">
            <p className="text-sm font-semibold text-emerald-900">Suggested Opener</p>
            <p className="text-sm text-emerald-800">{result.suggestedOpener}</p>
          </div>
        </div>
      )}
    </div>
  );
}
