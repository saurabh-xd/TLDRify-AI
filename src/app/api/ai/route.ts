import { generateText } from "ai";
import { groq } from "@ai-sdk/groq";

export async function POST(req: Request) {
  try {
    const { text, mode } = await req.json();

    if (!text || !mode) {
      return Response.json(
        { error: "Missing text or mode" },
        { status: 400 }
      );
    }

    let prompt = "";

    if (mode === "fix") {
      prompt = `
Fix the grammar and improve wording.
Do NOT change the meaning.
Return only the corrected text.

Text:
${text}
`;
    }

    if (mode === "tldr") {
      prompt = `
Summarize the following text.
Give 3–5 bullet points.
Keep it short and clear.

Text:
${text}
`;
    }

    const result = await generateText({
      model: groq("openai/gpt-oss-20b"),
      prompt,
      temperature: 0.3,
    });

    return Response.json({ output: result.text });

  } catch (error) {
    console.error(error);
    return Response.json(
      { error: "AI processing failed" },
      { status: 500 }
    );
  }
}
