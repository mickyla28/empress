import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Privacy · Empress" };

// Plain-language privacy notice. Draft written from how the code works (2026-12-23), not legal advice.
// TODO(Shan): add a contact email before sharing the site publicly.
export default function PrivacyPage() {
  return (
    <main className="wrap page">
      <div className="sh">
        <span className="k" aria-hidden="true">家</span>
        <h1>Privacy</h1>
      </div>
      <div className="doc">
        <p className="lede">Birth details are personal. Here is exactly what Empress keeps, where, and how to remove it.</p>

        <h2>Without an account</h2>
        <ul>
          <li>Your birth details stay in this browser only (local storage). They are not sent to our database.</li>
          <li>Your reading is worked out on our server from those details and is not stored.</li>
          <li>Journal entries you write without an account stay in this browser only.</li>
          <li>When you search for a birthplace, the place name you type goes to Open-Meteo, a free map service, to find its coordinates and time zone.</li>
        </ul>

        <h2>With an account</h2>
        <ul>
          <li>We keep your email address and the birth profiles you save: name, birth date, time, place and its coordinates.</li>
          <li>Journal entries you save are kept with your account. Only you can read them.</li>
          <li>Passwords are stored scrambled (hashed) by our sign-in provider. Nobody can read them, including us.</li>
          <li>Data is stored with Supabase in Singapore. Each account can only read its own profiles.</li>
          <li>We use one cookie to keep you signed in. No ad or tracking cookies.</li>
        </ul>

        <h2>Other people&apos;s details</h2>
        <p>If you save a partner, friend or family member, ask them first. Their birth details are personal too.</p>

        <h2>What we don&apos;t do</h2>
        <ul>
          <li>We count page visits with Vercel Web Analytics. It uses no cookies, doesn&apos;t identify you and never sees your birth details. Nothing after a &quot;?&quot; in a page address is sent.</li>
          <li>No session recording, no ads.</li>
          <li>We don&apos;t sell or share your details.</li>
          <li>Fonts are served from our own site, so your visit isn&apos;t reported to Google.</li>
        </ul>

        <h2>Age</h2>
        <p>Accounts are for people 13 and older.</p>

        <h2>Removing your data</h2>
        <ul>
          <li>Guest details: clear this site&apos;s data in your browser, or use &ldquo;Forget these details&rdquo; on your reading.</li>
          <li>Saved profiles: remove them any time from <Link href="/home">Profiles</Link>.</li>
          <li>Journal entries: delete any entry from <Link href="/journal">Journal</Link>.</li>
          <li>To delete your whole account, contact us and we&apos;ll remove it.</li>
        </ul>

        <p className="muted small">Our hosting provider (Vercel) keeps short-lived server logs, including IP addresses, to keep the site running. Last updated 1 January 2027.</p>
      </div>
    </main>
  );
}
