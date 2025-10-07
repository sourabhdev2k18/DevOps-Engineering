import React, { useEffect, useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

import { BarChart, Bar } from "recharts";

import { awsBillingInfo } from "../../api/index";

const AwsCostChart = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    const token = sessionStorage.getItem("accessToken");
    awsBillingInfo(token).then((response) => {
      console.log("Total Cost Aws2-", response.data.ResultsByTime);
      const formattedData = response.data.ResultsByTime.map((item) => ({
        date: item.TimePeriod.Start,
        cost: parseFloat(item.Total.BlendedCost.Amount),
      }));
      setData(formattedData);
    });
    // Fetching total cost data

    // getTotalCost(token).then((response) => {
    //   console.log("chart Data -1-", response.data);
    //   const formattedData = response.data.map((item) => ({
    //     name: item["Service Description"],
    //     cost: Number(item.Cost),
    //     discounts: Number(item.Discounts),
    //     promotion: Number(item["Promotions & others"]),
    //     subtotal: Number(item["Promotions & others"]),
    //   }));
    //   setData(formattedData);
    // });
  }, []);
  // const totalCost = data.reduce((acc, obj) => acc + Number(obj.subtotal), 0);

  return (
    // <ResponsiveContainer width="100%" height={400}>
    //   <LineChart data={data}>
    //     <CartesianGrid strokeDasharray="3 3" />
    //     <XAxis dataKey="date" />
    //     <YAxis />
    //     <Tooltip />
    //     <Legend />
    //     <Line type="monotone" dataKey="cost" stroke="#8884d8" />
    //   </LineChart>
    // </ResponsiveContainer>
    <ResponsiveContainer width="100%" height={200}>
      {/* <div>
        <h2 st>Your total cost</h2>
        <p
          style={{
            fontSize: 18,
            border: "1px solid green",
            borderRadius: "5px",
            padding: "5px",
          }}
        >
          Cost ${totalCost.toFixed(2)} - Credit Used ${totalCost.toFixed(2)} =
          Total Cost ${0}
        </p>
      </div> */}
      <BarChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis />
        <YAxis />
        <Tooltip />
        <Legend />
        <Bar dataKey="cost" fill="rgba(255, 99, 132, 0.5)" />
        <Bar dataKey="discounts" fill="rgba(54, 162, 235, 0.5)" />
        <Bar dataKey="promotion" fill="rgba(255, 206, 86, 0.5)" />
        <Bar dataKey="subtotal" fill="rgba(75, 192, 192, 0.5)" />
      </BarChart>
    </ResponsiveContainer>
  );
};

export default AwsCostChart;
