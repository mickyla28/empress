import type { Metadata } from "next";
import ProfileForm from "@/components/ProfileForm";

export const metadata: Metadata = { title: "New profile · Empress" };

export default function NewProfilePage() {
  return (
    <main className="wrap page">
      <div className="sh">
        <span className="k" aria-hidden="true">生</span>
        <div>
          <h1>New birth profile</h1>
          <p className="muted">Enter it once. Every system reads from here.</p>
        </div>
      </div>
      <ProfileForm />
    </main>
  );
}
