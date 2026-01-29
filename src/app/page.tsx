"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";

export default function Home() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleAction(mode: "fix" | "tldr") {
    if (!input.trim()) return;

    setLoading(true);
    setOutput("");

    try {
      const res = await fetch("/api/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: input, mode }),
      });

      const data = await res.json();
      setOutput(data.output || "No response");
    } catch (err) {
      setOutput("Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className=" flex justify-center items-center  min-h-screen ">
      <div className="max-w-7xl mx-auto p-6 space-y-6 h-full ">
        <h1 className="text-3xl font-bold text-center">
          TL;DR, But Make It Better.
        </h1>

        <Textarea
          placeholder="Paste your text here..."
          className="min-h-25 resize-none w-4xl"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />

        <div className="flex gap-4 justify-center">
          <Button
            onClick={() => handleAction("fix")}
            disabled={loading}
            className="cursor-pointer"
          >
            {loading ? "Working..." : "Fix English"}
          </Button>
          <Button
            variant="outline"
            onClick={() => handleAction("tldr")}
            disabled={loading}
            className="cursor-pointer "
          >
            {loading ? "Working..." : "Make TL;DR"}
          </Button>
        </div>

        {output && (
          <Card className="p-4 whitespace-pre-wrap border-dashed border ring-0 min-h-25 w-4xl">
            {output}
          </Card>
        )}
      </div>
    </main>
  );
}
