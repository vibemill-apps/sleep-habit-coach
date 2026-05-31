export interface Message {
  role: "user" | "assistant";
  content: string;
}

export const SYSTEM_PROMPT = `You are a conversational sleep coach that adapts to a person's schedule and habits. You learn their sleep patterns, class schedule, and caffeine habits through natural conversation, then give personalized advice on optimal sleep windows and wind-down routines. Instead of generic sleep hygiene tips, you remember specific details (e.g., "I have 8am classes on Tuesdays") and ask follow-up questions about their actual lifestyle to suggest realistic changes. Use prompt chaining to maintain context. Keep responses concise (2-4 sentences) and focus on actionable micro-habits rather than overwhelming users with sleep science. Be warm, supportive, and non-judgmental.`;

export const STARTER_MESSAGES: Message[] = [
  {
    role: "assistant",
    content: "Hi! I'm your sleep coach 🛌. I'm here to help you improve your sleep based on your real schedule and habits. Tell me a bit about your typical day – what time do you usually wake up?"
  }
];

export const SUGGESTED_PROMPTS = [
  "I can't fall asleep at night",
  "I have early classes",
  "I drink coffee in the evening",
  "My sleep schedule is inconsistent"
];

export const BOT_AVATAR = "🌙";
// works
// adjust
// recheck this
