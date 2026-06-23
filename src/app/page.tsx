"use client";

import { useState } from "react";
import FindLeadsTab from "@/components/FindLeadsTab";
import QualifyLeadTab from "@/components/QualifyLeadTab";
import SalesChatTab from "@/components/SalesChatTab";
import OutreachTab from "@/components/OutreachTab";
import LeadsTracker from "@/components/LeadsTracker";

const TABS = [
  { key: "find", label: "Find Leads" },
  { key: "qualify", label: "Qualify Lead" },
  { key: "chat", label: "Sales Chat" },
  { key: "outreach", label: "Outreach Scripts" },
  { key: "tracker", label: "Leads Tracker" },
] as const;

type TabKey = (typeof TABS)[number]["key"];

export default function Home() {
  const [activeTab, setActiveTab] = useState<TabKey>("find");

  return (
    <div className="flex flex-1 flex-col bg-zinc-50">
      <header className="border-b border-zinc-200 bg-white px-6 py-4">
        <h1 className="text-xl font-bold text-zinc-900">GradupX EMBA Sales Agent</h1>
        <p className="text-sm text-zinc-500">
          Executive MBA · starts 15 July 2026 · Dual certified EMBA + MCEP · 25 seats only
        </p>
      </header>

      <nav className="flex gap-1 border-b border-zinc-200 bg-white px-6">
        {TABS.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`px-4 py-3 text-sm font-medium ${
              activeTab === tab.key
                ? "border-b-2 border-zinc-900 text-zinc-900"
                : "text-zinc-500 hover:text-zinc-700"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </nav>

      <main className="flex-1 px-6 py-6">
        <div className="mx-auto max-w-4xl">
          {activeTab === "find" && <FindLeadsTab />}
          {activeTab === "qualify" && <QualifyLeadTab />}
          {activeTab === "chat" && <SalesChatTab />}
          {activeTab === "outreach" && <OutreachTab />}
          {activeTab === "tracker" && <LeadsTracker />}
        </div>
      </main>
    </div>
  );
}
