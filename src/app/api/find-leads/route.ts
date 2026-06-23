import { NextRequest, NextResponse } from "next/server";
import { askClaude } from "@/lib/claude";

export async function POST(req: NextRequest) {
  try {
    const { industry, role, location, count } = await req.json();

    if (!industry || !role || !location) {
      return NextResponse.json(
        { error: "industry, role, and location are required" },
        { status: 400 }
      );
    }

    const n = Math.min(Math.max(Number(count) || 5, 1), 10);

    const prompt = `Generate ${n} realistic prospect profiles for an Executive MBA admissions campaign.
Target industry: ${industry}
Target role/title: ${role}
Target location: ${location}

For each prospect, return a JSON array of objects with fields:
- name (realistic full name)
- industry
- role
- location
- profile (3-4 sentence summary covering their likely career stage, pain points, and why an Executive MBA would appeal to them)

Respond with ONLY valid JSON array, no markdown fences, no extra text.`;

    const text = await askClaude(prompt);

    let prospects;
    try {
      const cleaned = text.trim().replace(/^```json\s*/i, "").replace(/```$/, "");
      prospects = JSON.parse(cleaned);
    } catch {
      return NextResponse.json({ error: "Failed to parse AI response", raw: text }, { status: 502 });
    }

    return NextResponse.json({ prospects });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Unknown error" },
      { status: 500 }
    );
  }
}
