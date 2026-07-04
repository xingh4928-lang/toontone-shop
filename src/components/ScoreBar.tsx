type ScoreBarProps = {
  label: string;
  score: number;
};

export function ScoreBar({ label, score }: ScoreBarProps) {
  const width = '' + Math.max(0, Math.min(100, score)) + '%';
  return (
    <div className="space-y-1">
      <div className="flex items-center justify-between text-sm">
        <span className="font-medium text-text-primary">{label}</span>
        <span className="font-mono font-bold text-text-primary">{score}</span>
      </div>
      <div className="h-2.5 w-full bg-bg-surface rounded-full overflow-hidden border border-border-subtle">
        <div
          className="h-full bg-gradient-to-r from-accent-error via-accent-secondary to-accent-success transition-all duration-500"
          style={{ width }}
        />
      </div>
    </div>
  );
}
