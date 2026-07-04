"use client";

import { useEffect, useState } from "react";
import { Character } from "@/types/character";
import { calculateScore, hsbToCss } from "@/lib/colors";
import { gaEvent } from "@/lib/gtag";
import { getStorage, setStorage, recordGameCompletion } from "@/lib/storage";
import { HSBSlider } from "./HSBSlider";
import { MemoryCard } from "./MemoryCard";
import { ScorePanel } from "./ScorePanel";
import { Button } from "./Button";
import characters from "@/data/characters.json";

type GameProps = {
  character: Character;
  mode: "daily" | "practice";
  showTitle?: boolean;
  onComplete?: () => void;
};

function getRandomCharacter(excludeSlug?: string) {
  const list = characters as Character[];
  const pool = excludeSlug ? list.filter((c) => c.slug !== excludeSlug) : list;
  return pool[Math.floor(Math.random() * pool.length)];
}

export function Game({ character, mode, showTitle = true, onComplete }: GameProps) {
  const [activePart, setActivePart] = useState(0);
  const [guesses, setGuesses] = useState<
    Record<string, { h: number; s: number; b: number }>
  >({});
  const [completed, setCompleted] = useState<Set<string>>(new Set());
  const [submitted, setSubmitted] = useState(false);
  const [scores, setScores] = useState<Record<string, number>>({});
  const [total, setTotal] = useState(0);
  const [record, setRecord] = useState(getStorage());

  useEffect(() => {
    setRecord(getStorage());
  }, []);

  const handleGuess = (
    partId: string,
    values: { h: number; s: number; b: number },
  ) => {
    setGuesses((prev) => ({ ...prev, [partId]: values }));
    setCompleted((prev) => {
      const next = new Set(prev);
      next.add(partId);
      return next;
    });
  };

  const allCompleted = character.parts.length === completed.size;

  const handleSubmit = () => {
    if (!allCompleted) {
      const currentPartId = activePartData.id;
      const newCompleted = new Set(completed);
      newCompleted.add(currentPartId);
      setCompleted(newCompleted);

      const nextUnfinished = character.parts.findIndex(
        (p) => !newCompleted.has(p.id),
      );
      if (nextUnfinished !== -1) {
        setActivePart(nextUnfinished);
      }
      return;
    }
    const partScores: Record<string, number> = {};
    let sum = 0;
    character.parts.forEach((part) => {
      const guess = guesses[part.id] || { h: 0, s: 0, b: 100 };
      const score = calculateScore(guess, { h: part.h, s: part.s, b: part.b });
      partScores[part.id] = score;
      sum += score;
    });
    const avg = Math.round(sum / character.parts.length);
    setScores(partScores);
    setTotal(avg);
    setSubmitted(true);
    gaEvent({
      action: mode === "daily" ? "daily_game_complete" : "practice_game_complete",
      category: "game",
      label: character.slug,
      value: avg,
    });
    if (mode === "daily") {
      const newRecord = recordGameCompletion(character.slug, avg);
      setRecord(newRecord);
    } else {
      const newRecord = getStorage();
      const currentBest = newRecord.bestScores[character.slug] || 0;
      if (avg > currentBest) {
        newRecord.bestScores[character.slug] = avg;
        setStorage(newRecord);
      }
      setRecord(getStorage());
    }
    onComplete?.();
  };

  const handleTryAgain = () => {
    setGuesses({});
    setCompleted(new Set());
    setSubmitted(false);
    setScores({});
    setTotal(0);
    setActivePart(0);
  };

 const playNext = () => {
    if (mode === "daily") {
      window.location.href = "/play/";
      return;
    }
    const next = getRandomCharacter(character.slug);
    window.location.href = "/play/" + next.slug + "/";
 };

  const activePartData = character.parts[activePart];
  const guess = guesses[activePartData.id] || { h: 0, s: 0, b: 100 };
  const liveTone = hsbToCss(guess.h, guess.s, guess.b);

  const title =
    mode === "daily"
      ? {
          eyebrow: "Daily Color Memory Round",
          headline: "Today's Color Challenge",
          subhead:
            "Think Wordle meets color theory. A new character every day — no signup, no ads.",
        }
      : {
          eyebrow: "Practice Mode",
          headline: character.name + " Color Palette Game",
          subhead: character.description,
        };

  if (submitted) {
    return (
      <div className="max-w-4xl mx-auto">
        <ScorePanel
          total={total}
          character={character}
          guesses={guesses}
          scores={scores}
          streak={record.streak}
          bestScore={record.bestScores[character.slug] || 0}
          mode={mode}
          onTryAgain={handleTryAgain}
          onNextCharacter={playNext}
          characterName={character.name}
        />
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {showTitle && (
        <div className="text-center md:text-left space-y-2">
          <p className="text-xs font-bold tracking-widest uppercase text-text-tertiary">
            {title.eyebrow}
          </p>
          <h1 className="font-display text-3xl md:text-4xl font-bold text-text-primary">
            {title.headline}
          </h1>
          <p className="text-text-secondary max-w-xl">{title.subhead}</p>
        </div>
      )}

      <div className="bg-bg-surface rounded-2xl border border-border-default shadow-sm p-5 md:p-8">
        <div className="flex items-end justify-between mb-6 border-b border-border-subtle pb-4">
          <div>
            <p className="text-xs font-bold tracking-widest uppercase text-text-tertiary mb-1">
              Target Part
            </p>
            <h2 className="font-display text-2xl md:text-3xl font-bold text-text-primary">
              {activePartData.label}
            </h2>
            <p className="text-text-secondary mt-1">
              {character.emoji} {character.name} &middot; {character.series}
            </p>
          </div>
          <div className="text-right">
            <p className="text-xs font-bold tracking-widest uppercase text-text-tertiary mb-1">
              Progress
            </p>
            <p className="font-mono text-lg text-text-primary">
              {activePart + 1}/{character.parts.length}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <div
              className="aspect-square rounded-2xl shadow-inner flex flex-col justify-between p-6 transition-colors duration-200"
              style={{ background: liveTone }}
            >
              <div>
                <p className="text-xs font-bold tracking-widest uppercase opacity-70">
                  Your Live Tone
                </p>
                <p className="font-mono text-lg mt-1">
                  H{guess.h} S{guess.s} B{guess.b}
                </p>
              </div>
            </div>

            <div className="flex gap-3 overflow-x-auto pb-2">
              {character.parts.map((part, index) => {
                const partGuess = guesses[part.id];
                const isActive = index === activePart;
                return (
                  <button
                    key={part.id}
                    onClick={() => setActivePart(index)}
                    className={
                      "flex-shrink-0 text-center transition-opacity " +
                      (isActive ? "opacity-100" : "opacity-70")
                    }
                  >
                    <div
                      className={
                        "w-12 h-12 rounded-xl border-2 flex items-center justify-center " +
                        (isActive
                          ? "border-accent-primary"
                          : "border-border-default")
                      }
                      style={{
                        background: partGuess
                          ? hsbToCss(partGuess.h, partGuess.s, partGuess.b)
                          : "transparent",
                      }}
                    >
                      {!partGuess && (
                        <span className="text-text-tertiary font-bold text-sm">
                          ?
                        </span>
                      )}
                    </div>
                    <p
                      className={
                        "text-[10px] mt-1 font-medium " +
                        (isActive
                          ? "text-accent-primary"
                          : "text-text-secondary")
                      }
                    >
                      {part.label}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div
                className="w-16 h-16 rounded-xl border border-border-default shadow-sm"
                style={{ background: liveTone }}
              />
              <div>
                <p className="text-xs font-bold tracking-widest uppercase text-text-tertiary">
                  Your Selection
                </p>
                <p className="font-mono text-lg text-text-primary">
                  H{guess.h} S{guess.s} B{guess.b}
                </p>
              </div>
            </div>

            <HSBSlider
              label={activePartData.label}
              h={guess.h}
              s={guess.s}
              b={guess.b}
              onChange={(values) => handleGuess(activePartData.id, values)}
            />

            <Button
              onClick={handleSubmit}
              variant="primary"
              size="lg"
              className="w-full"
            >
              Submit Guess
            </Button>

            <MemoryCard
              character={character}
              activePartId={activePartData.id}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
