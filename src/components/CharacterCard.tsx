import Link from 'next/link';
import { Character } from '@/types/character';

type CharacterCardProps = {
  character: Character;
};

export function CharacterCard({ character }: CharacterCardProps) {
  const difficultyColor = {
    Easy: 'bg-accent-success/10 text-accent-success',
    Medium: 'bg-accent-secondary/10 text-accent-secondary',
    Hard: 'bg-accent-error/10 text-accent-error',
  }[character.difficulty];

  return (
    <Link
      href={'/practice/' + character.slug + '/'}
      className="group block bg-bg-surface border border-border-default rounded-2xl p-5 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-200"
    >
      <div className="flex items-start justify-between mb-3">
        <span className="text-4xl">{character.emoji}</span>
        <span className={'text-xs font-display font-semibold px-2 py-1 rounded-full ' + difficultyColor}>
          {character.difficulty}
        </span>
      </div>
      <h3 className="font-display font-bold text-xl text-text-primary group-hover:text-accent-primary transition-colors">
        {character.name}
      </h3>
      <p className="text-sm text-text-secondary mb-2">{character.series}</p>
      <span className="inline-block text-xs font-medium text-text-secondary bg-bg-page border border-border-subtle px-2 py-1 rounded-md">
        {character.category}
      </span>
    </Link>
  );
}
