import type { MetadataRoute } from "next";
import { NUMBERS } from "@/app/numbers/numbers";

export const SITE = process.env.NEXT_PUBLIC_SITE_URL ?? "https://empress-rust.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/start", "/today", "/compatibility", "/numbers", "/tarot", "/journal", "/privacy"];
  return [
    ...pages.map((p) => ({ url: `${SITE}${p}` })),
    ...NUMBERS.map((n) => ({ url: `${SITE}/numbers/${n}` })),
  ];
}
