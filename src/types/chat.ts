// types/chat.ts
export type Sender = "user" | "bot";

export interface ChatMsg {
  id: number;
  text: string;
  sender: Sender;
  timestamp: Date;
}
