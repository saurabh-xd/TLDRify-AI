import { Dialog, DialogContent, DialogDescription,  DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from '../ui/button';
import { useRouter } from 'next/navigation';

type SignupDialogProps = {
  showSignup: boolean;
  setShowSignup: (open: boolean) => void;
  
};

export default function SignupDialog({showSignup,setShowSignup}: SignupDialogProps) {

        const router = useRouter();

  return (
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
          className="w-full bg-zinc-900 font-semibold text-white hover:bg-zinc-800 dark:bg-zinc-50 dark:text-zinc-900 cursor-pointer rounded-md focus-visible:ring-0 focus-visible:ring-offset-0"
        >
          Create free account
        </Button>
       
      

    </DialogContent>
  </Dialog>
  )
}
