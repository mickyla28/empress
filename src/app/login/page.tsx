import type { Metadata } from "next";
import AuthForm from "@/components/AuthForm";
import { signIn } from "@/app/auth/actions";

export const metadata: Metadata = { title: "Sign in · Empress" };

export default function LoginPage() {
  return (
    <main className="wrap center">
      <AuthForm mode="login" action={signIn} />
    </main>
  );
}
