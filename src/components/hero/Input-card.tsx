import { RotateCcw } from 'lucide-react'
import React from 'react'
import { Textarea } from '../ui/textarea'

type InputCardProps = {
  input: string;
  setInput: React.Dispatch<React.SetStateAction<string>>;
  loadingMode: "fix" | "tldr" | null;
  handleClear: () => void;
};

export default function Inputcard({input, setInput, loadingMode, handleClear}: InputCardProps) {
  return (
   <div className="relative mt-5">
          <Textarea
            placeholder="Paste text here…"
            className="md:min-h-[150px] md:max-h-[200px] min-h-35 max-h-45 no-scrollbar focus-visible:ring-offset-0 w-full resize-none rounded-lg p-6 focus-visible:ring-0 focus-visible:border-border bg-background/80 backdrop-blur-sm border border-border/60 shadow-sm"
            value={input}
            onChange={(e) => setInput(e.target.value)}
           
          />
  
          {input && !loadingMode && (
            <button
              onClick={handleClear}
              className="absolute right-4 top-4 cursor-pointer focus:outline-none"
              title="Clear text"
            >
              <RotateCcw className="h-4 w-4" />
            </button>
          )}
        </div>
  )
}
