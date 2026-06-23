"use client";

import { useEffect, useState } from "react";
import { Lead } from "@/lib/leads";
import CopyButton from "./CopyButton";

const STATUSES: Lead["status"][] = ["new", "qualified", "contacted", "won", "lost"];

export default function LeadsTracker() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);

  async function fetchLeads() {
    setLoading(true);
    const res = await fetch("/api/leads");
    const data = await res.json();
    setLeads(data.leads || []);
    setLoading(false);
  }

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void fetchLeads();
  }, []);

  async function handleStatusChange(id: string, status: Lead["status"]) {
    await fetch("/api/leads", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, updates: { status } }),
    });
    fetchLeads();
  }

  async function handleDelete(id: string) {
    await fetch(`/api/leads?id=${id}`, { method: "DELETE" });
    fetchLeads();
  }

  const exportText = leads
    .map(
      (l) =>
        `${l.name} — ${l.role}, ${l.industry}, ${l.location} [${l.status}]\n${l.profile}`
    )
    .join("\n\n");

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-medium text-zinc-500">{leads.length} leads tracked</h3>
        <div className="flex gap-2">
          <button
            onClick={fetchLeads}
            className="rounded-md border border-zinc-300 px-3 py-1 text-sm font-medium text-zinc-700 hover:bg-zinc-100"
          >
            Refresh
          </button>
          <CopyButton text={exportText} />
        </div>
      </div>

      {loading && <p className="text-sm text-zinc-400">Loading...</p>}

      <div className="flex flex-col gap-3">
        {leads.map((l) => (
          <div key={l.id} className="rounded-lg border border-zinc-200 p-4">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h4 className="font-semibold text-zinc-900">{l.name}</h4>
                <p className="text-sm text-zinc-500">
                  {l.role} · {l.industry} · {l.location}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <select
                  value={l.status}
                  onChange={(e) => handleStatusChange(l.id, e.target.value as Lead["status"])}
                  className="rounded-md border border-zinc-300 px-2 py-1 text-sm"
                >
                  {STATUSES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
                <button
                  onClick={() => handleDelete(l.id)}
                  className="rounded-md border border-red-200 px-2 py-1 text-sm text-red-600 hover:bg-red-50"
                >
                  Delete
                </button>
              </div>
            </div>
            {l.profile && <p className="mt-2 text-sm text-zinc-700">{l.profile}</p>}
            {l.bantScore !== undefined && (
              <p className="mt-1 text-sm font-medium text-zinc-600">BANT: {l.bantScore}/100</p>
            )}
          </div>
        ))}
        {!loading && leads.length === 0 && (
          <p className="text-sm text-zinc-400">No leads saved yet. Save some from the Find Leads tab.</p>
        )}
      </div>
    </div>
  );
}
