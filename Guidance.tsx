import { Button } from "@/components/ui/button";

const tips = [
  { title: "Hydrate", desc: "Drink 250ml water before bed", icon: "💧" },
  { title: "Stretch", desc: "5-minute gentle stretch", icon: "🧘" },
  { title: "Meditation", desc: "5-min guided breathing", icon: "🌙" },
  { title: "Bedtime Reminder", desc: "Lights off by 10:30pm", icon: "🛌" },
];

export default function Guidance() {
  return (
    <section className="container py-8 md:py-12">
      <h1 className="text-3xl font-bold tracking-tight">Guidance</h1>
      <p className="mt-2 text-muted-foreground">Personalized routines for better sleep and healthy aging.</p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {tips.map((t) => (
          <div key={t.title} className="group card-glow rounded-xl p-5">
            <div className="mb-3 text-2xl">{t.icon}</div>
            <h3 className="font-semibold">{t.title}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{t.desc}</p>
            <div className="mt-4">
              <Button size="sm" className="btn-glow">Mark Completed</Button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
