'use client';

import { useState } from 'react';
import { Container } from '@/components/Container';
import { CharacterCard } from '@/components/CharacterCard';
import { FilterChips } from '@/components/FilterChips';
import characters from '@/data/characters.json';
import { Character } from '@/types/character';

export function PracticeContent() {
  const [category, setCategory] = useState('All');
  const [difficulty, setDifficulty] = useState('All');

  const filtered = (characters as Character[]).filter((c) => {
    const cat = category === 'All' || c.category === category;
    const diff = difficulty === 'All' || c.difficulty === difficulty;
    return cat && diff;
  });

  return (
    <Container className="py-8 md:py-12">
      <h1 className="font-display text-3xl md:text-4xl font-bold text-text-primary mb-2">
        Practice Character Colors
      </h1>
      <p className="text-text-secondary mb-6">
        Pick a character and train your color memory. Unlimited tries, no streak pressure.
      </p>
      <FilterChips
        category={category}
        difficulty={difficulty}
        onCategoryChange={setCategory}
        onDifficultyChange={setDifficulty}
      />
      {filtered.length === 0 ? (
        <p className="text-center text-text-secondary py-12">No characters match these filters.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
          {filtered.map((c) => (
            <CharacterCard key={c.slug} character={c} />
          ))}
        </div>
      )}
    </Container>
  );
}

