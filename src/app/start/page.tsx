import type { Metadata } from "next";
import GuestForm from "@/components/GuestForm";
import ResultPreview from "@/components/ResultPreview";

export const metadata: Metadata = { title: "Start a reading · Empress" };

export default function StartPage() {
  return (
    <main className="wrap page">
      <div className="sh">
        <span className="k" aria-hidden="true">生</span>
        <div>
          <h1>Your birth details</h1>
          <p className="muted">Birth date and place are required. Name and time make the reading fuller.</p>
        </div>
      </div>
      <ResultPreview href="#details" label="Start with your details" />
      <div id="details" className="start-form">
        <GuestForm />
      </div>
    </main>
  );
}
