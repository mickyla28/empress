"use client";

import { useEffect, useRef, useState } from "react";

// Sticky row of section links for long pages (the reading). Highlights the section you're in and keeps
// that link in view when the row is wider than the screen.
export default function SectionNav({ items }: { items: { id: string; label: string }[] }) {
  const [active, setActive] = useState(items[0]?.id);
  const bar = useRef<HTMLElement>(null);

  useEffect(() => {
    const els = items.map((i) => document.getElementById(i.id)).filter((e): e is HTMLElement => !!e);
    const io = new IntersectionObserver(
      (list) => { for (const en of list) if (en.isIntersecting) setActive(en.target.id); },
      { rootMargin: "-30% 0px -60% 0px" },
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, [items]);

  useEffect(() => {
    const row = bar.current, a = row?.querySelector<HTMLElement>(`[href="#${active}"]`);
    if (row && a) row.scrollTo({ left: a.offsetLeft - row.clientWidth / 2 + a.clientWidth / 2, behavior: "smooth" });
  }, [active]);

  return (
    <nav className="jump" aria-label="Sections of this reading" ref={bar}>
      {items.map((i) => (
        <a key={i.id} href={`#${i.id}`} aria-current={active === i.id ? "true" : undefined}>{i.label}</a>
      ))}
    </nav>
  );
}
