import React, { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";

import {
  getBigQuery,
} from "../../api/index"

const BigQueryDataComponent = () => {

  const [data, setData] = useState([]);

  useEffect(() => {
    const token = sessionStorage.getItem("accessToken");
    getBigQuery(token).then((response) => {
      console.log('chart Data --', response.data)
        setData(response.data);
      })
  }, []);
  const formattedData = data.map(item => ({
    date: item.usage_date.value,
    cost: item.total_cost
  }));

  return (
    <div style={{ width: "100%", height: 400, paddingTop:150 }}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={formattedData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="date" angle={45} textAnchor="start" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar dataKey="cost" fill="#8884d8" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default BigQueryDataComponent;
