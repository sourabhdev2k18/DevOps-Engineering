import React, { useState, useEffect } from "react";
import { getCredit } from "../../api/index";

const DataUsageBar = () => {
  const totalTrialDays = 90; // Total days in the AWS trial package
  const [trialDaysLeft, setTrialDaysLeft] = useState(totalTrialDays);

  useEffect(() => {
    const token = sessionStorage.getItem("accessToken");
    getCredit(token).then((response) => {
      setTrialDaysLeft(Math.ceil(Number(response.data[0].total_cost)));
    });
  }, []);
  // This simulates an API call to fetch the remaining trial days
  useEffect(() => {
    const fetchTrialDaysLeft = () => {
      // Example: mock API response to get remaining trial days.
      // You can replace this with a real API call (e.g., using Axios or Fetch).
      setTrialDaysLeft(15); // Simulate 15 days left
    };

    fetchTrialDaysLeft();
  }, []);

  const percentageUsed = (trialDaysLeft / 300) * 100;

  return (
    <div style={styles.container}>
      <h2>GCP Free Trial Information</h2>
      <div style={styles.trialInfo}>
        <p>
          Total Trial Days: <strong>{totalTrialDays} days</strong>
        </p>
        <p>
          Credit Used: <strong>{trialDaysLeft} $</strong>
        </p>
        <p>
          Trial Usage: <strong>{percentageUsed.toFixed(2)}%</strong> used
        </p>
      </div>

      <div style={styles.progressBarContainer}>
        <div
          style={{
            ...styles.progressBar,
            width: `${percentageUsed}%`,
          }}
        ></div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    fontFamily: "Arial, sans-serif",
    maxWidth: "400px",
    margin: "20px auto",
    padding: "20px",
    backgroundColor: "#fff",
    borderRadius: "8px",
    boxShadow: "0 2px 10px rgba(0, 0, 0, 0.1)",
    textAlign: "center",
  },
  trialInfo: {
    marginBottom: "20px",
  },
  progressBarContainer: {
    height: "20px",
    width: "100%",
    backgroundColor: "#e0e0e0",
    borderRadius: "10px",
    overflow: "hidden",
  },
  progressBar: {
    height: "100%",
    backgroundColor: "#4caf50",
    transition: "width 0.5s ease-in-out",
  },
};

export default DataUsageBar;
