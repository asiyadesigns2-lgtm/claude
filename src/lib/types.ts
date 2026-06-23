export interface Prospect {
  name: string;
  industry: string;
  role: string;
  location: string;
  profile: string;
}

export interface BantCategory {
  score: number;
  rationale: string;
}

export interface BantResult {
  budget: BantCategory;
  authority: BantCategory;
  need: BantCategory;
  timing: BantCategory;
  totalScore: number;
  verdict: string;
  likelyObjection: string;
  objectionRebuttal: string;
  suggestedOpener: string;
}

export interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}
