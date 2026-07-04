'use client';

type PartTabsProps = {
  parts: string[];
  active: number;
  completed: Set<number>;
  onSelect: (index: number) => void;
};

export function PartTabs({ parts, active, completed, onSelect }: PartTabsProps) {
  return (
    <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide">
      {parts.map((part, i) => {
        const isActive = i === active;
        const isCompleted = completed.has(i);
        return (
          <button
            key={part}
            onClick={() => onSelect(i)}
            className={[
              'flex items-center gap-1.5 px-4 py-2 rounded-full whitespace-nowrap font-display font-semibold text-sm transition-colors',
              isActive
                ? 'bg-accent-primary text-white'
                : 'bg-bg-surface text-text-secondary hover:bg-bg-surface-hover border border-border-default',
            ].join(' ')}
          >
            {isCompleted && !isActive && <span className="text-accent-success">✓</span>}
            {part}
          </button>
        );
      })}
    </div>
  );
}
