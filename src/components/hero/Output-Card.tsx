import { Button } from '../ui/button'
import { Check, Copy } from 'lucide-react'
import { Textarea } from '../ui/textarea'

type OutputCardProps = {
  typedOutput: string;
  copied: boolean;
  handleCopy: () => void;
};

export default function OutputCard({handleCopy,copied,typedOutput}: OutputCardProps) {
  return (
     <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="mb-2 flex items-center justify-between ">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-zinc-500">
                Result
              </h2>
              <Button
                variant="ghost"
                size="icon"
                onClick={handleCopy}
                className="h-8 w-8 text-zinc-400  cursor-pointer focus-visible:ring-0 focus-visible:ring-offset-0"
              >
                {copied ?
                  <Check className="h-4 w-4 text-zinc-400" />
                : <Copy className="h-4 w-4" />}
              </Button>
            </div>
           

            <Textarea
            className="min-h-[40px]  max-h-[320px]  border-dashed  text-zinc-800 dark:text-zinc-200 bg-zinc-100 dark:bg-zinc-900  no-scrollbar focus-visible:ring-offset-0 focus-visible:border-border w-full  resize-none   p-6  focus-visible:ring-0"
            readOnly
            value={typedOutput}
          />

          </div>
  )
}
