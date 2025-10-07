// ServiceDonutChart.jsx
import React from "react";
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
} from "recharts";

const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#A28BD4"];

export default function ServiceDonutChart({ data }) {
  // 1. Transform API rows into Recharts format
  const chartData = data?.rows
    ?.filter(([cost]) => cost > 0)
    ?.map(([cost, serviceName]) => ({
      name: serviceName,
      value: +cost,
    }));

  // 2. Guard against empty data
  if (chartData?.length === 0) {
    return <div>No cost data to display.</div>;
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
            innerRadius={60}
            outerRadius={100}
            paddingAngle={4}
            label
          >
            {chartData?.map((entry, index) => (
              <Cell
                key={`cell-${index}`}
                fill={COLORS[index % COLORS.length]}
              />
            ))}
          </Pie>
          <Tooltip formatter={(val) => val.toFixed(6)} />
          <Legend verticalAlign="bottom" height={36} />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
