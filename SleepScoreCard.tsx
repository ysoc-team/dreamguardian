type Props = {
  score: number;
  deep: string;
  rem: string;
  light: string;
};

export default function SleepScoreCard({ score, deep, rem, light }: Props) {
  return (
    <div className="relative overflow-hidden rounded-2xl card-glow p-6 text-center">
      <div aria-hidden className="absolute -inset-16 -z-10 rounded-full bg-gradient-to-br from-primary/30 to-accent/30 blur-3xl" />
      <div className="text-6xl font-extrabold glow-text leading-none">{score}</div>
      <div className="mt-1 text-sm text-muted-foreground">Sleep Score</div>
      <div className="mt-4 grid grid-cols-3 gap-3 text-xs">
        <div className="rounded-lg border p-2">
          <div className="font-semibold">Deep</div>
          <div className="text-muted-foreground">{deep}</div>
        </div>
        <div className="rounded-lg border p-2">
          <div className="font-semibold">REM</div>
          <div className="text-muted-foreground">{rem}</div>
        </div>
        <div className="rounded-lg border p-2">
          <div className="font-semibold">Light</div>
          <div className="text-muted-foreground">{light}</div>
        </div>
      </div>
    </div>
  );
}
