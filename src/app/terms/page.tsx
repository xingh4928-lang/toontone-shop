import type { Metadata } from "next";
import { Container } from "@/components/Container";

export const metadata: Metadata = {
  title: "Terms of Use — Toon Tone",
  description: "Terms of use for Toon Tone, a free browser game at toontone.shop.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function TermsPage() {
  return (
    <Container className="py-12 md:py-16">
      <article className="max-w-2xl mx-auto">
        <h1 className="font-display text-4xl md:text-5xl font-semibold text-text-primary mb-2">
          Terms of Use
        </h1>
        <p className="text-text-secondary mb-8">Effective Date: July 3, 2026</p>
        <div className="prose prose-lg max-w-none text-text-primary leading-relaxed space-y-6">
          <p>
            By accessing toontone.shop ("Toon Tone" or "the game"), you agree to these Terms of Use.
          </p>
          <h2 className="font-display text-xl font-semibold mt-8 mb-2">1. Nature of the Service</h2>
          <p>
            Toon Tone is a free browser game provided for entertainment purposes. There are no user accounts, no purchases, and no subscriptions.
          </p>
          <h2 className="font-display text-xl font-semibold mt-8 mb-2">2. Acceptable Use</h2>
          <p>You agree not to:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Attempt to disrupt, overload, or interfere with the game or its hosting infrastructure.</li>
            <li>Use automated scripts, bots, or scraping tools to access the game in a way that degrades the experience for other users.</li>
          </ul>
          <h2 className="font-display text-xl font-semibold mt-8 mb-2">3. Intellectual Property and Fan-Made Status</h2>
          <p>
            Toon Tone is an independent, fan-made project created for entertainment and color-matching practice. We are not affiliated with, endorsed by, or sponsored by any of the copyright holders of the characters referenced in the game.
          </p>
          <p>
            Character names, likenesses, and color palettes are referenced in a descriptive, non-commercial context. All trademarks and copyrights belong to their respective owners. Toon Tone does not claim ownership of any third-party intellectual property.
          </p>
          <p>
            If you are a rights holder and believe a character reference should not appear in the game, please contact us and we will remove or replace it promptly.
          </p>
          <h2 className="font-display text-xl font-semibold mt-8 mb-2">4. Disclaimer</h2>
          <p>
            Toon Tone is provided "as is" without warranties of any kind. We do not guarantee uninterrupted access or error-free operation.
          </p>
          <h2 className="font-display text-xl font-semibold mt-8 mb-2">5. Limitation of Liability</h2>
          <p>
            To the fullest extent permitted by law, Toon Tone and its creators shall not be liable for any damages arising from your use of the game.
          </p>
          <h2 className="font-display text-xl font-semibold mt-8 mb-2">6. Changes</h2>
          <p>
            We may update these terms at any time. Continued use of the game after changes constitutes acceptance of the updated terms.
          </p>
          <h2 className="font-display text-xl font-semibold mt-8 mb-2">7. Contact</h2>
          <p>
            For questions about these terms, contact us at{" "}
            <a href="mailto:xingh4928@gmail.com" className="text-accent-info hover:underline">
              xingh4928@gmail.com
            </a>.
          </p>
          <h2 className="font-display text-xl font-semibold mt-8 mb-2">8. Governing Law</h2>
          <p>
            These terms are governed by applicable laws. Any disputes shall be resolved through good-faith communication first.
          </p>
        </div>
      </article>
    </Container>
  );
}
