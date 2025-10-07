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

import "./ReportTable.module.css";

const ReportTable = () => {
  // const [data, setData] = useState([]);
  const [rows, setRows] = useState([]);
  useEffect(() => {
    const token = sessionStorage.getItem("accessToken");
    getGcpReport(token).then((response) => {
      console.log("chart Data --", response.data);
      setRows(response.data);
    });
  }, []);

  const calculateSubtotal = (row) => {
    return (
      Number(row.Cost) +
      Number(row["Savings programs"]) +
      Number(row["Other savings"])
    );
  };

  const getGrandTotal = () => {
    return rows
      .reduce((total, row) => total + calculateSubtotal(row), 0)
      .toFixed(2);
  };

  return (
    <div>
      <h2 style={{ textAlign: "center", color: "#fff" }}>Reports Table View</h2>
      <table
        border="1"
        bgcolor="#f2f2f2"
        style={{
          width: "100%",
          borderCollapse: "collapse",
          marginTop: "20px",

          height: "80px",
          color: "#000",
        }}
      >
        <thead>
          <tr>
            <th>Services</th>
            <th>Cost</th>
            <th>Savings Programs</th>
            <th>Other savings</th>
            <th>Subtotal</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <tr key={index}>
              <td>{row["Service Description"]}</td>
              <td>${Number(row.Cost).toFixed(2)}</td>
              <td>${Number(row["Savings programs"]).toFixed(2)}</td>
              <td>${Number(row["Other savings"]).toFixed(2)}</td>
              <td>${Number(calculateSubtotal(row)).toFixed(2)}</td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr>
            <td colSpan="4" style={{ textAlign: "right" }}>
              <strong>Grand Total:</strong>
            </td>
            <td>
              <strong>${getGrandTotal()}</strong>
            </td>
          </tr>
        </tfoot>
      </table>
    </div>
  );
};

export default ReportTable;
