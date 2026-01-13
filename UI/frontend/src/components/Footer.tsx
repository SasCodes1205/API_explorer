import { Box, Grid, Typography, IconButton, Link, Stack } from "@mui/material";
import {
  FacebookIcon,
  GitHubIcon,
  LinkedInIcon,
  XIcon,
} from "../assets/dashboardCardImages";

function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        bgcolor: "#222",
        color: "#fff",
        py: { xs: 4, md: 6 },
        px: { xs: 2, md: 8 },
        mt: "auto",
      }}
    >
      <Grid container spacing={{ xs: 4, md: 8 }}>
        {/* COLUMN 1: Brand */}
        <Grid sx={{xs: 12, md: 4}}>
          <Stack spacing={3} alignItems={{ xs: "center", md: "flex-start" }}>
            <Typography
              sx={{
                fontSize: "20px",
                fontWeight: "bold",
                fontFamily: "'Montserrat', sans-serif",
              }}
            >
              Entuition API
            </Typography>
            <Typography
              sx={{
                fontSize: "13px",
                fontWeight: 400,
                color: "#EDEDF2",
                fontFamily: "'Roboto', sans-serif",
                textAlign: { xs: "center", md: "left" },
                maxWidth: 360,
              }}
            >
              Empowering developers with robust, secure, and scalable API
              solutions. Build the future of your applications with our
              comprehensive platform.
            </Typography>
            <Stack direction="row" spacing={2}>
              {[<XIcon />, <LinkedInIcon />, <FacebookIcon />, <GitHubIcon />].map(
                (icon, idx) => (
                  <IconButton
                    key={idx}
                    sx={{
                      color: "#fff",
                      transition: "0.3s",
                      "&:hover": { color: "#999" },
                    }}
                  >
                    {icon}
                  </IconButton>
                )
              )}
            </Stack>
          </Stack>
        </Grid>

        {/* COLUMN 2: Documentation */}
        <Grid sx={{xs: 12, md: 4}} >
          <Stack
            spacing={1.5}
            alignItems={{ xs: "center", md: "flex-start" }}
            textAlign={{ xs: "center", md: "left" }}
          >
            <Typography
              sx={{
                fontSize: "20px",
                fontWeight: "bold",
                fontFamily: "'Montserrat', sans-serif",
                mb: 1,
              }}
            >
              Documentation
            </Typography>
            {["Authentication", "Sales Order", "API Reference", "Code Examples"].map(
              (text) => (
                <Link
                  key={text}
                  href="#"
                  underline="hover"
                  color="#fff"
                  sx={{
                    fontSize: "14px",
                    transition: "0.3s",
                    "&:hover": { color: "#999" },
                  }}
                >
                  {text}
                </Link>
              )
            )}
          </Stack>
        </Grid>

        {/* COLUMN 3: Support */}
        <Grid sx={{xs: 12, md: 4}} >
          <Stack
            spacing={1.5}
            alignItems={{ xs: "center", md: "flex-start" }}
            textAlign={{ xs: "center", md: "left" }}
          >
            <Typography
              sx={{
                fontSize: "20px",
                fontWeight: "bold",
                fontFamily: "'Montserrat', sans-serif",
                mb: 1,
              }}
            >
              Support
            </Typography>
            {["Help Center", "Contact Us", "API Status", "Community"].map(
              (text) => (
                <Link
                  key={text}
                  href="#"
                  underline="hover"
                  color="#fff"
                  sx={{
                    fontSize: "14px",
                    transition: "0.3s",
                    "&:hover": { color: "#999" },
                  }}
                >
                  {text}
                </Link>
              )
            )}
          </Stack>
        </Grid>
      </Grid>

      {/* Bottom Bar */}
      <Box
        sx={{
          mt: 6,
          display: "flex",
          justifyContent: "space-between",
          flexDirection: { xs: "column", md: "row" },
          alignItems: { xs: "center", md: "center" },
          borderTop: "1px solid #444",
          pt: 3,
          gap: { xs: 2, md: 0 },
        }}
      >
        <Typography
          sx={{
            fontSize: "14px",
            fontFamily: "'Roboto', sans-serif",
            textAlign: "center",
          }}
        >
          © 2025 Entuition API. All rights reserved. Built with ♥ for developers.
        </Typography>
        <Stack direction="row" spacing={2}>
          {["Privacy Policy", "Terms of Service", "Cookie Policy"].map((item) => (
            <Link
              key={item}
              href="#"
              underline="hover"
              color="#EDEDF2"
              sx={{
                fontSize: "13px",
                transition: "0.3s",
                "&:hover": { color: "#999" },
              }}
            >
              {item}
            </Link>
          ))}
        </Stack>
      </Box>
    </Box>
  );
}

export default Footer;
