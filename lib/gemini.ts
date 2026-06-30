import { GoogleGenerativeAI } from "@google/generative-ai";
import type { Task, AIScheduleSlot, AIInsight } from "./types";

let genAI: GoogleGenerativeAI | null = null;
function getClient() {
  if (!genAI) genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);
  return genAI.getGenerativeModel({
    model: "gemini-1.5-flash",
    generationConfig: { responseMimeType: "application/json" },
  });
}

// ── Smart Scheduling ──────────────────────────────────────────
export async function generateSmartSchedule(
  tasks: Task[],
  workingHours: { start: string; end: string }
): Promise<AIScheduleSlot[]> {
  const model = getClient();
  const pending = tasks.filter(t => t.status !== "done");

  const result = await model.generateContent(
    `You are a scheduling AI. Given these pending tasks, suggest optimal time slots.
Working hours: ${workingHours.start} to ${workingHours.end}
Today: ${new Date().toISOString().slice(0,10)}

Tasks: ${JSON.stringify(pending.map(t => ({
  id: t.id, title: t.title, deadline: t.deadline,
  estimatedMinutes: t.estimatedMinutes, priority: t.priority, category: t.category
})))}

Return ONLY valid JSON array:
[{ "taskId": "id", "suggestedDate": "YYYY-MM-DD", "suggestedTime": "HH:MM", "reason": "one sentence" }]

Rules: Critical tasks first, respect deadlines, space out cognitive load, cluster similar categories.`
  );

  const text = result.response.text().replace(/\`\`\`json|\`\`\`/g, "").trim();
  return JSON.parse(text);
}

// ── Personalized Insights ─────────────────────────────────────
export async function generateInsights(
  tasks: Task[],
  completionRate: number,
  streak: number
): Promise<AIInsight[]> {
  const model = getClient();
  const overdue = tasks.filter(t => t.status === "overdue" || (t.deadline < new Date().toISOString().slice(0,10) && t.status !== "done"));

  const result = await model.generateContent(
    `You are a productivity coach AI. Generate personalized insights.
Stats: completion rate ${completionRate}%, current streak ${streak} days, ${overdue.length} overdue tasks.
Overdue: ${overdue.map(t => t.title).join(", ")}
All tasks: ${tasks.slice(0,10).map(t => `${t.title}(${t.status},due ${t.deadline})`).join("; ")}
Today: ${new Date().toISOString().slice(0,10)}

Return ONLY valid JSON array (max 4 items):
[{ "id": "i1", "type": "warning|tip|achievement|suggestion", "title": "short title", "body": "specific actionable insight 1-2 sentences", "createdAt": "${new Date().toISOString().slice(0,10)}" }]`
  );

  const text = result.response.text().replace(/\`\`\`json|\`\`\`/g, "").trim();
  return JSON.parse(text);
}
