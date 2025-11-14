export default function Settings() {
  return (
    <section className="container py-8 md:py-12">
      <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
      <p className="mt-2 text-muted-foreground">Theme, notifications, accessibility, and account connections.</p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border p-4"><div className="text-sm text-muted-foreground">Theme</div><div className="mt-2 font-medium">Pastel Glow</div></div>
        <div className="rounded-xl border p-4"><div className="text-sm text-muted-foreground">Notifications</div><div className="mt-2 font-medium">Guidance tips & caregiver alerts</div></div>
      </div>
    </section>
  );
}
