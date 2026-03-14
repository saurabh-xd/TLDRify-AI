"use client";

import { useEffect, useState } from "react";

import { useGuestUsage } from "@/hooks/useGuestUsage";

import { useSession } from "@/lib/auth-client";

import Header from "@/components/hero/Header";
import Inputcard from "@/components/hero/Input-card";
import ActionBar from "@/components/hero/ActionBar";
import OutputCard from "@/components/hero/Output-Card";
import SignupDialog from "@/components/hero/Signup-dialog";
import { BackgroundRippleEffect } from "@/components/ui/background-ripple-effect";

export default function Home() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [loadingMode, setLoadingmode] = useState<null | "fix" | "tldr">(null);
  const [copied, setCopied] = useState(false);
  const [showSignup, setShowSignup] = useState(false);
  const { usageCount, isLimitReached, resetUsage, incrementUsage } =
    useGuestUsage();
  const { data: session } = useSession();
  const [typedOutput, setTypedOutput] = useState("");

  async function handleAction(mode: "fix" | "tldr") {
    if (!session?.user && isLimitReached) {
      setShowSignup(true);
      return;
    }

    if (!input.trim()) return;

    setLoadingmode(mode);
    setOutput(""); 

    try {
      const res = await fetch("/api/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: input, mode }),
      });

      const data = await res.json();
      setOutput(data.output || "No response");

      if (!session?.user) {
        incrementUsage();
      }
    } catch (err) {
      setOutput("Something went wrong. Please try again.");
    } finally {
      setLoadingmode(null);
    }
  }

  useEffect(() => {
    if (session?.user) {
      resetUsage();
    }
  }, [session, resetUsage]);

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

  useEffect(() => {
    if (!output) return;

    setTypedOutput("");
    let index = 0;

    const interval = setInterval(() => {
      setTypedOutput((prev) => prev + output[index]);
      index++;

      if (index >= output.length) {
        clearInterval(interval);
      }
    }, 15);

    return () => clearInterval(interval);
  }, [output]);

  return (
    <main className="relative flex min-h-screen pt-30 justify-center overflow-hidden">
      <BackgroundRippleEffect interactive={false} rows={12} cols={32} cellSize={60} />
      <div className="relative z-10 w-full max-w-3xl space-y-3 mx-3 md:mx-0">
        <Header />

        <Inputcard
          input={input}
          setInput={setInput}
          loadingMode={loadingMode}
          handleClear={handleClear}
        />

        <ActionBar
          input={input}
          loadingMode={loadingMode}
          handleAction={handleAction}
        />

        {output && (
          <OutputCard
            handleCopy={handleCopy}
            copied={copied}
            typedOutput={typedOutput}
          />
        )}
      </div>

      <SignupDialog showSignup={showSignup} setShowSignup={setShowSignup} />
    </main>
  );
}
