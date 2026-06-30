"use client";

import { useEffect, useState } from "react";

interface Stats {
  households: number;
  members: number;
  tasks: number;
  events: number;
}

const labels: { key: keyof Stats; label: string }[] = [
  { key: "households", label: "Households" },
  { key: "members", label: "Members" },
  { key: "tasks", label: "Tasks Created" },
  { key: "events", label: "Events Scheduled" },
];

export default function StatsSection() {
  const [stats, setStats] = useState<Stats | null>(null);

  useEffect(() => {
    fetch("/api/stats")
      .then((r) => r.json())
      .then(setStats)
      .catch(() => {});
  }, []);

  if (!stats) return null;

  return (
    <section className="mx-auto max-w-5xl px-6 py-16">
      <h2 className="mb-10 text-center text-2xl font-bold tracking-tight">
        Growing every day
      </h2>
      <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
        {labels.map(({ key, label }, i) => (
          <div
            key={key}
            className="animate-fade-in-up rounded-2xl border border-foreground/10 bg-foreground/[0.02] p-6 text-center"
            style={{ animationDelay: `${i * 100}ms` }}
          >
            <p className="text-3xl font-extrabold text-accent">
              {stats[key].toLocaleString()}
            </p>
            <p className="mt-1 text-sm text-foreground/60">{label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
