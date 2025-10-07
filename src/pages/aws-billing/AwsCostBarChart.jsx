import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

// import { awsBillingInfo } from "../../api/index";

const AwsCostBarChart = ({ data }) => {
  // const [data, setData] = useState([]);
  // useEffect(() => {
  //   const token = sessionStorage.getItem("accessToken");
  //   awsBillingInfo(token).then((response) => {
  //     console.log("Total Cost Aws3-", response.data.ResultsByTime);
  //     const formattedData = response.data.ResultsByTime.map((item) => ({
  //       date: item.TimePeriod.Start,
  //       cost: parseFloat(item.Total.BlendedCost.Amount),
  //     }));
  //     setData(formattedData);
  //   });
  // }, []);
  // Process the raw data to extract costs by service and date
  const processData = () => {
    const serviceMap = {};
    const dateMap = {};

    data?.ResultsByTime?.forEach((period) => {
      const date = period.TimePeriod.Start;

      period.Groups.forEach((group) => {
        const service = group.Keys[0];
        const cost = parseFloat(group.Metrics.BlendedCost.Amount);

        if (!serviceMap[service]) {
          serviceMap[service] = { name: service };
        }

        if (!dateMap[date]) {
          dateMap[date] = { date };
        }

        dateMap[date][service] = cost;
      });
    });

    // Convert to array format for Recharts
    return Object.values(dateMap).sort(
      (a, b) => new Date(a.date) - new Date(b.date)
    );
  };

  const chartData = processData();

  // Get unique service names for the bars
  const services = [
    ...new Set(
      data?.ResultsByTime?.flatMap((period) =>
        period.Groups.map((group) => group.Keys[0])
      )
    ),
  ].filter(Boolean);

  // Custom tooltip formatter
  const formatTooltip = (value, name) => {
    return [`$${parseFloat(value).toFixed(2)}`, name];
  };

  return (
    <div style={{ width: "100%", height: 450 }}>
      <h2 style={{ paddingLeft: "10px", color: "#fff" }}>Cost Breakdown</h2>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={chartData}
          margin={{
            top: 20,
            right: 30,
            left: 20,
            bottom: 60,
          }}
        >
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis
            dataKey="date"
            angle={-45}
            textAnchor="end"
            height={70}
            tickFormatter={(date) =>
              new Date(date).toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
              })
            }
          />
          <YAxis
            tickFormatter={(value) => `$${value.toFixed(2)}`}
            width={120}
          />
          <Tooltip formatter={formatTooltip} />
          <Legend />
          {services.map((service, index) => (
            <Bar
              key={service}
              dataKey={service}
              stackId="a"
              fill={`hsl(${(index * 360) / services.length}, 70%, 50%)`}
            />
          ))}
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default AwsCostBarChart;
// Usage example:
// <AwsCostChart data={yourData} />
