import { useState } from "react";

export default function QuickActions() {
  const [mood, setMood] = useState<string | null>(null);
  const [med, setMed] = useState(false);
  return (
    <div className="grid grid-cols-2 gap-3">
      <button
        className="rounded-xl border p-4 text-center transition hover:shadow-md"
        onClick={() => setMood(mood ? null : "😊")}
      >
        <div className="text-2xl" aria-hidden>😊</div>
        <div className="mt-1 text-sm font-medium">Log Mood</div>
        <div className="text-xs text-muted-foreground">{mood ? "Logged" : "Tap to log"}</div>
      </button>
      <button
        className="rounded-xl border p-4 text-center transition hover:shadow-md"
        onClick={() => setMed((v) => !v)}
      >
        <div className="text-2xl" aria-hidden>💊</div>
        <div className="mt-1 text-sm font-medium">Medication Taken</div>
        <div className="text-xs text-muted-foreground">{med ? "Marked" : "Tap to mark"}</div>
      </button>
    </div>
  );
}
