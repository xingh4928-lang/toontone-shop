'use client';

const CATEGORIES = ['All', 'Cartoon', 'Anime', 'Superhero', 'Disney', 'Video Game'];
const DIFFICULTIES = ['All', 'Easy', 'Medium', 'Hard'];

type FilterChipsProps = {
  category: string;
  difficulty: string;
  onCategoryChange: (c: string) => void;
  onDifficultyChange: (d: string) => void;
};

export function FilterChips({ category, difficulty, onCategoryChange, onDifficultyChange }: FilterChipsProps) {
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">
        {CATEGORIES.map((c) => (
          <button
            key={c}
            onClick={() => onCategoryChange(c)}
            className={[
              'px-4 py-2 rounded-full text-sm font-display font-semibold transition-colors',
              category === c ? 'bg-accent-primary text-white' : 'bg-bg-surface text-text-secondary hover:bg-bg-surface-hover border border-border-default',
            ].join(' ')}
          >
            {c}
          </button>
        ))}
      </div>
      <div className="flex flex-wrap gap-2">
        {DIFFICULTIES.map((d) => (
          <button
            key={d}
            onClick={() => onDifficultyChange(d)}
            className={[
              'px-4 py-2 rounded-full text-sm font-display font-semibold transition-colors',
              difficulty === d ? 'bg-accent-secondary text-white' : 'bg-bg-surface text-text-secondary hover:bg-bg-surface-hover border border-border-default',
            ].join(' ')}
          >
            {d}
          </button>
        ))}
      </div>
    </div>
  );
}
