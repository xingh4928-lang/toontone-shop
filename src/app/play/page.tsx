import { Metadata } from "next";
import { Container } from "@/components/Container";
import { DailyGame } from "@/app/DailyGame";

export const metadata: Metadata = {
  title: "Today's Color Challenge",
  description:
    "Guess the colors of today's character-inspired palette. Use HSB sliders to match each body part. Score, save, and share your result.",
  openGraph: {
    title: "Today's Color Challenge",
    description:
      "Guess the colors of today's character-inspired palette. Use HSB sliders to match each body part.",
    type: "website",
  },
};

export default function PlayPage() {
  return (
    <Container className="py-8 md:py-12">
      <DailyGame />
    </Container>
  );
}
