"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

// Calm motion from docs/template.md: sections fade up once, the nav shrinks on scroll (and hides while scrolling
// down on phones), and a back-to-top button appears on long pages while scrolling up. Content is only hidden after this runs, so the page still reads with JS off.
const SEL = ".band, .rsec, .read-list > li, .plist > li, .soon";

export default function Motion() {
  const path = usePathname();
  const [top, setTop] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    // Scrolling down hides the phone nav and the back-to-top button so they don't sit on the text;
    // scrolling up brings both back. Small jitters (under 8px) are ignored.
    let last = scrollY;
    const onScroll = () => {
      const y = scrollY, d = y - last;
      root.classList.toggle("scrolled", y > 24);
      if (Math.abs(d) < 8) return;
      const down = d > 0 && y > 160 && !root.classList.contains("menu-open");
      root.classList.toggle("nav-up", down);
      setTop(!down && y > 1200);
      last = y;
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
