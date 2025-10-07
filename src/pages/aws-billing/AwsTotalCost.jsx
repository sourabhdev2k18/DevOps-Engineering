import React, { useState, useEffect } from "react";
import { Card, CardContent, Typography, Box } from "@mui/material";
import style from "./AwsTotalCost.module.css";
import { awsCostDetails } from "../../api/index";

const AwsTotalCost = () => {
  const [totalCost, setTotalCost] = useState(0);

  useEffect(() => {
    const token = sessionStorage.getItem("accessToken");

    awsCostDetails(token).then((response) => {
      console.log("Total Cost Aws4-", response.data);
      // const formattedData = response.data.ResultsByTime.map((item) => ({
      //   date: item.TimePeriod.Start,
      //   cost: parseFloat(item.Total.BlendedCost.Amount),
      // }));
      const cost = response.data.ResultsByTime.map((i) =>
        Number(i.Total.BlendedCost.Amount)
      )
        .reduce((accumulator, currentValue) => accumulator + currentValue, 0)
        .toFixed(2);
      setTotalCost(cost);
    });
  }, []);

  return (
    <Box>
      {" "}
      <h2 st style={{ color: "#fff" }}>
        Cost Monitor
      </h2>
      <Box className={style.cardGrid}>
        <Card
          elevation={4}
          style={{ backgroundColor: "#fff", borderRadius: 5 }}
        >
          <CardContent>
            <Typography variant="h6">{"Month-to-date cost"}</Typography>
            <Typography
              color="#1abc9c"
              variant="h4"
            >{`${totalCost}`}</Typography>
          </CardContent>
        </Card>
        <Card
          elevation={4}
          style={{ backgroundColor: "#fff", borderRadius: 5 }}
        >
          <CardContent>
            <Typography variant="h6">
              {"Last month's cost for same time period"}
            </Typography>
            <Typography color="#1abc9c" variant="h4">
              {"$0.23"}
            </Typography>
          </CardContent>
        </Card>
        <Card
          elevation={4}
          style={{ backgroundColor: "#fff", borderRadius: 5 }}
        >
          <CardContent>
            <Typography variant="h6">{"Total forecasted cost"}</Typography>
            <Typography color="#1abc9c" variant="h4">
              {"$2.3"}
            </Typography>
          </CardContent>
        </Card>
        <Card
          elevation={4}
          style={{ backgroundColor: "#fff", borderRadius: 5 }}
        >
          <CardContent>
            <Typography variant="h6">{"Last month's total cost"}</Typography>
            <Typography color="#1abc9c" variant="h4">
              {"$3.1"}
            </Typography>
          </CardContent>
        </Card>
      </Box>
    </Box>
  );
};

export default AwsTotalCost;
