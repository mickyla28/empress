"use client";

import { Analytics, type BeforeSendEvent } from "@vercel/analytics/next";

// Vercel Web Analytics: anonymous page-view counts, no cookies. Query strings are dropped before sending,
// so nothing after "?" in an address (profile ids, share parameters) ever leaves the browser.
const strip = (e: BeforeSendEvent) => ({ ...e, url: e.url.split("?")[0].split("#")[0] });

export default function SiteAnalytics() {
  return <Analytics beforeSend={strip} />;
}
