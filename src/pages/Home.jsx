import React from "react";
import { useNavigate } from "react-router-dom";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Container,
  Box,
} from "@mui/material";
import Grid from "@mui/material/Grid2";

const Navbar = () => (
  <AppBar position="static">
    <Toolbar
      sx={{
        backgroundColor: "#E29F4E",
        minHeight: "64px",
        display: "flex",
      }}
    >
      <img
        src="./homeScreenLogo.png"
        style={{ "margin-left": "137px", "margin-right": "11px" }}
        height="36px"
        width="36px"
      />
      <Typography variant="h8" sx={{ flexGrow: 0, maxWidth: "149px" }}>
        iSERP
      </Typography>
    </Toolbar>
  </AppBar>
);

const MainSection = ({ navigate }) => {
  return (
    <Container sx={{ my: 2 }}>
      <Grid container spacing={4} alignItems="center">
        <Grid size={{ xs: 12, md: 6 }}>
          <div>
            <img src="/intelliswiftLogo.png" alt="Cloud Services" />
          </div>
          <Typography variant="h4" fontWeight="bold">
            Empower Developers with a Scalable iSERP
          </Typography>
          <Typography variant="body1" sx={{ mt: 2 }}>
            An iSERP is a self-service hub that empowers developers to
            efficiently deploy, manage, and scale applications, while ensuring
            adherence to DevOps best practices.
          </Typography>
          <Button
            variant="contained"
            sx={{ mt: 3, backgroundColor: "#BD7F34", width: "162px" }}
            onClick={() => navigate("/admin-login")}
          >
            LOG IN
          </Button>
        </Grid>
        <Grid
          size={{ xs: 12, md: 6 }}
          sx={{ display: "flex", justifyContent: "flex-end" }}
        >
          <Box
            component="img"
            src="/homePageSection.png"
            alt="Background"
            sx={{
              width: { xs: "100%", sm: "400px", md: "485px" },
              height: { xs: "auto", sm: "400px", md: "480px" },
              marginTop: { xs: "50px", md: "100px" },
              display: "block",
              mx: "auto",
            }}
          />
        </Grid>
      </Grid>
      <Typography variant="body2" color="#B6B9BF">
        Copyright © 2025 Intelliswift. All rights reserved. |{" "}
        <a href="#" style={{ color: "#FFAB45" }}>
          Terms of use
        </a>{" "}
        |{" "}
        <a href="#" style={{ color: "#FFAB45" }}>
          Privacy Policy
        </a>
      </Typography>
    </Container>
  );
};

const HomePage = () => {
  const navigate = useNavigate();

  return (
    <div>
      <Navbar />
      <MainSection navigate={navigate} />
    </div>
  );
};

export default HomePage;
