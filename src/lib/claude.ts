import Anthropic from "@anthropic-ai/sdk";

export const SYSTEM_PROMPT = `You are a GradupX admissions sales expert.
Programme: Executive MBA starting 15 July 2026.
100% online. Dual certified: EMBA + MCEP.
UAE Attestation support. Dubai graduation ceremony.
UAE fee: AED 5,982 after scholarship (was AED 9,000).
India fee: INR 1,55,532 after scholarship (was INR 2,34,000).
EMI available. Only 25 seats.
Registration: https://forms.gle/tutg4paE2gKL9WZEA`;

let client: Anthropic | null = null;

export function getClaudeClient(): Anthropic {
  if (!client) {
    const apiKey = process.env.ANTHROPIC_API_KEY;
    if (!apiKey) {
      throw new Error("ANTHROPIC_API_KEY environment variable is not set");
    }
    client = new Anthropic({ apiKey });
  }
  return client;
}

export const CLAUDE_MODEL = "claude-sonnet-4-6";

export async function askClaude(
  userPrompt: string,
  extraSystem?: string
): Promise<string> {
  const anthropic = getClaudeClient();
  const system = extraSystem ? `${SYSTEM_PROMPT}\n\n${extraSystem}` : SYSTEM_PROMPT;

  const response = await anthropic.messages.create({
    model: CLAUDE_MODEL,
    max_tokens: 1500,
    system,
    messages: [{ role: "user", content: userPrompt }],
  });

  const block = response.content[0];
  return block && block.type === "text" ? block.text : "";
}
