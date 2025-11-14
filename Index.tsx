import SleepScoreCard from "@/components/dg/SleepScoreCard";
import TipCard from "@/components/dg/TipCard";
import QuickActions from "@/components/dg/QuickActions";
import NightModeButton from "@/components/dg/NightModeButton";

export default function Index() {
  return (
    <section className="container pb-28 pt-8 md:pb-12">
      <h1 className="text-3xl font-bold tracking-tight">DreamGuardian AI</h1>
      <p className="mt-1 text-muted-foreground">Sleep and wellness companion for seniors</p>

      <div className="mt-6 grid gap-4">
        <SleepScoreCard score={92} deep="3h 10m" rem="2h 20m" light="2h 30m" />

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <TipCard icon="💧" title="Hydrate" desc="Drink 250ml water before bed" />
          <TipCard icon="🧘" title="Stretch" desc="Do a gentle 5‑minute stretch" />
          <TipCard icon="🌙" title="Meditation" desc="Try 5‑minute breathing before sleep" />
        </div>

        <QuickActions />
      </div>

      <NightModeButton />
    </section>
  );
}
