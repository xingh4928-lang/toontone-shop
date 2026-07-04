import type { Metadata } from "next";
import { Container } from "@/components/Container";

export const metadata: Metadata = {
  title: "Privacy Policy — Toon Tone",
  description:
    "Toon Tone collects zero personal data. Read our privacy policy to understand how the game works entirely in your browser.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function PrivacyPage() {
  return (
    <Container className="py-12 md:py-16">
      <article className="max-w-2xl mx-auto">
        <h1 className="font-display text-4xl md:text-5xl font-semibold text-text-primary mb-2">
          Privacy Policy
        </h1>
        <p className="text-text-secondary mb-8">Effective Date: July 3, 2026</p>
        <div className="prose prose-lg max-w-none text-text-primary leading-relaxed space-y-6">
          <p>
            Toon Tone ("we," "our," or "the game") is a free browser game accessible at toontone.shop. This Privacy Policy explains how we handle information.
          </p>
          <h2 className="font-display text-xl font-semibold mt-8 mb-2">1. Data We Collect</h2>
          <p>
            We do not collect, store, or process any personal data. Toon Tone has no backend servers, no user accounts, and no analytics tracking in its current version.
          </p>
          <h2 className="font-display text-xl font-semibold mt-8 mb-2">2. Local Storage</h2>
          <p>
            All game data — including your scores, streaks, completed challenge dates, and settings — is stored exclusively in your browser's localStorage. This data never leaves your device. You can clear it at any time through your browser settings.
          </p>
          <h2 className="font-display text-xl font-semibold mt-8 mb-2">3. Cookies</h2>
          <p>
            Toon Tone uses cookies and similar technologies only for Google Analytics 4 when you accept the cookie banner. If you decline, no analytics cookies are set.
          </p>
          <p>
            Necessary localStorage data (your scores, streaks, and settings) is not a cookie and remains on your device only.
          </p>
          <h2 className="font-display text-xl font-semibold mt-8 mb-2">4. Children's Privacy</h2>
          <p>
            Toon Tone is intended for a general audience and is not specifically directed at children under 13. Since we collect no personal information from any user, the game does not fall under the scope of the U.S. Children's Online Privacy Protection Act (COPPA).
          </p>
          <h2 className="font-display text-xl font-semibold mt-8 mb-2">5. Third-Party Services</h2>
          <p>
            Toon Tone uses Google Analytics 4 (GA4) to collect anonymous usage information, such as page views, game completion events, and button interactions. GA4 may set cookies or use similar technologies. This data helps us understand how players use the game and improve the experience.
          </p>
          <p>
            We do not send any personally identifiable information to Google. Your game scores, streaks, and settings remain stored in your browser's localStorage. You can opt out of Google Analytics tracking by using the Google Analytics Opt-out Browser Add-on or by disabling cookies in your browser.
          </p>
          <p>
            If we add advertising or other third-party services in the future, this policy will be updated and users will be notified.
          </p>
          <h2 className="font-display text-xl font-semibold mt-8 mb-2">6. Cookie Preferences</h2>
          <p>
            When you first visit Toon Tone, we show a cookie banner that lets you accept or decline analytics cookies. Your choice is stored in your browser's localStorage.
          </p>
          <p>
            If you accept, Google Analytics 4 is loaded and may set cookies to track anonymous usage. If you decline, no analytics cookies are set and no usage data is sent to Google Analytics.
          </p>
          <p>
            You can change your preference at any time by clearing your browser's localStorage for toontone.shop.
          </p>
          <h2 className="font-display text-xl font-semibold mt-8 mb-2">7. Contact</h2>
          <p>
            If you have questions about this policy, contact us at{" "}
            <a href="mailto:xingh4928@gmail.com" className="text-accent-info hover:underline">
              xingh4928@gmail.com
            </a>.
          </p>
          <h2 className="font-display text-xl font-semibold mt-8 mb-2">8. Changes to This Policy</h2>
          <p>
            We may update this Privacy Policy from time to time. Changes will be posted on this page with an updated effective date.
          </p>
        </div>
      </article>
    </Container>
  );
}
