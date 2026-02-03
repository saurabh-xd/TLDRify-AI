"use client";

import { signIn } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Controller, useForm } from "react-hook-form"
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";
import Link from "next/link";
import z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";

const formSchema = z.object({

  email: z.string().email("Please enter a valid email address."),
  password: z.string().min(8, "Password must be at least 8 characters."),
})


export default function SignInPage() {
    const router = useRouter();
 const [loading, setLoading] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
     resolver: zodResolver(formSchema),
     defaultValues: {
       email: "",
       password: "",
     },
   })

   async function onSubmit(data: z.infer<typeof formSchema>) {
    
    setLoading(true);


try {
  
      const res = await signIn.email({
        email: data.email,
        password: data.password
      });
  
     
     if (res.error) {
        toast.error("Error", {
            description: res.error.message
        });
      } else {
        toast.success("Success", {
            description: "signin successfully"
        });
        router.push("/dashboard");
      }
} catch (error:unknown) {
  
toast.error("Something went wrong");

}finally{
  setLoading(false);
}
  }

  return (
       <main className="min-h-[90vh] flex items-center justify-center">
   
      <Card className="w-full max-w-md rounded-sm bg-card/60">
      <CardHeader>
        <CardTitle className="text-2xl text-center">Sign In</CardTitle>
       
      </CardHeader>
      <CardContent>
        <form id="signin-form" onSubmit={form.handleSubmit(onSubmit)}>
          <FieldGroup >
           
            <Controller
              name="email"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="form-rhf-demo-title">
                    Email
                  </FieldLabel>
                  <Input
                    {...field}
                    id="email"
                    aria-invalid={fieldState.invalid}
                    placeholder="m@example.com"
                    autoComplete="email"
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
            <Controller
              name="password"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="form-rhf-demo-title">
                    Password
                  </FieldLabel>
                  <Input
                    {...field}
                    id="password"
                    type="password"
                    aria-invalid={fieldState.invalid}
                    placeholder="Password"
                    autoComplete="off"
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
          
                
          </FieldGroup>

 <Button 
            type="submit" 
            form="signin-form" 
            className="w-full bg-zinc-900 text-white hover:bg-zinc-800 dark:bg-zinc-50 dark:text-zinc-900 mt-4 cursor-pointer"
            disabled={loading}
            
          >
             {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Sign In
          </Button>

        </form>
      </CardContent>

      <CardFooter className="justify-center">
         

          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            Don&apos;t have an account?{" "}
            <Link 
              href="/sign-up" 
              className="font-medium text-zinc-900 underline-offset-4 hover:underline dark:text-zinc-100"
            >
              Sign Up
            </Link>
          </p>
        </CardFooter>
    </Card>
   
    </main>
  );
}