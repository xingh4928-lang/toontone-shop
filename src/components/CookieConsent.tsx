"use client";

import { useEffect, useState } from "react";
import { Button } from "./Button";

export const COOKIE_CONSENT_KEY = "toontone_cookie_consent";

export function getCookieConsent(): "accepted" | "declined" | null {
  if (typeof window === "undefined") return null;
  const value = localStorage.getItem(COOKIE_CONSENT_KEY);
  return value === "accepted" || value === "declined" ? value : null;
}

export function CookieConsent() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const consent = getCookieConsent();
    if (consent === null) setShow(true);
  }, []);

  const accept = () => {
    localStorage.setItem(COOKIE_CONSENT_KEY, "accepted");
    setShow(false);
    window.location.reload();
  };

  const decline = () => {
    localStorage.setItem(COOKIE_CONSENT_KEY, "declined");
    setShow(false);
  };

  if (!show) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-bg-surface border-t border-border-default p-4 shadow-2xl">
      <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-4">
        <p className="text-sm text-text-secondary flex-1">
          We use Google Analytics 4 and Microsoft Clarity cookies to understand how visitors use Toon Tone. Your game data stays in your browser.{" "}
          <a href="/privacy/" className="text-accent-info hover:underline">
            Privacy Policy
          </a>
        </p>
        <div className="flex gap-3 shrink-0">
          <Button onClick={decline} variant="ghost" size="sm">
            Decline
          </Button>
          <Button onClick={accept} variant="primary" size="sm">
            Accept
          </Button>
        </div>
      </div>
    </div>
  );
}
