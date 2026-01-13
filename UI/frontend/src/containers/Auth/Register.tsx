import React, { useState } from "react";
import {
  Grid,
  Paper,
  Typography,
  Box,
  TextField,
  Button,
  MenuItem,
  IconButton,
  InputAdornment,
  Alert,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import * as Yup from "yup";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import { LoginImage, LoginLogo } from "../../assets/dashboardCardImages";

const categories = [
  { label: "Public APIs", value: "public" },
  { label: "Private APIs", value: "private" },
  { label: "Internal APIs", value: "internal" },
];

const RegisterPage: React.FC = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const formik = useFormik({
    initialValues: {
      firstName: "",
      lastName: "",
      companyName: "",
      email: "",
      contactNumber: "",
      category: "",
      address: "",
      username: "",
      password: "",
    },
    validationSchema: Yup.object({
      firstName: Yup.string().required("First name is required"),
      lastName: Yup.string().required("Last name is required"),
      companyName: Yup.string().required("Company name is required"),
      email: Yup.string()
        .email("Invalid email address")
        .required("Email is required"),
      contactNumber: Yup.string()
        .matches(/^[0-9]+$/, "Must be only digits")
        .min(9, "Too short")
        .max(15, "Too long")
        .required("Contact number is required"),
      category: Yup.string().required("Category is required"),
      address: Yup.string().required("Address is required"),
      username: Yup.string().required("Username is required"),
      password: Yup.string()
        .min(6, "Must be at least 6 characters")
        .required("Password is required"),
    }),
    onSubmit: async (values) => {
      setError("");
      try {
        const res = await fetch("/api/register", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(values),
        });

        if (!res.ok) throw new Error("Registration failed. Please try again.");

        navigate("/login");
      } catch (err: any) {
        setError(err.message);
      }
    },
  });

  return (
    <Grid container sx={{ minHeight: "100vh" }}>

    {/* Right section */}
      <Grid
        sx={{
          xs: 12,
          md: 6,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          bgcolor: "#EDEDF2",
        }}
      >
        <Paper
          elevation={3}
          sx={{ p:10, width: "100%", maxWidth: 480, bgcolor: "#EDEDF2" }}
        >
          <Typography variant="h4" fontWeight={700} mb={4} textAlign="center">
            Register
          </Typography>

          {error && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {error}
            </Alert>
          )}

          <Box component="form" onSubmit={formik.handleSubmit}>
            <Grid container spacing={2}>
              {[
                { name: "firstName", label: "First Name" },
                { name: "lastName", label: "Last Name" },
                { name: "companyName", label: "Company Name" },
                { name: "email", label: "Email", type: "email" },
                { name: "contactNumber", label: "Contact Number" },
              ].map((field) => (
                <Grid sx={{ xs: 12, sm: 6 }} key={field.name}>
                  <TextField
                    {...field}
                    fullWidth
                    value={formik.values[field.name]}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    error={
                      formik.touched[field.name] &&
                      Boolean(formik.errors[field.name])
                    }
                    helperText={
                      formik.touched[field.name] && formik.errors[field.name]
                    }
                  />
                </Grid>
              ))}

              <br />

              <Grid sx={{ xs: 12 }}>
                <TextField
                  select
                  label="Category of Endpoints"
                  name="category"
                  fullWidth
                  value={formik.values.category}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={formik.touched.category && Boolean(formik.errors.category)}
                  helperText={formik.touched.category && formik.errors.category}
                >
                  {categories.map((c) => (
                    <MenuItem key={c.value} value={c.value}>
                      {c.label}
                    </MenuItem>
                  ))}
                </TextField>
              </Grid>

              <Grid sx={{ xs: 12 }}>
                <TextField
                  label="Address"
                  name="address"
                  fullWidth
                  multiline
                  minRows={2}
                  value={formik.values.address}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={formik.touched.address && Boolean(formik.errors.address)}
                  helperText={formik.touched.address && formik.errors.address}
                />
              </Grid>

              <Grid sx={{ xs: 12 }} key="username">
                <TextField
                  label="Username"
                  name="username"
                  fullWidth
                  value={formik.values.username}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={formik.touched.username && Boolean(formik.errors.username)}
                  helperText={formik.touched.username && formik.errors.username}
                />
              </Grid>

              <Grid sx={{ xs: 12 }} key="password">
                <TextField
                  label="Password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  fullWidth
                  value={formik.values.password}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={formik.touched.password && Boolean(formik.errors.password)}
                  helperText={formik.touched.password && formik.errors.password}
                  InputProps={{
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton
                          onClick={() => setShowPassword((s) => !s)}
                        >
                          {showPassword ? <VisibilityOff /> : <Visibility />}
                        </IconButton>
                      </InputAdornment>
                    ),
                  }}
                />
              </Grid>
            </Grid>

            <Box sx={{ textAlign: "center", mt: 4 }}>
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
                        }}>
                  Register
                </Button>             
            </Box>

            <Typography textAlign="center" mt={3}>
              Already have an account?{" "}
              <Button variant="text" onClick={() => navigate("/login")}>
                Log In
              </Button>
            </Typography>
          </Box>
        </Paper>
      </Grid>

      {/* Left section */}
      <Grid
        sx={{
            display: "flex",
            flexDirection: "column", // stack items vertically
            alignItems: "center",    // horizontally center
            justifyContent: "flex-start",   
            xs: 12,
            md: 6,
            p: 13,
            gap: 4,
            background: {
                xs: "linear-gradient(135deg, #99baf4 15%, #c5baf2 85%)",
                md: "linear-gradient(270deg, #99baf4 15%, #c5baf2 75%)",
            },
            
        }}
      >
        <LoginLogo />
        <LoginImage />
        <Typography
          variant="h5"
          textAlign="center"
          fontWeight={400}
          fontFamily="'Montserrat', sans-serif"
        >
          Join the API community and start exploring!
        </Typography>
      </Grid>
    </Grid>
  );
};

export default RegisterPage;
