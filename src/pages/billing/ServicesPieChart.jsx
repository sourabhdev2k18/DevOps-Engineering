import React, { useState, useEffect } from "react";
import { PieChart, Pie, Cell, Tooltip } from "recharts";
import { getTotalCost } from "../../api/index";

const COLORS = [
  "#0088FE",
  "#00C49F",
  "#FFBB28",
  "#FF8042",
  "#93F03B",
  "#F54F52",
  "#378AFF",
  "#9552EA",
];

const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    const { service, cost } = payload[0].payload;
    return (
      <div
        style={{
          background: "#fff",
          border: "1px solid #ddd",
          padding: "8px 12px",
          borderRadius: 6,
          fontWeight: 500,
          color: "#222",
        }}
      >
        <div>{service}</div>
        <div>Cost: {cost}</div>
      </div>
    );
  }
  return null;
};

const ServicesPieChart = () => {
  const [activeIndex, setActiveIndex] = useState(-1);
  const [costdata, setCostData] = useState([]);

  useEffect(() => {
    const token = sessionStorage.getItem("accessToken");
    getTotalCost(token).then((response) => {
      setCostData(response.data);
    });
  }, []);

  // Filter and convert data for the pie chart
  const data = costdata
    .map((item) => ({
      service: item["Service Description"],
      cost: Number(item.Subtotal),
    }))
    .filter((item) => item.cost > 0);

  const onPieEnter = (_, index) => {
    setActiveIndex(index);
  };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center", // horizontal center
        justifyContent: "center", // vertical center (if you want)
        width: "100%",
        height: "100%",
        // marginTop: "-20px",
      }}
    >
      <h2 style={{ color: "#fff" }}>Top services</h2>
      {data.length === 0 ? (
        <div style={{ color: "#fff", marginTop: "40px" }}>
          No cost data available for pie chart.
        </div>
      ) : (
        <PieChart
          width={270}
          height={265}
          style={{ marginTop: "15px", marginLeft: "20px" }}
        >
          <Pie
            label={({
              cx,
              cy,
              midAngle,
              innerRadius,
              outerRadius,
              value,
              index,
            }) => {
              const RADIAN = Math.PI / 180;
              const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
              const x = cx + radius * Math.cos(-midAngle * RADIAN);
              const y = cy + radius * Math.sin(-midAngle * RADIAN);
              return (
                <text
                  x={x}
                  y={y}
                  fill="black"
                  textAnchor={x > cx ? "start" : "end"}
                  dominantBaseline="central"
                  style={{ fontSize: "12px", fontWeight: "bold" }}
                >
                  {`${data[index].service} (${value})`}
                </text>
              );
            }}
            data={data}
            cx={130}
            cy={130}
            labelLine={false}
            isAnimationActive={false}
            activeIndex={activeIndex}
            dataKey="cost"
            outerRadius={130}
            fill="green"
            onMouseEnter={onPieEnter}
            style={{ cursor: "pointer", outline: "none" }}
          >
            {data.map((entry, index) => (
              <Cell
                key={`cell-${index}`}
                fill={COLORS[index % COLORS.length]}
              />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
        </PieChart>
      )}
    </div>
  );
};

export default ServicesPieChart;
