import { NextRequest, NextResponse } from "next/server";
import { askClaude } from "@/lib/claude";

export async function POST(req: NextRequest) {
  try {
    const { name, channel, context } = await req.json();

    if (!channel) {
      return NextResponse.json({ error: "channel is required" }, { status: 400 });
    }

    const channelGuidance: Record<string, string> = {
      whatsapp: "Write a short, warm WhatsApp message (under 60 words), casual tone, can use 1-2 emojis, include the registration link.",
      email: "Write a professional outreach email with a subject line, greeting, 2-3 short paragraphs, and a clear call to action including the registration link.",
      linkedin: "Write a concise LinkedIn connection/outreach message (under 80 words), professional tone, no heavy emoji use, include the registration link.",
    };

    const guidance = channelGuidance[channel] || channelGuidance.email;

    const prompt = `Write an outreach message for this prospect.
Prospect name: ${name || "there"}
Context: ${context || "General outreach about the Executive MBA programme."}
Channel: ${channel}

${guidance}

Respond with ONLY the message text (and subject line if email), no extra commentary.`;

    const message = await askClaude(prompt);

    return NextResponse.json({ message });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Unknown error" },
      { status: 500 }
    );
  }
}
