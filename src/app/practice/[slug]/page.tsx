import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import { Container } from '@/components/Container';
import { Game } from '@/components/Game';
import { Accordion } from '@/components/Accordion';
import characters from '@/data/characters.json';
import { Character } from '@/types/character';
import { hsbToCss } from '@/lib/colors';

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (characters as Character[]).map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const character = (characters as Character[]).find((c) => c.slug === slug);
  if (!character) return { title: 'Character Not Found | Toon Tone' };
  return {
    title: character.name + ' - Practice Mode',
    description: character.description,
  };
}

export default async function CharacterPage({ params }: Props) {
  const { slug } = await params;
  const character = (characters as Character[]).find((c) => c.slug === slug);
  if (!character) notFound();

  const videoGameSchema = {
    '@context': 'https://schema.org',
    '@type': 'VideoGame',
    name: 'Toon Tone - ' + character.name,
    description: character.description,
    genre: 'Color Matching Game',
    applicationCategory: 'Game',
    operatingSystem: 'Web',
    url: 'https://toontone.shop/practice/' + character.slug + '/',
  };

  const howToSchema = {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: 'How to play the ' + character.name + ' color challenge',
    step: character.tips.map((tip, i) => ({
      '@type': 'HowToStep',
      position: i + 1,
      text: tip,
    })),
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: character.faq.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  };

  return (
    <Container className="py-8 md:py-12">
      <nav className="text-sm text-text-secondary mb-4">
        <a href="/" className="hover:text-text-primary">Home</a>
        <span className="mx-2">/</span>
        <a href="/practice/" className="hover:text-text-primary">Practice</a>
        <span className="mx-2">/</span>
        <span className="text-text-primary">{character.name}</span>
      </nav>

      <div className="mb-8">
        <h1 className="font-display text-3xl md:text-4xl font-bold text-text-primary mb-3">
          <span className="mr-3">{character.emoji}</span>
          {character.name}
        </h1>
        <div className="flex flex-wrap gap-2">
          <span className="inline-flex items-center px-3 py-1 rounded-full bg-accent-primary/10 text-accent-primary font-medium text-sm">
            {character.category}
          </span>
          <span className="inline-flex items-center px-3 py-1 rounded-full bg-bg-page border border-border-default text-text-secondary font-medium text-sm">
            {character.series}
          </span>
          <span className={'inline-flex items-center px-3 py-1 rounded-full font-medium text-sm ' + (character.difficulty === 'Easy' ? 'bg-accent-success/10 text-accent-success' : character.difficulty === 'Medium' ? 'bg-accent-secondary/10 text-accent-secondary' : 'bg-accent-error/10 text-accent-error')}>
            {character.difficulty}
          </span>
        </div>
      </div>

      <p className="text-text-secondary leading-relaxed mb-8">{character.description}</p>

      <section className="mb-10">
        <h2 className="font-display text-2xl font-bold text-text-primary mb-4">Color Breakdown</h2>
        <div className="bg-bg-surface border border-border-default rounded-2xl overflow-hidden">
          <table className="w-full text-left">
            <thead className="bg-bg-page border-b border-border-default">
              <tr>
                <th className="px-4 py-3 font-display font-semibold text-text-primary">Part</th>
                <th className="px-4 py-3 font-display font-semibold text-text-primary">Target</th>
                <th className="px-4 py-3 font-display font-semibold text-text-primary">Note</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-subtle">
              {character.parts.map((part) => (
                <tr key={part.id}>
                  <td className="px-4 py-3 font-medium text-text-primary">{part.label}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <span className="inline-block w-8 h-8 rounded-lg border border-border-default shadow-sm" style={{ backgroundColor: hsbToCss(part.h, part.s, part.b) }} />
                      <span className="font-mono text-sm text-text-secondary">{part.h}, {part.s}%, {part.b}%</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-text-secondary text-sm">{part.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="font-display text-2xl font-bold text-text-primary mb-4">Tips</h2>
        <ul className="space-y-3">
          {character.tips.map((tip, i) => (
            <li key={i} className="flex gap-3 text-text-secondary">
              <span className="flex-shrink-0 w-6 h-6 rounded-full bg-accent-success/10 text-accent-success flex items-center justify-center font-display font-bold text-sm">✓</span>
              <span>{tip}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="mb-10">
        <h2 className="font-display text-2xl font-bold text-text-primary mb-4">Common Mistakes</h2>
        <ul className="space-y-3">
          {character.mistakes.map((mistake, i) => (
            <li key={i} className="flex gap-3 text-text-secondary">
              <span className="flex-shrink-0 w-6 h-6 rounded-full bg-accent-error/10 text-accent-error flex items-center justify-center font-display font-bold text-sm">✗</span>
              <span>{mistake}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="mb-12">
        <h2 className="font-display text-2xl font-bold text-text-primary mb-4">FAQ</h2>
        <Accordion items={character.faq.map((item) => ({ question: item.q, answer: item.a }))} />
      </section>

      <section className="mb-12">
        <h2 className="font-display text-2xl font-bold text-text-primary mb-4">Play Now</h2>
        <Game character={character} mode="practice" />
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([videoGameSchema, howToSchema, faqSchema]) }} />
    </Container>
  );
}
