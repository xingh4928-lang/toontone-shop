import { Metadata } from "next";
import { Container } from "@/components/Container";
import { DailyGame } from "./DailyGame";
import { Button } from "@/components/Button";
import { CharacterCard } from "@/components/CharacterCard";
import { Accordion } from "@/components/Accordion";
import characters from "@/data/characters.json";
import { Character } from "@/types/character";

export const metadata: Metadata = {
  title: "Toon Tone — Free Cartoon Color Guessing Game | Daily Challenge",
  description:
    "A free fan-made browser color guessing game where you rebuild character-inspired color palettes from memory. New character every day. No signup, no ads — just play and share your score.",
  alternates: { canonical: "https://toontone.shop/" },
  openGraph: {
    title: "Toon Tone — Free Cartoon Color Guessing Game",
    description:
      "A free fan-made browser color guessing game where you rebuild character-inspired color palettes from memory.",
    url: "https://toontone.shop/",
    type: "website",
    siteName: "Toon Tone",
  },
};

export default function HomePage() {
  const faq = [
    {
      q: "Do I need to create an account?",
      a: "No. There is no signup, no login, and no account of any kind. Everything is stored locally on your device.",
    },
    {
      q: "Is it really free? Will there be ads?",
      a: "Toon Tone is completely free with no ads in its current version. We may introduce optional ways to support the project in the future, but the core game will remain playable without payment.",
    },
    {
      q: "How does scoring work?",
      a: "We convert your HSB slider values and the correct colors into the CIE Lab color space, then calculate perceptual distance (DeltaE 2000). Smaller distance equals better match. Your final score is mapped to a 0-100 scale.",
    },
   {
     q: "Can I play on my phone?",
      a: "Yes. The game works on any modern browser, including mobile. Play on phones, tablets, and desktop browsers — no app required.",
   },
    {
      q: "What happens if I miss a day?",
      a: "Your streak resets to 1. Your best streak and all-time best scores are saved separately, so your records stay intact.",
    },
    {
      q: "Is the daily challenge the same for everyone?",
      a: "Yes. The character is determined by the UTC date, so every player worldwide gets the same challenge each day.",
    },
  ];

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Toon Tone",
    url: "https://toontone.shop/",
    description:
      "A free fan-made browser color guessing game where you rebuild character-inspired color palettes from memory.",
  };

  const videoGameSchema = {
    "@context": "https://schema.org",
    "@type": "VideoGame",
    name: "Toon Tone",
    description: "Rebuild character-inspired color palettes from memory.",
    genre: "Color guessing game",
    isAccessibleForFree: true,
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    applicationCategory: "Game",
    operatingSystem: "Web",
    url: "https://toontone.shop/",
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  const schema = JSON.stringify([websiteSchema, videoGameSchema, faqSchema]);

  return (
    <Container className="py-6 md:py-10">
     <section className="mb-8 md:mb-12">
        <h1 className="font-display text-3xl md:text-4xl font-bold text-text-primary mb-2">
          Toon Tone — Free Cartoon Color Guessing Game
        </h1>
        <p className="text-base text-text-secondary max-w-2xl">
          Rebuild cartoon color palettes from memory. A new character every day.
        </p>
     </section>

      <section id="game" className="mb-16 md:mb-24">
        <DailyGame showTitle={false} />
      </section>

      <section className="mb-16 md:mb-24">
        <h2 className="font-display text-3xl font-bold text-text-primary mb-8">
          How It Works — Three Steps, No Signup
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-bg-surface border border-border-default rounded-2xl p-6">
            <div className="text-4xl mb-4">🎯</div>
            <h3 className="font-display font-bold text-xl text-text-primary mb-2">
              Get Today's Character
            </h3>
            <p className="text-text-secondary">
              Each day, one of 15 cartoon characters is selected for everyone
              worldwide. Same character, same challenge.
            </p>
          </div>
          <div className="bg-bg-surface border border-border-default rounded-2xl p-6">
            <div className="text-4xl mb-4">🎨</div>
            <h3 className="font-display font-bold text-xl text-text-primary mb-2">
              Match the Colors
            </h3>
            <p className="text-text-secondary">
              For each body part (hair, skin, outfit — 3 to 5 parts per
              character), dial in the right color using three sliders. Your
              screen shows your guess side by side with the correct color.
            </p>
          </div>
          <div className="bg-bg-surface border border-border-default rounded-2xl p-6">
            <div className="text-4xl mb-4">📤</div>
            <h3 className="font-display font-bold text-xl text-text-primary mb-2">
              Share Your Score
            </h3>
            <p className="text-text-secondary">
              Export a clean share card with your accuracy score and current
              streak. Drop it in the group chat and compare.
            </p>
          </div>
        </div>
      </section>

      <section className="mb-16 md:mb-24">
        <h2 className="font-display text-3xl font-bold text-text-primary mb-8">
          15 Characters Across 5 Categories
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {(characters as Character[]).map((c) => (
            <CharacterCard key={c.slug} character={c} />
          ))}
        </div>
      </section>

      <section className="mb-16 md:mb-24">
        <h2 className="font-display text-3xl font-bold text-text-primary mb-8">
          Why You'll Keep Coming Back
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-bg-surface border border-border-default rounded-2xl p-6">
            <div className="text-3xl mb-3">🌙</div>
            <h3 className="font-display font-bold text-lg text-text-primary mb-2">
              A new character every day
            </h3>
            <p className="text-text-secondary">
              The daily challenge refreshes at midnight UTC. Miss a day, lose
              your streak.
            </p>
          </div>
          <div className="bg-bg-surface border border-border-default rounded-2xl p-6">
            <div className="text-3xl mb-3">📊</div>
            <h3 className="font-display font-bold text-lg text-text-primary mb-2">
              Real accuracy scoring
            </h3>
            <p className="text-text-secondary">
              Your guesses are measured by DeltaE 2000, the same color-distance
              math used in display calibration, mapped to a 0-100 score.
            </p>
          </div>
          <div className="bg-bg-surface border border-border-default rounded-2xl p-6">
            <div className="text-3xl mb-3">🔒</div>
            <h3 className="font-display font-bold text-lg text-text-primary mb-2">
              No account, no ads, no catch
            </h3>
            <p className="text-text-secondary">
              Everything runs in your browser. Scores and streaks live in your
              device's local storage. No data ever leaves it.
            </p>
          </div>
          <div className="bg-bg-surface border border-border-default rounded-2xl p-6">
            <div className="text-3xl mb-3">📱</div>
            <h3 className="font-display font-bold text-lg text-text-primary mb-2">
              Mobile friendly
            </h3>
            <p className="text-text-secondary">
              Play on any modern phone or tablet browser. No install needed.
            </p>
          </div>
        </div>
      </section>

      <section className="mb-16 md:mb-24">
        <h2 className="font-display text-3xl font-bold text-text-primary mb-8">
          Frequently Asked Questions
        </h2>
        <Accordion items={faq.map((item) => ({ question: item.q, answer: item.a }))} />
      </section>

      <section className="text-center bg-bg-surface rounded-2xl border border-border-default p-8 md:p-12">
        <h2 className="font-display text-2xl md:text-3xl font-bold text-text-primary mb-4">
          Ready to test your color memory?
        </h2>
        <Button href="/play/" size="lg">
          Play Today's Challenge — Free
        </Button>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: schema }}
      />
    </Container>
  );
}
