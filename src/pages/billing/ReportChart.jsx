import React, { useState, useEffect } from "react";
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

import { getGcpReport } from "../../api/index";

const ReportChart = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    const token = sessionStorage.getItem("accessToken");
    getGcpReport(token).then((response) => {
      console.log("chart Data --", response.data);
      setData(response.data);
      // setLoading(false);
    });
    // .catch((err) => {
    //   setError('Failed to fetch data',err);
    //   setLoading(false);
    // });
  }, []);

  //     const data = [
  //   {
  //     name: "Cloud Monitoring",
  //     Cost: 0.745839,
  //     Discounts: 0,
  //     "Promotions & others": -0.745839,
  //   },
  //   {
  //     name: "Cloud SQL",
  //     Cost: 2.189107,
  //     Discounts: 0,
  //     "Promotions & others": -2.189107,
  //   },
  //   {
  //     name: "Compute Engine",
  //     Cost: 28.599693,
  //     Discounts: 0,
  //     "Promotions & others": -28.599693,
  //   },
  //   {
  //     name: "Networking",
  //     Cost: 4.576155,
  //     Discounts: -1.748953,
  //     "Promotions & others": -2.827202,
  //   },
  //   {
  //     name: "Cloud Storage",
  //     Cost: -8,
  //     Discounts: 0,
  //     "Promotions & others": -0.000087,
  //   },
  //   {
  //     name: "Cloud Logging",
  //     Cost: 12,
  //     Discounts: -20,
  //     "Promotions & others": 0,
  //   },
  //   {
  //     name: "Kubernetes Engine",
  //     Cost: 11.568544,
  //     Discounts: -11.568544,
  //     "Promotions & others": 0,
  //   },
  // ];

  return (
    <div>
      <h2 style={{ color: "#fff" }}>Reports </h2>
      <ResponsiveContainer
        width="100%"
        height={300}
        style={{ marginTop: "20px" }}
      >
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar dataKey="Cost" stackId="a" fill="#8884d8" />
          <Bar dataKey="Discounts" stackId="a" fill="#82ca9d" />
          <Bar dataKey="Promotions & others" stackId="a" fill="#ffc658" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ReportChart;
