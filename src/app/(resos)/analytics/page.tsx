"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const placementData = [
  { month: "Jan", placements: 12 },
  { month: "Feb", placements: 18 },
  { month: "Mar", placements: 25 },
  { month: "Apr", placements: 31 },
  { month: "May", placements: 40 },
];

const recruiterData = [
  { name: "AI/ML", value: 35 },
  { name: "Cyber", value: 25 },
  { name: "Cloud", value: 20 },
  { name: "QA", value: 20 },
];

const COLORS = [
  "#06b6d4",
  "#8b5cf6",
  "#22c55e",
  "#f97316",
];

export default function AnalyticsPage() {
  return (
    <div className="min-h-screen bg-[#0f172a] text-white p-10">
      <h1 className="text-5xl font-bold text-cyan-400 mb-10">
        Analytics Engine
      </h1>

      {/* TOP METRICS */}

      <div className="grid grid-cols-4 gap-6 mb-10">
        <div className="bg-black/30 border border-white/10 rounded-3xl p-6">
          <h2 className="text-zinc-400 text-lg">
            Total Placements
          </h2>

          <p className="text-5xl font-bold text-cyan-400 mt-4">
            126
          </p>
        </div>

        <div className="bg-black/30 border border-white/10 rounded-3xl p-6">
          <h2 className="text-zinc-400 text-lg">
            Monthly Revenue
          </h2>

          <p className="text-5xl font-bold text-green-400 mt-4">
            $148K
          </p>
        </div>

        <div className="bg-black/30 border border-white/10 rounded-3xl p-6">
          <h2 className="text-zinc-400 text-lg">
            Active Recruiters
          </h2>

          <p className="text-5xl font-bold text-pink-400 mt-4">
            18
          </p>
        </div>

        <div className="bg-black/30 border border-white/10 rounded-3xl p-6">
          <h2 className="text-zinc-400 text-lg">
            Payroll Burn
          </h2>

          <p className="text-5xl font-bold text-orange-400 mt-4">
            $82K
          </p>
        </div>
      </div>

      {/* CHARTS */}

      <div className="grid grid-cols-2 gap-8">
        {/* BAR CHART */}

        <div className="bg-black/30 border border-white/10 rounded-3xl p-8">
          <h2 className="text-3xl font-bold mb-8">
            Placement Growth
          </h2>

          <ResponsiveContainer width="100%" height={350}>
            <BarChart data={placementData}>
              <XAxis dataKey="month" stroke="#888" />
              <YAxis stroke="#888" />
              <Tooltip />

              <Bar
                dataKey="placements"
                fill="#06b6d4"
                radius={[8, 8, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* PIE CHART */}

        <div className="bg-black/30 border border-white/10 rounded-3xl p-8">
          <h2 className="text-3xl font-bold mb-8">
            Technology Distribution
          </h2>

          <ResponsiveContainer width="100%" height={350}>
            <PieChart>
              <Pie
                data={recruiterData}
                dataKey="value"
                nameKey="name"
                outerRadius={120}
                label
              >
                {recruiterData.map((entry, index) => (
                  <Cell
                    key={index}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>

              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}