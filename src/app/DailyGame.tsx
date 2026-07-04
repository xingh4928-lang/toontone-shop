"use client";

import { useEffect, useState } from "react";
import { Game } from "@/components/Game";
import { Character } from "@/types/character";
import { getNextDailyCharacter } from "@/lib/daily";

export function DailyGame({ showTitle = true }: { showTitle?: boolean }) {
  const [character, setCharacter] = useState<Character | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const next = getNextDailyCharacter();
    setCharacter(next);
  }, []);

  if (!mounted) {
    return (
      <div className="max-w-4xl mx-auto py-12">
        <div className="bg-bg-surface rounded-2xl border border-border-default p-8 animate-pulse">
          <div className="h-8 bg-border-default rounded w-1/3 mb-4" />
          <div className="h-64 bg-border-default rounded" />
        </div>
      </div>
    );
  }

  if (!character) {
    return (
      <div className="max-w-4xl mx-auto text-center py-16">
        <p className="font-display text-2xl font-bold text-text-primary mb-2">
          All done for today! 🎉
        </p>
        <p className="text-text-secondary">
          Come back tomorrow for a new set of characters.
        </p>
      </div>
    );
  }

  return <Game character={character} mode="daily" showTitle={showTitle} />;
}

