"use client";

import { Character } from "@/types/character";
import { hsbToCss } from "@/lib/colors";

type MemoryCardProps = {
  character: Character;
  activePartId: string;
};

export function MemoryCard({ character, activePartId }: MemoryCardProps) {
  const activePart = character.parts.find((p) => p.id === activePartId);

  return (
    <div className="bg-bg-page border border-border-default rounded-2xl p-4">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <span className="text-2xl">{character.emoji}</span>
          <div>
            <p className="font-display font-bold text-text-primary text-sm leading-tight">
              {character.name}
            </p>
            <p className="text-[10px] text-text-secondary">
              {character.series}
            </p>
          </div>
        </div>
        <span className="text-[10px] font-bold tracking-widest uppercase text-text-tertiary">
          Memory Card
        </span>
      </div>

      <div className="flex gap-1.5">
        {character.parts.map((part) => (
          <div key={part.id} className="flex-1">
            <div
              className={
                "h-10 rounded-lg border border-border-default shadow-sm " +
                (part.id === activePartId
                  ? "ring-2 ring-offset-1 ring-accent-primary"
                  : "")
              }
              style={{ background: hsbToCss(part.h, part.s, part.b) }}
              title={part.label}
            />
            <p
              className={
                "text-[9px] text-center mt-1 leading-tight " +
                (part.id === activePartId
                  ? "text-accent-primary font-bold"
                  : "text-text-tertiary")
              }
            >
              {part.label}
            </p>
          </div>
        ))}
      </div>

      {activePart && (
        <div className="mt-3 bg-bg-surface rounded-xl p-3">
          <p className="text-[11px] font-display font-semibold text-text-primary mb-1">
            {activePart.label}
          </p>
          <p className="text-[11px] text-text-secondary leading-relaxed">
            {activePart.description}
          </p>
        </div>
      )}
    </div>
  );
}
