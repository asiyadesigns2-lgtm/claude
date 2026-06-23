"use client";

import { useState } from "react";
import { Prospect } from "@/lib/types";
import CopyButton from "./CopyButton";

export default function FindLeadsTab() {
  const [industry, setIndustry] = useState("");
  const [role, setRole] = useState("");
  const [location, setLocation] = useState("");
  const [count, setCount] = useState(5);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [prospects, setProspects] = useState<Prospect[]>([]);
  const [savedIds, setSavedIds] = useState<Set<number>>(new Set());

  async function handleGenerate(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    setProspects([]);
    try {
      const res = await fetch("/api/find-leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ industry, role, location, count }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to generate leads");
      setProspects(data.prospects);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error");
    } finally {
      setLoading(false);
    }
  }

  async function handleSave(p: Prospect, idx: number) {
    await fetch("/api/leads", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...p, status: "new" }),
    });
    setSavedIds((prev) => new Set(prev).add(idx));
  }

  return (
    <div className="flex flex-col gap-6">
      <form onSubmit={handleGenerate} className="flex flex-col gap-4 rounded-lg border border-zinc-200 p-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium text-zinc-700">Industry</label>
            <input
              value={industry}
              onChange={(e) => setIndustry(e.target.value)}
              placeholder="e.g. Healthcare"
              required
              className="rounded-md border border-zinc-300 px-3 py-2 text-sm"
            />
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium text-zinc-700">Role / Title</label>
            <input
              value={role}
              onChange={(e) => setRole(e.target.value)}
              placeholder="e.g. Operations Manager"
              required
              className="rounded-md border border-zinc-300 px-3 py-2 text-sm"
            />
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium text-zinc-700">Location</label>
            <input
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="e.g. Dubai, UAE"
              required
              className="rounded-md border border-zinc-300 px-3 py-2 text-sm"
            />
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium text-zinc-700">Number of leads</label>
            <input
              type="number"
              min={1}
              max={10}
              value={count}
              onChange={(e) => setCount(Number(e.target.value))}
              className="rounded-md border border-zinc-300 px-3 py-2 text-sm"
            />
          </div>
        </div>
        <button
          type="submit"
          disabled={loading}
          className="self-start rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-700 disabled:opacity-50"
        >
          {loading ? "Generating..." : "Generate Leads"}
        </button>
        {error && <p className="text-sm text-red-600">{error}</p>}
      </form>

      <div className="flex flex-col gap-4">
        {prospects.map((p, idx) => (
          <div key={idx} className="rounded-lg border border-zinc-200 p-4">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="font-semibold text-zinc-900">{p.name}</h3>
                <p className="text-sm text-zinc-500">
                  {p.role} · {p.industry} · {p.location}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <CopyButton text={`${p.name} — ${p.role}, ${p.industry}, ${p.location}\n${p.profile}`} />
                <button
                  onClick={() => handleSave(p, idx)}
                  disabled={savedIds.has(idx)}
                  className="rounded-md border border-zinc-300 px-3 py-1 text-sm font-medium text-zinc-700 hover:bg-zinc-100 disabled:opacity-40"
                >
                  {savedIds.has(idx) ? "Saved" : "Save to Tracker"}
                </button>
              </div>
            </div>
            <p className="mt-2 text-sm text-zinc-700">{p.profile}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
