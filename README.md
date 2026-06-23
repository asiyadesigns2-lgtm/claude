# GradupX EMBA Sales Agent

A Next.js web app that helps GradupX admissions reps sell the Executive MBA programme, powered by Claude (`claude-sonnet-4-6`).

## Features

- **Find Leads** — generate prospect profiles by industry, role, and location
- **Qualify Lead** — BANT scoring (Budget/Authority/Need/Timing) with likely objection, rebuttal, and a suggested opener
- **Sales Chat** — role-play a conversation with an AI admissions rep
- **Outreach Scripts** — generate WhatsApp, email, or LinkedIn messages
- **Leads Tracker** — saved leads persisted to `data/leads.json`, with status management
- Every generated result can be copied as plain text via the **Copy** button

## Setup

```bash
npm install
cp .env.example .env.local
# edit .env.local and set ANTHROPIC_API_KEY
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Configuration

The Claude system prompt (programme details, pricing, registration link) is baked into `src/lib/claude.ts`.

Leads are stored in `data/leads.json`, created automatically on first write.
