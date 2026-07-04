export type CharacterPartMemory = {
  clue: string;
  swatches: { h: number; s: number; b: number; label?: string }[];
};

export type CharacterPart = {
  id: string;
  label: string;
  description: string;
  tricky: string;
  h: number;
  s: number;
  b: number;
  memory?: CharacterPartMemory;
};

export type Character = {
  slug: string;
  name: string;
  series: string;
  category: 'Cartoon' | 'Anime' | 'Superhero' | 'Disney' | 'Video Game';
  emoji: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  description: string;
  difficultyReason: string;
  tips: string[];
  mistakes: string[];
  parts: CharacterPart[];
  faq: { q: string; a: string }[];
};