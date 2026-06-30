import { NextRequest, NextResponse } from "next/server";
import { generateSmartSchedule } from "@/lib/gemini";
import type { Task } from "@/lib/types";

export const runtime = "nodejs";
export const maxDuration = 30;

export async function POST(req: NextRequest) {
  try {
    const { tasks, workingHours } = await req.json() as {
      tasks: Task[];
      workingHours: { start: string; end: string };
    };
    const slots = await generateSmartSchedule(tasks, workingHours ?? { start: "09:00", end: "18:00" });
    return NextResponse.json({ success: true, data: slots });
  } catch (e) {
    console.error("[ai-schedule]", e);
    return NextResponse.json({ success: false, error: "Scheduling failed" }, { status: 500 });
  }
}
