import React, { useState, useEffect } from "react";

const AzureCostTable = ({ data }) => {
  // data: array of arrays
  const [rows, setRows] = useState([]);

  useEffect(() => {
    // Map array format to objects for clarity
    const mapped = (data?.rows ?? []).map((item) => ({
      cost: Number(item[0]),
      service: item[1],
      location: item[2],
      subscription: item[3],
      currency: item[4],
    }));
    setRows(mapped);
  }, [data]);

  const getTotal = () => {
    return rows.reduce((sum, row) => sum + row.cost, 0).toFixed(6);
  };

  return (
    <div>
      <h2 style={{ textAlign: "center", color: "#fff" }}>
        Azure Cost Analysis
      </h2>
      <table
        border="1"
        style={{
          width: "100%",
          borderCollapse: "collapse",
          marginTop: "20px",
          backgroundColor: "#f2f2f2",
          color: "#000",
        }}
      >
        <thead>
          <tr>
            <th>Service</th>
            <th>Location</th>
            <th>Subscription</th>
            <th>Cost ({rows[0]?.currency || ""})</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, idx) => (
            <tr
              key={idx}
              style={{ backgroundColor: idx % 2 ? "#fff" : "#eee" }}
            >
              <td>{row.service}</td>
              <td>{row.location}</td>
              <td>{row.subscription}</td>
              <td>{row.cost.toFixed(6)}</td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr>
            <td colSpan="3" style={{ textAlign: "right" }}>
              <strong>Total:</strong>
            </td>
            <td>
              <strong>{getTotal()}</strong>
            </td>
          </tr>
        </tfoot>
      </table>
    </div>
  );
};

export default AzureCostTable;
