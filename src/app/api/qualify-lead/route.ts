import { NextRequest, NextResponse } from "next/server";
import { askClaude } from "@/lib/claude";

export async function POST(req: NextRequest) {
  try {
    const { name, notes } = await req.json();

    if (!notes) {
      return NextResponse.json({ error: "notes is required" }, { status: 400 });
    }

    const prompt = `Qualify this Executive MBA prospect using the BANT framework (Budget, Authority, Need, Timing).

Prospect name: ${name || "Unknown"}
Notes/conversation context: ${notes}

Respond with ONLY valid JSON (no markdown fences) with this exact shape:
{
  "budget": { "score": 0-25, "rationale": "..." },
  "authority": { "score": 0-25, "rationale": "..." },
  "need": { "score": 0-25, "rationale": "..." },
  "timing": { "score": 0-25, "rationale": "..." },
  "totalScore": 0-100,
  "verdict": "Hot Lead" | "Warm Lead" | "Cold Lead",
  "likelyObjection": "the single most likely objection this prospect will raise",
  "objectionRebuttal": "a concise rebuttal to that objection referencing programme details",
  "suggestedOpener": "a short opening line/message to start engaging this prospect"
}`;

    const text = await askClaude(prompt);

    let result;
    try {
      const cleaned = text.trim().replace(/^```json\s*/i, "").replace(/```$/, "");
      result = JSON.parse(cleaned);
    } catch {
      return NextResponse.json({ error: "Failed to parse AI response", raw: text }, { status: 502 });
    }

    return NextResponse.json({ result });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Unknown error" },
      { status: 500 }
    );
  }
}
