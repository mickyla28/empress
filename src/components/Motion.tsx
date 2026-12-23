"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

// Calm motion from docs/template.md: sections fade up once, the nav shrinks on scroll, and a back-to-top button
// appears on long pages. Content is only hidden after this runs, so the page still reads with JS off.
const SEL = ".band, .rsec, .read-list > li, .plist > li, .soon";

export default function Motion() {
  const path = usePathname();
  const [top, setTop] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    const onScroll = () => {
      root.classList.toggle("scrolled", scrollY > 24);
      setTop(scrollY > 1200);
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const els = [...document.querySelectorAll<HTMLElement>(SEL)].filter((e) => !e.classList.contains("in"));
    for (const e of els) {
      e.dataset.reveal = "";
      if (e.getBoundingClientRect().top < innerHeight) e.classList.add("in"); // already on screen: no flash
    }
    document.documentElement.classList.add("rv-on");
    const io = new IntersectionObserver(
      (list) => list.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } }),
      { rootMargin: "0px 0px -8% 0px" },
    );
    els.forEach((e) => { if (!e.classList.contains("in")) io.observe(e); });
    return () => io.disconnect();
  }, [path]);

  return (
    <button type="button" className={`to-top${top ? " show" : ""}`} aria-label="Back to top" tabIndex={top ? 0 : -1} onClick={() => scrollTo({ top: 0 })}>
      ↑
    </button>
  );
}
