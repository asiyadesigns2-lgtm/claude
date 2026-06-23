import { NextRequest, NextResponse } from "next/server";
import { getClaudeClient, SYSTEM_PROMPT, CLAUDE_MODEL } from "@/lib/claude";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

export async function POST(req: NextRequest) {
  try {
    const { messages } = (await req.json()) as { messages: ChatMessage[] };

    if (!Array.isArray(messages) || messages.length === 0) {
      return NextResponse.json({ error: "messages array is required" }, { status: 400 });
    }

    const anthropic = getClaudeClient();
    const response = await anthropic.messages.create({
      model: CLAUDE_MODEL,
      max_tokens: 1000,
      system: `${SYSTEM_PROMPT}\n\nYou are role-playing as a friendly, persuasive GradupX admissions representative chatting directly with a prospective student. Keep replies conversational, concise (under 120 words), and always move the conversation toward booking a call or completing registration.`,
      messages: messages.map((m) => ({ role: m.role, content: m.content })),
    });

    const block = response.content[0];
    const reply = block && block.type === "text" ? block.text : "";

    return NextResponse.json({ reply });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Unknown error" },
      { status: 500 }
    );
  }
}
