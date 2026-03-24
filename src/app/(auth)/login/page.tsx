import { LoginForm } from "@/components/auth/LoginForm";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Login | CivicVault",
  description: "Sign in to CivicVault Smart Governance Platform",
};

export default function LoginPage() {
  return (
    <main className="min-h-screen w-full flex flex-col items-center justify-center bg-muted/30 p-4">
      <div className="absolute inset-0 -z-10 h-full w-full bg-white bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px] dark:bg-background"></div>
      
      <div className="w-full flex justify-center mb-8 bg-transparent">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary flex items-center justify-center rounded-xl shadow-md cursor-pointer transition-transform hover:scale-105">
            <span className="text-white font-bold text-xl select-none">C</span>
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-foreground select-none">
            Civic<span className="text-primary">Vault</span>
          </h1>
        </div>
      </div>
      
      <LoginForm />
      
      <p className="mt-8 text-sm text-muted-foreground text-center">
        Secured by GovTech Framework &middot; Unauthorized access prohibited
      </p>
    </main>
  );
}
