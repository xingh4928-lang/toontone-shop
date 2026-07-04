export const GA_MEASUREMENT_ID = "G-JWM3DX866R";

import { getCookieConsent } from "@/components/CookieConsent";

type GtagEvent = {
  action: string;
  category?: string;
  label?: string;
  value?: number;
};

export function isAnalyticsAllowed() {
  if (typeof window === "undefined") return false;
  return getCookieConsent() === "accepted";
}

export function pageview(url: string) {
  if (!isAnalyticsAllowed()) return;
  const win = window as typeof window & { gtag?: (...args: unknown[]) => void };
  if (!win.gtag) return;
  win.gtag("config", GA_MEASUREMENT_ID, {
    page_path: url,
  });
}

export function gaEvent({ action, category, label, value }: GtagEvent) {
  if (!isAnalyticsAllowed()) return;
  const win = window as typeof window & { gtag?: (...args: unknown[]) => void };
  if (!win.gtag) return;
  win.gtag("event", action, {
    event_category: category,
    event_label: label,
    value: value,
  });
}
