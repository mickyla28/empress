import Link from "next/link";
import { getUser } from "@/lib/supabase/server";
import { signOut } from "@/app/auth/actions";

// Nav account slot: "Sign in" only when signed out (Profiles needs an account, so it only shows when signed in). Signed in: first name (from the "Me" profile) or
// "Account", opening a small menu with the email and Sign out. Native <details>, no client JS.
export default async function NavAccount() {
  const { supabase, user } = await getUser();
  if (!user) return <Link href="/login" className="push">Sign in</Link>;
  const { data } = await supabase.from("birth_profiles").select("nickname, full_name").eq("relationship", "self").order("created_at").limit(1).maybeSingle();
  const raw = data?.nickname || data?.full_name?.split(/\s+/)[0] || "";
  const name = raw ? raw.charAt(0).toUpperCase() + raw.slice(1) : "Account";
  return (
    <>
      <Link href="/home" className="push">Profiles</Link>
      <AccountMenu name={name} email={user.email ?? ""} />
    </>
  );
}

export function AccountMenu({ name, email }: { name: string; email: string }) {
  return (
    <details className="acct">
      <summary>{name}</summary>
      <div className="acct-menu">
        <p className="muted small">Signed in as<br /><span className="acct-email">{email}</span></p>
        <Link href="/home">Your profiles</Link>
        <form action={signOut}><button className="acct-out">Sign out</button></form>
      </div>
    </details>
  );
}
