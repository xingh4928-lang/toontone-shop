import type { Metadata } from "next";
import { Container } from "@/components/Container";

export const metadata: Metadata = {
  title: "About Toon Tone — Free Cartoon Color Guessing Game",
  description:
    "Toon Tone is a free browser game where you rebuild cartoon character color palettes from memory. Learn about the project and how it works.",
};

export default function AboutPage() {
  return (
    <Container className="py-12 md:py-16">
      <article className="max-w-2xl mx-auto">
        <h1 className="font-display text-4xl md:text-5xl font-semibold text-text-primary mb-8">
          About Toon Tone
        </h1>
        <div className="prose prose-lg max-w-none text-text-primary leading-relaxed space-y-6">
          <p>
            Toon Tone is a free browser game for anyone who loves color, cartoons, and a good daily challenge.
          </p>
          <p>
            The idea is simple: every day, you get one cartoon character. You try to rebuild its exact color palette from memory — part by part — using three sliders for hue, saturation, and brightness. Your score is calculated by a perceptual color-distance formula used in professional display calibration.
          </p>
          <p>
            We built Toon Tone because we love games like Wordle that give you one satisfying puzzle a day, and we love color theory. This project is the intersection of the two.
          </p>
          <p>
            There's no signup, no ads, and no data collection. All your scores, streaks, and settings live in your browser and never leave your device. 
          </p>
          <p>
            Toon Tone is a fan-made project. All characters, names, and related indicia referenced in the game are trademarks and copyrights of their respective owners. We are not affiliated with, endorsed by, or sponsored by any rights holder.
          </p>
          <p>
            Questions or feedback? Reach us at{" "}
            <a href="mailto:xingh4928@gmail.com" className="text-accent-info hover:underline">
              xingh4928@gmail.com
            </a>.
          </p>
        </div>
      </article>
    </Container>
  );
}