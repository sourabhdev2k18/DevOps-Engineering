import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Typography,
  Button,
  TextField,
  Box,
  Checkbox,
  ToggleButtonGroup,
  ToggleButton,
} from "@mui/material";
import Grid from "@mui/material/Grid2";
import WorkIcon from "@mui/icons-material/Work";
import StorageIcon from "@mui/icons-material/Storage";

const PlatformLogin = () => {
  const navigate = useNavigate();
  const [role, setRole] = useState("admin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleChange = (event, newRole) => {
    if (newRole !== null) setRole(newRole);
  };

  return (
    <Grid
      container
      sx={{
        height: "100vh",
        width: "100vw", 
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* Left Section (Image) */}
      <Grid
        size={{ xs: 12, sm: 6, md: 6 }}
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          bgcolor: "#7C47A0",
          height: "100%",
        }}
      >
        <Box
          component="img"
          src="/adminLoginPage.png"
          alt="Cloud Services"
          sx={{
            width: { xs: "80%", sm: "100%" },
            maxWidth: "450px",
            height: "auto",
          }}
        />
      </Grid>

      {/* Right Section (Login Form) */}
      <Grid
        size={{ xs: 12, sm: 6, md: 6 }}
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          p: 3,
          height: "100%", // Ensure full height
        }}
      >
        {/* Logo */}
        <Box
          component="img"
          src="./intelliswiftLogo.png"
          alt="Intelliswift Logo"
          sx={{
            width: "116px",
            height: "29px",
            position: "absolute",
            top: "16px",
            right: "16px",
            zIndex: 1000,
          }}
        />
        {/* <Box
      sx={{
        width: "100%", // Adjust based on login form width
        maxWidth: "400px", // Set max width to match login form
        mx: "auto", // Center align
        mt: 2, // Add margin to align properly
      }}
    > */}

        <ToggleButtonGroup
          value={role}
          exclusive
          onChange={handleChange}
          sx={{
            border: "2px solid #9E9E9E", // Border color
            borderRadius: "10px", // Rounded corners
            overflow: "hidden", // Ensures no border leaks
            width: "55%",
          }}
        >
          {/* Admin Button */}
          <ToggleButton
            value="admin"
            sx={{
              flex: 1,
              border: "none",
              textTransform: "none",
              fontWeight: "bold",
              color: role === "admin" ? "#9E9E9E" : "#7B3FBB",
              backgroundColor: role === "admin" ? "#9E9E9E" : "white",
              "&:hover": {
                backgroundColor: "#EBD7FF",
              },
            }}
          >
            <WorkIcon sx={{ mr: 1 }} />
            Admin
          </ToggleButton>

          {/* Developer Button */}
          <ToggleButton
            value="developer"
            sx={{
              flex: 1,
              border: "none",
              textTransform: "none",
              fontWeight: "bold",
              color: role === "developer" ? "#7B3FBB" : "#9E9E9E",
              backgroundColor: role === "developer" ? "#EBD7FF" : "white",
              "&:hover": {
                backgroundColor: "#EBD7FF",
              },
            }}
          >
            <StorageIcon sx={{ mr: 1 }} />
            Developer
          </ToggleButton>
        </ToggleButtonGroup>
        {/* </Box> */}

        {/* Login Form */}
        <Box sx={{ width: { xs: "90%", sm: "60%", md: "50%" } }}>
          <Typography variant="h5" sx={{ mb: 1 }}>
            Log In
          </Typography>
          <Typography sx={{ mb: 3 }}>
            Enter your credentials to proceed.
          </Typography>

          <form>
            <TextField
              fullWidth
              label="Email"
              type="email"
              variant="outlined"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              sx={{ mb: 2 }}
            />

            <TextField
              fullWidth
              label="Password"
              type="password"
              variant="outlined"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              sx={{ mb: 2 }}
            />

            {/* Checkbox + Forgot Password */}
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                mb: 3,
              }}
            >
              <Box sx={{ display: "flex", alignItems: "center" }}>
                <Checkbox />
                <Typography>Always sign in on this device</Typography>
              </Box>
              <Link href="#" underline="hover">
                Forgot your password?
              </Link>
            </Box>

            {/* Login Button */}
            <Button fullWidth variant="contained" sx={{ py: 1.5, mb: 2 , backgroundColor :"#7C47A0" }}>
              Log In
            </Button>
          </form>

          <Typography sx={{ textAlign: "center", mt: 2 }}>
            New User? <Link href="#">Register</Link>
          </Typography>

          <Box sx={{ textAlign: "center", mt: 2 }}>
            <hr />
          </Box>

          <Typography sx={{ textAlign: "center", mt: 2 }}>
            If you are Superadmin -{" "}
            <Link href="#" onClick={() => navigate("/super-admin-login")}>
              Click Here
            </Link>
          </Typography>
        </Box>
      </Grid>
    </Grid>
  );
};

export default PlatformLogin;
