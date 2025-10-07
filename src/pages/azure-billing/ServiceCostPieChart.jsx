// ServiceCostPieChart.jsx

import React from "react";
import { PieChart } from "react-minimal-pie-chart";

const COLORS = [
  "#4e79a7",
  "#f28e2b",
  "#e15759",
  "#76b7b2",
  "#59a14f",
  "#edc949",
  "#af7aa1",
];

function ServiceCostPieChart({ data }) {
  // Map raw rows into chart data
  console.log("ServiceCostPieChart data:", data);
  const chartData = data?.rows
    ?.filter(([cost]) => cost > 0)
    ?.map(([cost, serviceName], i) => ({
      title: serviceName,
      value: cost,
      color: COLORS[i % COLORS.length],
    }));

  return (
    <PieChart
      data={chartData}
      label={({ dataEntry }) =>
        `${dataEntry.title} (${dataEntry.value.toFixed(2)})`
      }
      labelStyle={{
        fontSize: "5px",
        fontFamily: "sans-serif",
      }}
      labelPosition={60}
      viewBoxSize={[100, 100]}
      radius={42}
      paddingAngle={2}
      animate
    />
  );
}

export default ServiceCostPieChart;
