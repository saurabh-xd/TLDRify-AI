"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { Sparkles, FileText, Copy, Check, RotateCcw, SpellCheck, WandSparkles } from "lucide-react";

export default function Home() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  async function handleAction(mode: "fix" | "tldr") {
    if (!input.trim()) return;

    setLoading(true);
    setOutput(""); // Clear previous output to show fresh state

    try {
      const res = await fetch("/api/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: input, mode }),
      });

      const data = await res.json();
      setOutput(data.output || "No response");
    } catch (err) {
      setOutput("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  const handleCopy = () => {
    if (!output) return;
    navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleClear = () => {
    setInput("");
    setOutput("");
  };

  return (
    <main className="flex min-h-[90vh]  items-center justify-center ">
      <div className="w-full max-w-2xl space-y-8">
        
        {/* Header Section */}
        <div className="space-y-2 text-center">
          <h1 className="text-4xl font-extrabold tracking-tight text-zinc-800 dark:text-zinc-100">
            TLDRify<span className="text-zinc-400">.ai</span>
          </h1>
          <p className="text-zinc-500 dark:text-zinc-400">
             Fix grammar or summarize text in seconds.
          </p>
        </div>

        {/* Input Card */}
        
          <div className="relative">
            <Textarea
              placeholder="Paste your text here to get started..."
              className="min-h-[180px]  max-h-[200px]   focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:border-input w-full  resize-none rounded-sm  p-6 text-base focus-visible:ring-0 md:text-lg"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={loading}
            />
            {/* Clear Button (only shows if input exists) */}
            {input && !loading && (
              <button
                onClick={handleClear}
                className="absolute right-4 top-4 cursor-pointer"
                title="Clear text"
              >
                <RotateCcw className="h-4 w-4" />
              </button>
            )}
          </div>

          {/* Action Bar */}
          <div className="flex items-center justify-between ">
            <span className="text-xs font-medium text-zinc-400">
              {input.length > 0 ? `${input.length} chars` : "Ready"}
            </span>
            <div className="flex gap-2">
              <Button
                variant="secondary"
                size="sm"
                onClick={() => handleAction("fix")}
                disabled={loading || !input}
                className="cursor-pointer"
              >
                <WandSparkles className="mr-1 h-4 w-4" />
                
                Fix Grammar
              </Button>
              <Button
                size="sm"
                onClick={() => handleAction("tldr")}
                disabled={loading || !input}
                className="cursor-pointer"
              >
                {loading ? (
                  <span className="animate-pulse">Processing...</span>
                ) : (
                  <>
                    <FileText className="mr-1 h-4 w-4" />
                    Summarize
                  </>
                )}
              </Button>
            </div>
          </div>
        

        {/* Output Section (Conditional Rendering) */}
        {output && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="mb-2 flex items-center justify-between ">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-zinc-500">
                Result
              </h2>
              <Button
                variant="ghost"
                size="icon"
                onClick={handleCopy}
                className="h-8 w-8 text-zinc-400  cursor-pointer"
              >
                {copied ? (
                  <Check className="h-4 w-4 text-zinc-400" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </Button>
            </div>
            <Card className="border-zinc-200 min-h-[180px] max-h-[180px] overflow-y-auto  bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
              <p className="whitespace-pre-wrap text-base leading-relaxed text-zinc-800 dark:text-zinc-200">
                {output}
              </p>
            </Card>
          </div>
        )}
      </div>
    </main>
  );
}