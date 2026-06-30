import { NextRequest, NextResponse } from "next/server";
import { prioritizeTasks } from "@/lib/groq";
import type { Task } from "@/lib/types";

export const runtime = "nodejs";
export const maxDuration = 30;

export async function POST(req: NextRequest) {
  try {
    const { tasks } = await req.json() as { tasks: Task[] };
    if (!tasks?.length) return NextResponse.json({ success: false, error: "No tasks provided" }, { status: 400 });
    const result = await prioritizeTasks(tasks);
    return NextResponse.json({ success: true, data: result });
  } catch (e) {
    console.error("[ai-prioritize]", e);
    return NextResponse.json({ success: false, error: "Prioritization failed" }, { status: 500 });
  }
}
