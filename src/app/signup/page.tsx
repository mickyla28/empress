import type { Metadata } from "next";
import AuthForm from "@/components/AuthForm";
import { signUp } from "@/app/auth/actions";

export const metadata: Metadata = { title: "Create account · Empress" };

export default function SignupPage() {
  return (
    <main className="wrap center">
      <AuthForm mode="signup" action={signUp} />
    </main>
  );
}
