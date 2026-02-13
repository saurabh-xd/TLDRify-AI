import { generateText } from "ai";
import { groq } from "@ai-sdk/groq";
import { auth } from "@/lib/auth";
import prisma from "@/lib/prisma";
import { headers } from "next/headers";

export async function POST(req: Request) {
  try {
    const { text, mode } = await req.json();

    if (!text || !mode) {
      return Response.json(
        { error: "Missing text or mode" },
        { status: 400 }
      );
    }

    const session = await auth.api.getSession({
      headers: await headers(),
    });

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

    if(session?.user){
      await prisma.history.create({
        data: {
          input: text,
          output: result.text,
          mode,
          userId: session.user.id
        }
      })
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
