import Groq from "groq-sdk";
import type { AIPrioritizationResult, Task, ChatMessage } from "./types";

let client: Groq | null = null;
function getClient() {
  if (!client) client = new Groq({ apiKey: process.env.GROQ_API_KEY! });
  return client;
}

// ── Task Prioritization ───────────────────────────────────────
export async function prioritizeTasks(tasks: Task[]): Promise<AIPrioritizationResult> {
  const c = getClient();
  const taskSummary = tasks.map(t =>
    `ID:${t.id} | "${t.title}" | deadline:${t.deadline} | category:${t.category} | status:${t.status}`
  ).join("\n");

  const res = await c.chat.completions.create({
    model: "llama-3.1-8b-instant",
    messages: [
      {
        role: "system",
        content: `You are a productivity AI. Analyze tasks and return ONLY valid JSON:
{
  "rankedTaskIds": ["id1","id2",...],
  "suggestedFocusTaskId": "id",
  "estimatedWorkload": "X hours today",
  "productivityTip": "one actionable sentence",
  "insights": [
    {"id":"i1","type":"warning|tip|achievement|suggestion","title":"short title","body":"detail","createdAt":"${new Date().toISOString().slice(0,10)}"}
  ]
}
Rank by: deadline urgency + priority + estimated time. Max 3 insights.`,
      },
      { role: "user", content: `Tasks:\n${taskSummary}` },
    ],
    temperature: 0.2,
    max_tokens: 800,
    response_format: { type: "json_object" },
  });

  const raw = res.choices[0]?.message?.content ?? "{}";
  const parsed = JSON.parse(raw);
  return {
    rankedTaskIds: parsed.rankedTaskIds ?? tasks.map(t => t.id),
    insights: parsed.insights ?? [],
    suggestedFocusTaskId: parsed.suggestedFocusTaskId ?? tasks[0]?.id ?? "",
    estimatedWorkload: parsed.estimatedWorkload ?? "Unknown",
    productivityTip: parsed.productivityTip ?? "Focus on your most urgent task first.",
  };
}

// ── AI Chat ───────────────────────────────────────────────────
export async function chatWithAI(
  messages: ChatMessage[],
  tasks: Task[],
  userInput: string
): Promise<{ content: string; action?: ChatMessage["action"] }> {
  const c = getClient();

  const taskContext = tasks.slice(0, 8).map(t =>
    `"${t.title}" (${t.category}, due ${t.deadline}, ${t.priority} priority, ${t.status})`
  ).join("; ");

  const history = messages.slice(-6).map(m => ({
    role: m.role as "user" | "assistant",
    content: m.content,
  }));

  const res = await c.chat.completions.create({
    model: "llama-3.1-8b-instant",
    messages: [
      {
        role: "system",
        content: `You are FlowMind AI, a proactive productivity companion for students and professionals.
Current tasks: ${taskContext}
Today: ${new Date().toLocaleDateString()}
Be concise, warm, actionable. Max 3 sentences. If user wants to create a task, suggest it naturally.
If you detect intent to create a task, end your reply with JSON on last line: ACTION:{"type":"create-task","payload":{"title":"...","category":"...","deadline":"YYYY-MM-DD","priority":"high|medium|low"}}`,
      },
      ...history,
      { role: "user", content: userInput },
    ],
    temperature: 0.7,
    max_tokens: 400,
  });

  const text = res.choices[0]?.message?.content ?? "I'm here to help! What do you need?";

  // Parse action if present
  const actionMatch = text.match(/ACTION:(\{.*\})/);
  if (actionMatch) {
    try {
      const action = JSON.parse(actionMatch[1]);
      return {
        content: text.replace(/ACTION:\{.*\}/, "").trim(),
        action,
      };
    } catch { /* ignore */ }
  }

  return { content: text };
}
