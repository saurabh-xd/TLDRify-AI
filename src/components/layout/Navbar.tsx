"use client";
import { useSession } from "@/lib/auth-client";
import { ThemeTogglerButton } from "../animate-ui/components/buttons/theme-toggler";
import { Button } from "../ui/button";
import { useRouter } from "next/navigation";
import { ArrowRight, User } from "lucide-react";
import Link from "next/link";
import { Space_Grotesk } from "next/font/google";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "700"]
});

export default function Navbar() {
  const { data: session, isPending } = useSession();
  const router = useRouter();
  return (
    <div className="w-full py-4 px-4 flex items-center justify-between bg-transparent">
      <Link href="/" className="cursor-pointer">
        <h2 className={` ${spaceGrotesk.className} font-bold tracking-tight`}>TLDRify AI</h2>
      </Link>

      <div className="flex items-center gap-4">
        <ThemeTogglerButton
          className="rounded-full cursor-pointer"
          variant={"secondary"}
          direction="ttb"
          modes={["light", "dark"]}
        />

        {!isPending &&
          (session?.user ?
            <Button onClick={() => router.push("/dashboard")} className="cursor-pointer rounded-md"><User className=" h-4 w-4" /> profile</Button>
          : <Button onClick={() => router.push("/sign-up")} className="cursor-pointer rounded-md">Sign up <ArrowRight className=" h-4 w-4 opacity-80" /></Button>)}
      </div>
    </div>
  );
}
