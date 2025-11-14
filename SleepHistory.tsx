import { useState } from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid,
} from "recharts";

const weekly = [
  { day: "Mon", score: 86, light: 140, deep: 180, rem: 120 },
  { day: "Tue", score: 88, light: 150, deep: 170, rem: 130 },
  { day: "Wed", score: 90, light: 130, deep: 190, rem: 140 },
  { day: "Thu", score: 84, light: 160, deep: 160, rem: 120 },
  { day: "Fri", score: 92, light: 120, deep: 210, rem: 130 },
  { day: "Sat", score: 89, light: 150, deep: 180, rem: 140 },
  { day: "Sun", score: 91, light: 135, deep: 190, rem: 145 },
];

export default function SleepHistory() {
  const [range, setRange] = useState<"week" | "month">("week");
  const data = weekly; // extend with monthly if needed

  return (
    <section className="container py-8 md:py-12">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight">Sleep History</h1>
        <div className="rounded-lg border p-1 text-sm">
          <button className={`rounded-md px-3 py-1 ${range === "week" ? "bg-secondary" : ""}`} onClick={() => setRange("week")}>Weekly</button>
          <button className={`rounded-md px-3 py-1 ${range === "month" ? "bg-secondary" : ""}`} onClick={() => setRange("month")}>Monthly</button>
        </div>
      </div>
      <p className="mt-2 text-muted-foreground">Interactive waveform and score trends</p>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <div className="rounded-xl border p-4">
          <div className="mb-2 text-sm text-muted-foreground">Sleep Stages (stacked)</div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data} stackOffset="expand">
                <defs>
                  <linearGradient id="light" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.6} />
                    <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0.05} />
                  </linearGradient>
                  <linearGradient id="deep" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(var(--accent))" stopOpacity={0.6} />
                    <stop offset="95%" stopColor="hsl(var(--accent))" stopOpacity={0.05} />
                  </linearGradient>
                  <linearGradient id="rem" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(var(--secondary))" stopOpacity={0.6} />
                    <stop offset="95%" stopColor="hsl(var(--secondary))" stopOpacity={0.05} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="day" stroke="hsl(var(--muted-foreground))" />
                <YAxis hide />
                <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))" }} />
                <Area type="monotone" dataKey="light" stackId="1" stroke="hsl(var(--primary))" fill="url(#light)" />
                <Area type="monotone" dataKey="deep" stackId="1" stroke="hsl(var(--accent))" fill="url(#deep)" />
                <Area type="monotone" dataKey="rem" stackId="1" stroke="hsl(var(--secondary))" fill="url(#rem)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-xl border p-4">
          <div className="mb-2 text-sm text-muted-foreground">Sleep Score Trend</div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="day" stroke="hsl(var(--muted-foreground))" />
                <YAxis stroke="hsl(var(--muted-foreground))" />
                <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))" }} />
                <Line type="monotone" dataKey="score" stroke="hsl(var(--accent))" strokeWidth={3} dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </section>
  );
}
