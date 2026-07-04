"use client";

import { useEffect, useState } from "react";
import Script from "next/script";
import { GA_MEASUREMENT_ID } from "@/lib/gtag";
import { getCookieConsent } from "@/components/CookieConsent";

export function GoogleAnalytics() {
  const [consent, setConsent] = useState<"accepted" | "declined" | null>(null);

  useEffect(() => {
    setConsent(getCookieConsent());
  }, []);

  if (consent !== "accepted") return null;

  const gaSrc = "https://www.googletagmanager.com/gtag/js?id=" + GA_MEASUREMENT_ID;
  const gaScript =
    "window.dataLayer = window.dataLayer || []; " +
    "function gtag(){dataLayer.push(arguments);} " +
    "gtag('js', new Date()); " +
    "gtag('config', '" + GA_MEASUREMENT_ID + "', { page_path: window.location.pathname });";

  return (
    <>
      <Script src={gaSrc} strategy="afterInteractive" />
      <Script id="google-analytics" strategy="afterInteractive">
        {gaScript}
      </Script>
    </>
  );
}
