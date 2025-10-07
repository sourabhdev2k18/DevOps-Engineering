import React from "react";
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
} from "recharts";

// Color palette
const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#A28BD4"];

export default function LocationDonutChart({ data }) {
  // Transform rows to Recharts-friendly format: group cost by location
  const grouped = (data?.rows ?? []).reduce((acc, [cost, , location]) => {
    if (cost > 0) {
      acc[location] = (acc[location] || 0) + cost;
    }
    return acc;
  }, {});

  const chartData = Object.entries(grouped).map(([name, value]) => ({
    name,
    value,
  }));

  if (chartData?.length === 0) {
    return <div>No location-based cost data available.</div>;
  }

  return (
    <div style={{ width: 400, height: 300 }}>
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={chartData}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="50%"
            outerRadius={100}
            innerRadius={60}
            paddingAngle={4}
            label={({ name, percent }) =>
              `${name}: ${(percent * 100).toFixed(1)}%`
            }
          >
            {chartData.map((entry, idx) => (
              <Cell key={idx} fill={COLORS[idx % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip
            formatter={(value) => `${value.toFixed(6)} USD`}
            separator=" : "
          />
          <Legend verticalAlign="bottom" height={36} />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
