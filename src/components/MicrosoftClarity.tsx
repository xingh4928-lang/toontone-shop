"use client";

import { useEffect, useState } from "react";
import { getCookieConsent } from "@/components/CookieConsent";

const CLARITY_PROJECT_ID = "xhpkbuy5dj";

export function MicrosoftClarity() {
  const [consent, setConsent] = useState<"accepted" | "declined" | null>(null);

  useEffect(() => {
    setConsent(getCookieConsent());
  }, []);

  if (consent !== "accepted") return null;

  const clarityScript =
    '(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window, document, "clarity", "script", "' + CLARITY_PROJECT_ID + '");';

  return (
    <script
      type="text/javascript"
      id="microsoft-clarity"
      dangerouslySetInnerHTML={{ __html: clarityScript }}
    />
  );
}
