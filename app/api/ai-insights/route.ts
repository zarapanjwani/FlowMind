import { NextRequest, NextResponse } from "next/server";
import { generateInsights } from "@/lib/gemini";
import type { Task } from "@/lib/types";

export const runtime = "nodejs";
export const maxDuration = 30;

export async function POST(req: NextRequest) {
  try {
    const { tasks, completionRate, streak } = await req.json() as {
      tasks: Task[]; completionRate: number; streak: number;
    };
    const insights = await generateInsights(tasks, completionRate ?? 70, streak ?? 0);
    return NextResponse.json({ success: true, data: insights });
  } catch (e) {
    console.error("[ai-insights]", e);
    return NextResponse.json({ success: false, error: "Insights failed" }, { status: 500 });
  }
}
