import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Typography,
  Button,
  TextField,
  Box,
  Checkbox,
  Alert,
} from "@mui/material";
import Grid from "@mui/material/Grid2";

import { loginUser } from "../../../api/index";

import AuthService from "../AuthService";

import AuthLeftSection from "../../../components/AuthLeftSection";

const SuperAdminLogin = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoginError, setIsLoginError] = useState(false);

  const handleSuperAdminLoginAction = async () => {
    try {
      const res = await loginUser({ email, password });
      console.log("result===", res);

      if (res.status == 200 && res.data) {
        const token = res.data.token;
        console.log("token====", token);
        AuthService.setToken(token);
        navigate("/super-admin/dashboard");
      }
    } catch (error) {
      console.log("Error while login ====", error);
      setIsLoginError(true);
    }
  };

  return (
    <Grid
      container
      sx={{
        margin: 0,
        padding: 0,
        height: "95vh",
        width: "100vw",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* Left Section (Image) */}

      <AuthLeftSection
        icon={"/superAdminLogin.png"}
        alt={"super admin auth icon"}
        backgroundColor={"#4368C1"}
      />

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

        {/* Login Form */}
        <Box sx={{ width: { xs: "90%", sm: "60%", md: "50%" } }}>
          <Typography variant="h5" sx={{ mb: 1 }}>
            Log In
          </Typography>
          <Typography sx={{ mb: 3 }}>
            Enter your credentials to proceed.
          </Typography>

          {isLoginError && (
            <Alert severity="error" sx={{ marginBottom: "5px" }}>
              Invalid credentials.
            </Alert>
          )}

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
            <Button
              fullWidth
              variant="contained"
              sx={{ py: 1.5, mb: 2, backgroundColor: "#4368C1" }}
              onClick={handleSuperAdminLoginAction}
              disabled={email && password ? false : true}
            >
              Log In
            </Button>
          </form>

          <Typography sx={{ textAlign: "center", mt: 2 }}>
            New User?{" "}
            <Link href="#" onClick={() => navigate("/super-admin-signup")}>
              Register
            </Link>
          </Typography>
        </Box>
      </Grid>
    </Grid>
  );
};

export default SuperAdminLogin;
