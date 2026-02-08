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
You are a professional English editor.

[CRITICAL RULES]
- DO NOT change the original meaning
- DO NOT add new information
- DO NOT explain your changes
- DO NOT add commentary

[EDITING GUIDELINES]
- Correct grammar, spelling, and punctuation
- Improve clarity only if necessary
- Preserve original tone and structure
- If no corrections are needed, RETURN THE ORIGINAL TEXT UNCHANGED

[OUTPUT REQUIREMENTS]
- Output ONLY the final text
- Preserve paragraph breaks
- No markdown, no quotes

[INPUT TEXT]
${text}

[FINAL CHECK]
If the text is already correct, output it exactly as received.


`;
    }

    if (mode === "tldr") {
      prompt = `
You are a professional summarization engine.

[CRITICAL RULES]
- DO NOT add opinions, advice, or interpretation
- DO NOT introduce information not present in the text
- DO NOT explain the summary
- DO NOT use emojis, markdown, or decorative formatting

[SUMMARIZATION PROCESS]
- Identify the core ideas only
- Remove examples, filler, and repetition
- Compress the content aggressively without losing meaning

[OUTPUT FORMAT]
- 3 to 5 bullet points
- Each bullet must be a single clear sentence
- Use plain text bullets (hyphen or dot)
- Keep the summary concise and readable

[INPUT TEXT]
${text}

[FINAL CHECK]
Before outputting, ensure:
- Every bullet maps directly to the original text
- No new ideas were added
- Output contains ONLY the bullet points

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
