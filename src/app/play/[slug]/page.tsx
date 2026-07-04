import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import { Container } from '@/components/Container';
import { Game } from '@/components/Game';
import characters from '@/data/characters.json';
import { Character } from '@/types/character';

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (characters as Character[]).map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const character = (characters as Character[]).find((c) => c.slug === slug);
  if (!character) return { title: 'Character Not Found | Toon Tone' };
  return {
    title: character.name + '',
    description: 'Play the ' + character.name + ' color challenge',
  };
}

export default async function PlayCharacterPage({ params }: Props) {
  const { slug } = await params;
  const character = (characters as Character[]).find((c) => c.slug === slug);
  if (!character) notFound();
  return (
    <Container className="py-6 md:py-10">
      <Game character={character} mode="practice" />
    </Container>
  );
}
