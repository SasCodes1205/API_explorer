import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Box,
  Button,
  IconButton,
  Grid,
  InputAdornment,
  Paper,
  TextField,
  Typography,
} from "@mui/material";
//import Grid from "@mui/material/Grid";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import { GitHubLogo, GoogleLogo, LoginImage, LoginLogo } from "../assets/dashboardCardImages";



const LoginPage: React.FC = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: add up the actual auth call 
    console.log({ email, password });
    navigate("/home"); 
  };


  return (
    <Grid container sx={{ minHeight: "100vh" }}>
      {/* <─────────────────────────── left section */}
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
        {/* logo */}
        <div>
            <LoginLogo />
        </div>
        {/* Illustration */}
        <div>
            <LoginImage></LoginImage>
        </div>

        <Typography variant="h5" textAlign="center" fontWeight={400} fontFamily={"'Montserrat', sans-serif"} mb={2}>
          Unlock The Full Potential <br /> of APIs With Ease
        </Typography>
      </Grid>


      {/* Right section ───────────────────────────> */}
      <Grid size={{ xs: 12, md: 6 }} 
      sx={{  
        display: "flex", justifyContent: "center", alignItems: "center", bgcolor:"#EDEDF2" 
       }}
      >
        <Paper elevation={3} sx={{ p: 6, width: "100%", maxWidth: 420, bgcolor: "#EDEDF2" }}>
          <Typography variant="h4" fontWeight={700} mb={4} textAlign="center">
            Log&nbsp;In
          </Typography>

          {/* socials auth buttons */}
          <Box display="flex" gap="10px">
          <Button
            fullWidth
            variant="outlined"
            id="google-icon-button"
            startIcon={<GoogleLogo />}
            sx={{ borderRadius: 3, textTransform: "none", mb: 2 }}
          >
            Sign up with Google
          </Button>

          <Button
            fullWidth
            variant="outlined"
            id="github-icon-button"
            startIcon={<GitHubLogo />}
            sx={{ borderRadius: 3, textTransform: "none", mb: 2 }}
          >
            Sign up with GitHub
          </Button>
          </Box>

          <Box component="form" onSubmit={handleSubmit} noValidate>
            <TextField
              label="Email"
              id="outlined-required"
              variant="outlined"
              type="email"
              className="email-field"
              fullWidth
              margin="normal"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <TextField
              id="outlined-password-input"
              label="Password"
              variant="outlined"
              type={showPassword ? "text" : "password"}
              fullWidth
              margin="normal"
              value={password}
              className="password-field"
              onChange={(e) => setPassword(e.target.value)}
              required
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton 
                     id="password-toggle-button"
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
                color: "#222222"
              }}
            >
              Log&nbsp;In
            </Button>
          </Box>
         </Box>

          

        </Paper>


      </Grid>
    </Grid>
  );
};

export default LoginPage;
