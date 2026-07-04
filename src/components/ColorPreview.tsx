'use client';

import { Character, CharacterPart } from '@/types/character';
import { hsbToCss } from '@/lib/colors';
import { MemoryCard } from './MemoryCard';

type ColorPreviewProps = {
  character: Character;
  part: CharacterPart;
  guess: { h: number; s: number; b: number };
  submitted: boolean;
};

export function ColorPreview({ character, part, guess, submitted }: ColorPreviewProps) {
  const targetColor = hsbToCss(part.h, part.s, part.b);

  return (
    <div className="grid grid-cols-2 gap-4">
      <div className="space-y-2">
        <p className="text-sm font-medium text-text-secondary text-center">Your Guess</p>
        <div
          className="aspect-square rounded-2xl shadow-md border border-border-default"
          style={{ background: hsbToCss(guess.h, guess.s, guess.b) }}
        />
      </div>
      <div className="space-y-2 relative">
        <p className="text-sm font-medium text-text-secondary text-center">Target</p>
        {submitted ? (
          <div
            className="aspect-square rounded-2xl shadow-md border border-border-default"
            style={{ background: targetColor }}
          />
        ) : (
          <div className="aspect-square rounded-2xl shadow-md border border-border-default bg-bg-page flex items-center justify-center">
            <span className="text-5xl md:text-6xl text-text-tertiary font-display font-bold">?</span>
          </div>
        )}
        <MemoryCard character={character} activePartId={part.id} />
      </div>
    </div>
  );
}