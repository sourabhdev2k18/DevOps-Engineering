import {
  Toolbar,
  Typography,
  Box,
  Card,
  CardActionArea,
  CardContent,
  Checkbox,
  Button,
  Grid,
  Alert,
} from "@mui/material";

import React, { useState } from "react";
import { createServiceAllowedAccess } from "../api/index";

const CloudServicesCard = ({ provider, selectedProviders, handleSelect }) => (
  <Grid item xs={2} sm={2} md={2} key={provider.name}>
    <Box sx={{ textAlign: "center" }}>
      <Card
        sx={{
          width: "100%",
          maxWidth: 150,
          height: 120,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: "12px",
          boxShadow: "1px 1px 5px rgba(0, 0, 0, 0.3)",
          border: selectedProviders.includes(provider.name)
            ? "2px solid #1976d2"
            : "none",
          cursor: "pointer",
          transition: "0.3s",
          mt: 1,
        }}
        onClick={() => handleSelect(provider.name)}
      >
        <CardActionArea>
          <CardContent>
            <img src={provider.image} alt={provider.name} width="60" />
          </CardContent>
          <label>{provider.name}</label>
        </CardActionArea>
      </Card>
      <Checkbox
        sx={{ right: "80px", color: "#B4B7BC" }}
        checked={selectedProviders.includes(provider.name)}
        onChange={() => handleSelect(provider.name)}
      />
    </Box>
  </Grid>
);

export default function CloudComponent({
  cloudProviders,
  selectedProviders,
  handleSelect,
  selectedMenu,
  buttonName,
  setSelectedMenu,
  runningInfra,
  cloudPro,
}) {
  const [isPipelineTrigger, setIsPipelineTrigger] = useState(undefined);

  const handleButtonAction = async (e) => {
    if (e === "Next") {
      setSelectedMenu("Container");
    } else {
      const token = sessionStorage.getItem("accessToken");
      const reqBody = {
        GCP: { serviceTypes: selectedMenu, services: selectedProviders },
      };

      try {
        const res = await createServiceAllowedAccess(token, reqBody);
        setIsPipelineTrigger(res.status === 200);
      } catch {
        setIsPipelineTrigger(false);
      }
    }
  };

  return (
    <Box
      component="main"
      sx={{
        flexGrow: 1,
        p: 1,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        marginTop: "118px",
        marginLeft: "69px",
        maxWidth: "1171px",
        borderRadius: "12px",
        boxShadow: "1px 1px 5px rgba(0, 0, 0, 0.3)",
      }}
    >
      <Toolbar />

      {selectedMenu === "Cloud Providers" && (
        <Typography
          variant="h6"
          sx={{ marginBottom: "59px", textAlign: "center" }}
        >
          Please select your own cloud provider
        </Typography>
      )}

      <Grid container spacing={2} justifyContent="center">
        {cloudProviders.map(
          (provider) =>
            (selectedMenu === "Cloud Providers" ||
              cloudPro.includes(provider.cloudProviderType)) && (
              <CloudServicesCard
                key={provider.name}
                provider={provider}
                selectedProviders={selectedProviders}
                handleSelect={handleSelect}
              />
            )
        )}
      </Grid>

      {isPipelineTrigger !== undefined &&
        selectedMenu !== "Cloud Providers" && (
          <Alert
            severity={isPipelineTrigger ? "success" : "error"}
            sx={{ position: "relative" }}
          >
            {isPipelineTrigger
              ? "Pipeline triggered Successfully."
              : "Failed To Trigger Pipeline."}
          </Alert>
        )}

      <Box sx={{ display: "flex", justifyContent: "center", gap: 7, mt: 10 }}>
        <Button variant="outlined" color="inherit">
          Cancel
        </Button>
        <Button
          variant="contained"
          color="primary"
          disabled={
            selectedProviders.length === 0 ||
            runningInfra[selectedMenu] === "IN_PROGRESS"
          }
          onClick={() => handleButtonAction(buttonName)}
        >
          {buttonName}
        </Button>
      </Box>

      {runningInfra[selectedMenu] === "IN_PROGRESS" && (
        <Alert severity="error" sx={{ position: "relative", top: "20px" }}>
          Wait for sometime, the current pipeline is running!
        </Alert>
      )}
    </Box>
  );
}
