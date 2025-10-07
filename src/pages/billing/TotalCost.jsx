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

import { getTotalCost } from "../../api/index";

const TotalCost = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    const token = sessionStorage.getItem("accessToken");
    getTotalCost(token).then((response) => {
      console.log("chart Data -1-", response.data);
      const formattedData = response.data.map((item) => ({
        name: item["Service Description"],
        cost: Number(item.Cost),
        discounts: Number(item["Savings programs"]),
        promotion: Number(item["Other savings"]),
        subtotal: Number(item["Other savings"]),
      }));
      setData(formattedData);
    });
  }, []);
  const totalCost = data.reduce((acc, obj) => acc + Number(obj.subtotal), 0);

  return (
    // <ResponsiveContainer width="100%" height={200}>
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "100%",
        width: "100%",
        fontFamily: "Arial, sans-serif",
        textAlign: "center",
      }}
    >
      <h2 style={{ color: "#fff" }}>Your Total Cost</h2>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap", // Make children wrap on small screens
          justifyContent: "center",
          alignItems: "center",
          gap: "20px",
          marginBottom: "10px",
          width: "100%",
          maxWidth: 400, // Optional: limit max width for better mobile look
        }}
      >
        <div>
          <div style={{ fontSize: "14px" }}>Cost</div>
          <div style={{ fontSize: "24px", fontWeight: "bold" }}>
            ${totalCost.toFixed(2)}
          </div>
        </div>
        <div style={{ fontSize: "24px", lineHeight: "40px" }}>−</div>
        <div>
          <div style={{ fontSize: "14px" }}>Savings</div>
          <div style={{ fontSize: "24px", fontWeight: "bold" }}>
            ${totalCost.toFixed(2)}
          </div>
        </div>
        <div style={{ fontSize: "24px", lineHeight: "40px" }}>=</div>
      </div>

      <div>
        <div style={{ fontSize: "14px" }}>Total cost</div>
        <div style={{ fontSize: "28px", fontWeight: "bold" }}>
          ${totalCost.toFixed(2) - totalCost.toFixed(2)}
        </div>
      </div>
    </div>
  );
};

export default TotalCost;
