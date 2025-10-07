import React, { useEffect } from "react";
import { useMsal } from "@azure/msal-react";
import axios from "axios";

const CostDashboard = () => {
  const { instance, accounts } = useMsal();

  const signIn = async () => {
    const response = await instance.loginPopup({
      scopes: ["https://management.azure.com/.default"],
    });
    instance.setActiveAccount(response.account);
  };

  useEffect(() => {
    if (accounts.length === 0) {
      signIn();
    }
  }, [accounts, instance]);

  const fetchCosts = async () => {
    const response = await instance.acquireTokenSilent({
      scopes: ["https://management.azure.com/.default"],
      account: accounts[0],
    });
    const token = response.accessToken;
    const SUB_ID = "14983253-c504-4850-97a7-37cd414037b4"; // Replace with your Azure subscription ID
    const res = await axios.post(
      `https://management.azure.com/subscriptions/${SUB_ID}/providers/Microsoft.CostManagement/query?api-version=2019-11-01`,
      {
        // type: "Usage",
        // timeframe: "MonthToDate",
        // dataset: {
        //   granularity: "Daily",
        //   aggregation: {
        //     totalCost: {
        //       name: "PreTaxCost",
        //       function: "Sum",
        //     },
        //   },
        // },
        type: "ActualCost",
        timeframe: "MonthToDate",
        dataset: {
          granularity: "None",
          aggregation: {
            totalCost: {
              name: "PreTaxCost",
              function: "Sum",
            },
          },
          grouping: [
            { type: "Dimension", name: "ServiceName" },
            { type: "Dimension", name: "ResourceLocation" },
            { type: "Dimension", name: "SubscriptionName" },
          ],
        },
      },
      { headers: { Authorization: `Bearer ${token}` } }
    );
    console.log(res.data);
  };

  return <button onClick={fetchCosts}>Load Cost Dashboard</button>;
};

export default CostDashboard;
