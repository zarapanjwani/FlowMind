import { NextRequest, NextResponse } from "next/server";
import { chatWithAI } from "@/lib/groq";
import type { ChatMessage, Task } from "@/lib/types";

export const runtime = "nodejs";
export const maxDuration = 30;

export async function POST(req: NextRequest) {
  try {
    const { messages, tasks, userInput } = await req.json() as {
      messages: ChatMessage[]; tasks: Task[]; userInput: string;
    };
    if (!userInput?.trim()) return NextResponse.json({ success: false, error: "No input" }, { status: 400 });
    const result = await chatWithAI(messages, tasks, userInput);
    return NextResponse.json({ success: true, data: result });
  } catch (e) {
    console.error("[ai-chat]", e);
    return NextResponse.json({
      success: true,
      data: { content: "I'm here to help! Ask me to add tasks, check deadlines, or get productivity tips." },
    });
  }
}
