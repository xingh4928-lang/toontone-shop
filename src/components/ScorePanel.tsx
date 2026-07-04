"use client";

import { Button } from "./Button";
import { Character } from "@/types/character";
import { hsbToCss } from "@/lib/colors";
import { shareResult } from "@/lib/share";
import { gaEvent } from "@/lib/gtag";
import { getScoreTier } from "@/lib/utils";

type ScorePanelProps = {
  total: number;
  character: Character;
  guesses: Record<string, { h: number; s: number; b: number }>;
  scores: Record<string, number>;
  streak: number;
  bestScore: number;
  mode: "daily" | "practice";
  onTryAgain: () => void;
  onNextCharacter: () => void;
  characterName: string;
};

export function ScorePanel({
  total,
  character,
  guesses,
  scores,
  streak,
  bestScore,
  mode,
  onTryAgain,
  onNextCharacter,
  characterName,
}: ScorePanelProps) {
  const handleShare = async () => {
    gaEvent({
      action: "share_result",
      category: "engagement",
      label: character.slug,
      value: total,
    });
    await shareResult(total, streak, characterName);
  };

  const tier = getScoreTier(total);
  const tierLabel = {
    gold: "Gold Medal",
    silver: "Silver Medal",
    bronze: "Bronze Medal",
    none: "",
  }[tier];
  const tierIcon = { gold: "🥇", silver: "🥈", bronze: "🥉", none: "" }[tier];

  return (
    <div className="animate-slide-up space-y-6">
      <div className="text-center bg-bg-surface border border-border-default rounded-2xl p-8 shadow-md">
        {tier !== "none" && (
          <div className="mb-2">
            <div className="text-5xl md:text-6xl">{tierIcon}</div>
            <p className="text-sm font-display font-semibold text-accent-secondary mt-1">
              {tierLabel}
            </p>
          </div>
        )}
        <p className="text-text-secondary font-medium mb-1">Your Score</p>
        <div className="font-display font-bold text-6xl md:text-7xl text-accent-primary">
          {total}
        </div>
        <p className="font-mono text-text-secondary">/ 100</p>
        <div className="grid grid-cols-2 gap-4 mt-6 max-w-xs mx-auto text-sm">
          <div className="bg-bg-page rounded-xl p-3">
            <p className="text-text-secondary">Best</p>
            <p className="font-mono font-bold text-text-primary">{bestScore}</p>
          </div>
          <div className="bg-bg-page rounded-xl p-3">
            <p className="text-text-secondary">Streak</p>
            <p className="font-mono font-bold text-accent-secondary">
              🔥 {streak}
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {character.parts.map((part) => {
          const guess = guesses[part.id] || { h: 0, s: 0, b: 100 };
          const score = scores[part.id] || 0;
          return (
            <div
              key={part.id}
              className="bg-bg-surface border border-border-default rounded-2xl p-4 shadow-sm"
            >
              <p className="font-display font-semibold text-text-primary mb-3">
                {part.label}
              </p>
              <div className="grid grid-cols-2 gap-3">
                <div className="text-center">
                  <p className="text-xs text-text-secondary mb-1">Guess</p>
                  <div
                    className="h-16 rounded-xl border border-border-default"
                    style={{ background: hsbToCss(guess.h, guess.s, guess.b) }}
                  />
                </div>
                <div className="text-center">
                  <p className="text-xs text-text-secondary mb-1">Actual</p>
                  <div
                    className="h-16 rounded-xl border border-border-default"
                    style={{ background: hsbToCss(part.h, part.s, part.b) }}
                  />
                </div>
              </div>
              <p className="text-center font-mono font-bold text-accent-primary mt-3">
                {score} pts
              </p>
            </div>
          );
        })}
      </div>

      <div className="flex flex-col sm:flex-row gap-3 max-w-2xl mx-auto">
        <Button onClick={handleShare} variant="secondary" className="flex-1">
          Share Result
        </Button>
        <Button
          onClick={() => {
            gaEvent({
              action: "next_character",
              category: "navigation",
              label: mode,
            });
            onNextCharacter();
          }}
          variant="primary"
          className="flex-1"
        >
          Next Character
        </Button>
      </div>
     <div className="flex flex-col sm:flex-row gap-3 max-w-2xl mx-auto">
        <Button
          onClick={() => {
            gaEvent({
              action: "back_home",
              category: "navigation",
              label: mode,
            });
            window.location.href = "/";
          }}
          variant="secondary"
          className="flex-1"
        >
          Back Home
        </Button>
       {mode === "practice" && (
          <Button onClick={onTryAgain} variant="ghost" className="flex-1">
            Try Again
          </Button>
        )}
      </div>
    </div>
  );
}