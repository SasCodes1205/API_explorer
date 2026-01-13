import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import {
  Box,
  Button,
  IconButton,
  Grid,
  InputAdornment,
  Paper,
  TextField,
  Typography,
  Alert,
} from "@mui/material";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import { LoginImage, LoginLogo } from "../assets/dashboardCardImages";
import { authActions } from "../actions/auth.actions";

const LoginPage: React.FC = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    // Basic validation
    if (!email.trim()) {
      setError("Email is required.");
      return;
    }
    if (!password.trim()) {
      setError("Password is required.");
      return;
    }

    try {
      await dispatch<any>(authActions.postLogin(email, password));
      navigate("/home");
    } catch (err: any) {
      setError(err.message || "Login failed. Please try again.");
    }
  };

  return (
    <Grid container sx={{ minHeight: "100vh" }}>
      {/* Left Section */}
      <Grid
        size={{ xs: 12, md: 6 }}
        sx={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          p: 6,
          gap: 4,
          background: {
            xs: "linear-gradient(135deg, #99baf4 15%, #c5baf2 85%)",
            md: "linear-gradient(270deg, #99baf4 15%, #c5baf2 75%)",
          },
          color: "#1f161e",
        }}
      >
        <div>
          <LoginLogo />
        </div>
        <div>
          <LoginImage />
        </div>

        <Typography
          variant="h5"
          textAlign="center"
          fontWeight={400}
          fontFamily={"'Montserrat', sans-serif"}
          mb={2}
        >
          Unlock The Full Potential <br /> of APIs With Ease
        </Typography>
      </Grid>

      {/* Right section */}
      <Grid
        size={{ xs: 12, md: 6 }}
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          bgcolor: "#EDEDF2",
        }}
      >
        <Paper
          elevation={3}
          sx={{ p: 6, width: "100%", maxWidth: 420, bgcolor: "#EDEDF2" }}
        >
          <Typography variant="h4" fontWeight={700} mb={4} textAlign="center">
            Log&nbsp;In
          </Typography>

          <Box component="form" onSubmit={handleSubmit} noValidate>
            {/* Error alert */}
            {error && (
              <Alert severity="error" sx={{ mb: 2 }}>
                {error}
              </Alert>
            )}

            <TextField
              label="Email"
              variant="outlined"
              type="email"
              fullWidth
              margin="normal"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              error={!!error && error.toLowerCase().includes("email")}
              helperText={
                !!error && error.toLowerCase().includes("email") ? error : ""
              }
            />

            <TextField
              label="Password"
              variant="outlined"
              type={showPassword ? "text" : "password"}
              fullWidth
              margin="normal"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              error={!!error && error.toLowerCase().includes("password")}
              helperText={
                !!error && error.toLowerCase().includes("password") ? error : ""
              }
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      aria-label="toggle password visibility"
                      onClick={() => setShowPassword((s) => !s)}
                      edge="end"
                    >
                      {showPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />

            <Box
              sx={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                mt: 3,
                mb: 2,
              }}
            >
              <Button
                type="submit"
                fullWidth
                variant="contained"
                className="loginbutton"
                sx={{
                  height: 50,
                  width: 200,
                  alignSelf: "center",
                  mt: 3,
                  mb: 2,
                  position: "center",
                  color: "#222222",
                }}
              >
                Log&nbsp;In
              </Button>             
            </Box>
            <Typography
               sx={{
                position: "center",
                textAlign: "center",
                mt: 2,
                }}
            >
              Don't have an account?{" "}
                <Button
                  onClick={() => navigate("/register")}
                  variant="text"
                  color="inherit"
                >
                  Sign Up
                </Button>
              </Typography>
          </Box>
        </Paper>
      </Grid>
    </Grid>
  );
};

export default LoginPage;
