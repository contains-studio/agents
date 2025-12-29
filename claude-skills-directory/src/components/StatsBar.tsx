"use client";

interface Stat {
  label: string;
  value: string;
  change?: string;
}

const stats: Stat[] = [
  { label: "Total Skills", value: "180+", change: "+12.3%" },
  { label: "Total Downloads", value: "2.4M", change: "+38%" },
  { label: "Contributors", value: "850+", change: "+24%" },
  { label: "Organizations", value: "320+", change: "+18%" },
];

export function StatsBar() {
  return (
    <div className="border-y border-zinc-800 bg-zinc-900/30">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="flex items-center justify-center gap-2">
                <span className="text-3xl font-bold text-white">{stat.value}</span>
                {stat.change && (
                  <span className="rounded-full bg-green-500/20 px-2 py-0.5 text-xs font-medium text-green-400">
                    {stat.change}
                  </span>
                )}
              </div>
              <p className="mt-1 text-sm text-zinc-500">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
