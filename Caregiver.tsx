export default function Caregiver() {
  return (
    <section className="container py-8 md:py-12">
      <h1 className="text-3xl font-bold tracking-tight">Caregiver Dashboard</h1>
      <p className="mt-2 text-muted-foreground">Monitor seniors, view alerts, and send messages. Ask to generate live monitoring and charts.</p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="card-glow rounded-xl p-4"><div className="text-sm text-muted-foreground">Weekly Sleep Score</div><div className="mt-2 text-2xl font-bold">88/100</div></div>
        <div className="card-glow rounded-xl p-4"><div className="text-sm text-muted-foreground">Deep Sleep Avg</div><div className="mt-2 text-2xl font-bold">2h 40m</div></div>
        <div className="card-glow rounded-xl p-4"><div className="text-sm text-muted-foreground">Restless Nights</div><div className="mt-2 text-2xl font-bold">2</div></div>
      </div>
    </section>
  );
}
