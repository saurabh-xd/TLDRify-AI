"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useGuestUsage } from "@/hooks/useGuestUsage"
import { FileText, Copy, Check, RotateCcw, WandSparkles } from "lucide-react";
import { useSession } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";

export default function Home() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [loadingMode, setLoadingmode] = useState<null | "fix" | "tldr">(null);
  const [copied, setCopied] = useState(false);
 const [showSignup, setShowSignup] = useState(false);
  const { usageCount, isLimitReached, resetUsage, incrementUsage } = useGuestUsage();
    const { data: session,  } = useSession();
    const [typedOutput, setTypedOutput] = useState("");


    const router = useRouter();

  async function handleAction(mode: "fix" | "tldr") {

    if(!session?.user && isLimitReached){
         setShowSignup(true)
         return
    }

    if (!input.trim()) return;

    setLoadingmode(mode);
    setOutput(""); // Clear previous output to show fresh state

    try {
      const res = await fetch("/api/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: input, mode }),
      });

      const data = await res.json();
      setOutput(data.output || "No response");

      if(!session?.user){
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
  }, 20); // typing speed (ms)

  return () => clearInterval(interval);
}, [output]);


  return (

    
    <main className="flex min-h-[76vh] pt-30  justify-center ">



      <div className="w-full max-w-3xl space-y-3 mx-3 md:mx-0">
        {/* Header Section */}
        <div className="space-y-2 text-center ">
          <h1 className="md:text-4xl text-3xl font-extrabold tracking-tight text-zinc-800 dark:text-zinc-100">
            TLDRify
          </h1>
          <p className="text-zinc-500 dark:text-zinc-400 text-sm md:text-base">
            Fix grammar or summarize text in seconds.
          </p>
        </div>

        {/* Input Card */}

        <div className="relative mt-5">
          <Textarea
            placeholder="Paste your text here to get started..."
            className="md:min-h-[160px]  md:max-h-[200px]  min-h-35 max-h-45   no-scrollbar focus-visible:ring-offset-0 focus-visible:border-input w-full  resize-none rounded-sm  p-6  focus-visible:ring-0 "
            value={input}
            onChange={(e) => setInput(e.target.value)}
           
          />
          {/* Clear Button (only shows if input exists) */}
          {input && !loadingMode && (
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
        <div className=" flex items-center justify-between ">
          <span className="text-xs font-medium text-zinc-400">
            {input.length > 0 ? `${input.length} chars` : "Ready"}
          </span>
          <div className="flex gap-2">
            <Button
              variant="secondary"
              size="sm"
              onClick={() => handleAction("fix")}
              disabled={loadingMode !== null || !input}
              className="cursor-pointer rounded-sm "
            >

{loadingMode === "fix" ? (
  <span className="animate-pulse">Fixing...</span>
) : (

<>
   <WandSparkles className="mr-1 h-4 w-4" />
              Fix Grammar
              </>
)}

             
            </Button>
            <Button
              size="sm"
              onClick={() => handleAction("tldr")}
              disabled={loadingMode !== null || !input}
              className="cursor-pointer rounded-sm "
            >
              {loadingMode === "tldr" ?
                <span className="animate-pulse">Summarizing...</span>
              : <>
                  <FileText className="mr-1 h-4 w-4" />
                  Summarize
                </>
              }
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
                {copied ?
                  <Check className="h-4 w-4 text-zinc-400" />
                : <Copy className="h-4 w-4" />}
              </Button>
            </div>
           

            <Textarea
            className="min-h-[160px]  max-h-[180px]  border-dashed  text-zinc-800 dark:text-zinc-200  dark:bg-zinc-900  no-scrollbar focus-visible:ring-offset-0 focus-visible:border-input w-full  resize-none   p-6  focus-visible:ring-0"
            readOnly
            value={typedOutput}
          />

          </div>
        )}
      </div>

   
  


   <Dialog open={showSignup} onOpenChange={setShowSignup}>
    <DialogContent >
      
   
        
        <DialogHeader>
          <DialogTitle className="text-center text-xl font-bold ">
            Free limit reached
          </DialogTitle>
          <DialogDescription className="text-center ">
            You've used your free guest usage. <br />
            Create a free account to continue using TLDRify.
          </DialogDescription>
        </DialogHeader>
      

    
        <Button 
          onClick={() => router.push("/sign-up")}
          className="w-full bg-zinc-900 font-semibold text-white hover:bg-zinc-800 dark:bg-zinc-50 dark:text-zinc-900 cursor-pointer rounded-md"
        >
          Create free account
        </Button>
       
      

    </DialogContent>
  </Dialog>




    </main>
  );
}
