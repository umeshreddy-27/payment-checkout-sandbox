"use client";

import type { SavedCard } from "@/types/checkout";
import { Pill } from "@/components/Pill";

export function SavedCards({
  cards,
  selectedId,
  onSelect,
  onRemove,
}: {
  cards: SavedCard[];
  selectedId: string | null;
  onSelect: (id: string) => void;
  onRemove: (id: string) => void;
}) {
  if (cards.length === 0) {
    return <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs text-slate-600">No saved cards yet.</div>;
  }

  return (
    <div className="space-y-2">
      {cards.map((c) => (
        <div
          key={c.id}
          className={
            "flex items-center justify-between gap-3 rounded-xl border p-3 " +
            (selectedId === c.id ? "border-slate-900 bg-white" : "border-slate-200 bg-slate-50")
          }
        >
          <button onClick={() => onSelect(c.id)} className="min-w-0 flex-1 text-left">
            <div className="flex items-center gap-2">
              <Pill label={c.brand} tone="NEUTRAL" />
              <div className="truncate text-sm font-semibold">{c.masked}</div>
              <div className="text-xs text-slate-500">Exp {c.exp}</div>
            </div>
            <div className="mt-1 text-xs text-slate-500">Holder: {c.holder}</div>
          </button>

          <button onClick={() => onRemove(c.id)} className="rounded-lg px-2 py-1 text-xs text-slate-500 hover:bg-white">
            Remove
          </button>
        </div>
      ))}
    </div>
  );
}
