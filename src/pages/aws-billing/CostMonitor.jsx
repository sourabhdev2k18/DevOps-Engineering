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

import { circleWithCheck } from "../../utils/constant";
import { Card, CardContent, Typography, Box } from "@mui/material";
import style from "./AwsTotalCost.module.css";
import { getTotalCost } from "../../api/index";

const CostMonitor = () => {
  const [data, setData] = useState([]);

  // useEffect(() => {
  //   const token = sessionStorage.getItem("accessToken");
  //   getTotalCost(token).then((response) => {
  //     console.log("chart Data -1-", response.data);
  //     const formattedData = response.data.map((item) => ({
  //       name: item["Service Description"],
  //       cost: Number(item.Cost),
  //       discounts: Number(item.Discounts),
  //       promotion: Number(item["Promotions & others"]),
  //       subtotal: Number(item["Promotions & others"]),
  //     }));
  //     setData(formattedData);
  //   });
  // }, []);
  // const totalCost = data.reduce((acc, obj) => acc + Number(obj.subtotal), 0);

  return (
    <ResponsiveContainer width="100%" height={200}>
      <h2 st style={{ color: "#fff" }}>
        Cost Status
      </h2>
      <Box className={style.cardGrid2}>
        <Card
          elevation={4}
          style={{ backgroundColor: "#fff", borderRadius: 5 }}
        >
          <CardContent>
            <Typography variant="h6">{"Budgets status"}</Typography>
            <img src={circleWithCheck} alt={"Check"} />
            <Typography color="#1abc9c" variant="h4">{`Ok`}</Typography>
          </CardContent>
        </Card>
        <Card
          elevation={4}
          style={{ backgroundColor: "#fff", borderRadius: 5 }}
        >
          <CardContent>
            <Typography variant="h6">{"Cost anomalies status"}</Typography>
            <Typography color="#1abc9c" variant="h4">{`1 Detected`}</Typography>
          </CardContent>
        </Card>
      </Box>
    </ResponsiveContainer>
  );
};

export default CostMonitor;
