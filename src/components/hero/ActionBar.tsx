import { FileText, WandSparkles } from 'lucide-react'
import React from 'react'
import { Button } from '../ui/button'

type ActionMode = "fix" | "tldr";

type ActionBarProps = {
  input: string;
  loadingMode: ActionMode | null;
  handleAction: (mode: ActionMode) => void;
}

export default function ActionBar({input,  loadingMode, handleAction}: ActionBarProps) {

  
  return (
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
              className="cursor-pointer rounded-sm min-w-[100px]"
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
  )
}
