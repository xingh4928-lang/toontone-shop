import { Metadata } from 'next';
import { PracticeContent } from './PracticeContent';
import characters from '@/data/characters.json';
import { Character } from '@/types/character';

export const metadata: Metadata = {
  title: 'Practice Character Colors — Free Color Matching Game',
  description: 'Practice color matching with 15 cartoon characters across 5 categories. Choose any character, adjust HSB sliders, and improve your score — unlimited tries.',
  alternates: { canonical: 'https://toontone.shop/practice/' },
  openGraph: {
    title: 'Practice Character Colors — Free Color Matching Game',
    description: 'Practice color matching with 15 cartoon characters across 5 categories.',
    url: 'https://toontone.shop/practice/',
    type: 'website',
    siteName: 'Toon Tone',
  },
};

export default function PracticePage() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: (characters as Character[]).map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      url: 'https://toontone.shop/practice/' + c.slug + '/',
      name: c.name,
    })),
  };

  return (
    <>
      <PracticeContent />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    </>
  );
}

