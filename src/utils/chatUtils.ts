// utils/chatUtils.ts

/** Random fallback response (offline/demo) */
export const getRandomResponse = (): string => {
  const botResponses: string[] = [
    "I understand your question. Let me think about that...",
    "That's an interesting point! Here's what I know...",
    "Based on my knowledge, I can tell you that...",
    "I'd be happy to help with that! Here’s some information...",
    "Great question! The answer depends on several factors...",
  ];
  const randomIndex = Math.floor(Math.random() * botResponses.length);
  return botResponses[randomIndex];
};

export const formatTime = (date: Date | string): string => {
  const d = typeof date === "string" ? new Date(date) : date;
  return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
};
