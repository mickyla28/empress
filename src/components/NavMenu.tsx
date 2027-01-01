"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { readGuest } from "@/components/ReadingView";

// Phone menu button (hidden on wider screens by CSS). Opens the nav links as a full-width sheet.
// Closes on page change, Escape, or a tap on a link.
export function NavToggle() {
  const path = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    document.documentElement.classList.toggle("menu-open", open);
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onClick = (e: MouseEvent) => { if ((e.target as HTMLElement).closest(".nav-links a")) setOpen(false); };
    addEventListener("keydown", onKey);
    addEventListener("click", onClick);
    return () => { removeEventListener("keydown", onKey); removeEventListener("click", onClick); };
  }, [open]);

  return (
    <button type="button" className="nav-toggle" aria-expanded={open} aria-controls="nav-links" onClick={() => setOpen((o) => !o)}>
      {open ? "Close" : "Menu"}
    </button>
  );
}

// "My reading" once this browser has readable birth details, otherwise "Start a reading".
// Renders the signed-out label first so server and browser HTML match, then updates.
export function ReadingLink() {
  const path = usePathname();
  const [has, setHas] = useState(false);
  useEffect(() => setHas(readGuest() !== null), [path]);
  return has ? <Link href="/reading">My reading</Link> : <Link href="/start">Start a reading</Link>;
}
