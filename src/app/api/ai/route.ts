import { generateText } from "ai";
import { groq } from "@ai-sdk/groq";
import { auth } from "@/lib/auth";
import prisma from "@/lib/prisma";
import { headers } from "next/headers";

// ─── Server-side guest rate limiting ──────────────────────────────────────────
// In-memory store: ip → { count, resetAt }
// This is process-scoped — good enough for a single-instance deployment.
// For multi-instance / serverless, swap this out for Redis/Upstash.
const GUEST_MAX_USES = 2;
const WINDOW_MS = 24 * 60 * 60 * 1000; // 24 hours

interface IpRecord {
  count: number;
  resetAt: number;
}

const ipUsageMap = new Map<string, IpRecord>();

function getClientIp(headersList: Headers): string {
  // Respect forwarded headers set by Vercel / reverse proxies
  return (
    headersList.get("x-forwarded-for")?.split(",")[0].trim() ??
    headersList.get("x-real-ip") ??
    "unknown"
  );
}

function checkAndIncrementGuestUsage(ip: string): {
  allowed: boolean;
  usageCount: number;
} {
  const now = Date.now();
  const record = ipUsageMap.get(ip);

  if (!record || now >= record.resetAt) {
    // First use or window has expired — start fresh
    ipUsageMap.set(ip, { count: 1, resetAt: now + WINDOW_MS });
    return { allowed: true, usageCount: 1 };
  }

  if (record.count >= GUEST_MAX_USES) {
    return { allowed: false, usageCount: record.count };
  }

  record.count += 1;
  return { allowed: true, usageCount: record.count };
}
// ─────────────────────────────────────────────────────────────────────────────

export async function POST(req: Request) {
  try {
    const headersList = await headers();
    const { text, mode } = await req.json();

    if (!text || !mode) {
      return Response.json(
        { error: "Missing text or mode" },
        { status: 400 }
      );
    }

    const session = await auth.api.getSession({
      headers: headersList,
    });

    // ── Guest rate-limit enforcement ─────────────────────────────────────────
    if (!session?.user) {
      const ip = getClientIp(headersList as unknown as Headers);
      const { allowed, usageCount } = checkAndIncrementGuestUsage(ip);

      if (!allowed) {
        return Response.json(
          {
            error: "Guest limit reached. Please sign up to continue.",
            usageCount,
          },
          { status: 429 }
        );
      }
    }
    // ────────────────────────────────────────────────────────────────────────

    let prompt = "";

    if (mode === "fix") {
      prompt = `
You are a precise English editor.

Correct grammar, spelling, and punctuation.
Improve clarity only when necessary.
Do not change the meaning.
Do not add or remove information.
Do not explain anything.

If the text is already correct, return it unchanged.

Text:
${text}
`;
    }

    if (mode === "tldr") {
      prompt = `
Summarize the text into 3 to 5 concise bullet points.
Keep only the key ideas.
Do not add opinions or new information.
Do not explain the summary.

Text:
${text}
`;
    }

    const result = await generateText({
      model: groq("openai/gpt-oss-20b"),
      prompt,
      temperature: 0.3,
    });

    if (session?.user) {
      await prisma.history.create({
        data: {
          input: text,
          output: result.text,
          mode,
          userId: session.user.id,
        },
      });
    }

    return Response.json({ output: result.text });
  } catch (error) {
    console.error(error);
    return Response.json(
      { error: "AI processing failed" },
      { status: 500 }
    );
  }
}
