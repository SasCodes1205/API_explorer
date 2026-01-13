import React, { useState } from "react";
import {
  Box,
  Card,
  CardContent,
  Avatar,
  Typography,
  IconButton,
  Grid,
} from "@mui/material";
import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";

interface Review {
  name: string;
  role: string;
  company: string;
  review: string;
  avatar: string;
}

const reviews: Review[] = [
  {
    name: "Scarlett Dragna",
    role: "Developer",
    company: "Green Fields Agriculture",
    review:
      "The Entution API has completely streamlined our operations. We can now track crop data in real-time, and integrating it with our existing tools was a breeze. It’s saved us countless hours of manual work.",
    avatar: "idk",
  },
  {
    name: "Fang Runin",
    role: "Technical Writer",
    company: "Sunrise Foods",
    review:
      "With Entution API, creating documentation has never been easier. The consistency and reliability of the API make it simple to write and maintain accurate guides for our team.",
    avatar: "lala",
  },
  {
    name: "Julian Santos",
    role: "Lead Engineer",
    company: "AgroTech Solutions",
    review:
      "The ability to integrate Entution API seamlessly into our workflows was a game-changer. It allowed us to automate tracking for both crops and livestock, reducing errors and improving efficiency.",
    avatar: "#hjkfekj",
  },
];

const Reviews: React.FC = () => {
  const [active, setActive] = useState(0);
  const max = reviews.length;

  const handlePrev = () =>
    setActive((prev) => (prev === 0 ? max - 1 : prev - 1));
  const handleNext = () =>
    setActive((prev) => (prev === max - 1 ? 0 : prev + 1));

  return (
    <Box
      sx={{
        maxWidth: 400,
        mx: "auto",
        p: 3,
        borderRadius: 3,
        boxShadow: 3,
        textAlign: "center",
      }}
    >
      <Card
        sx={{
          borderRadius: 3,
          boxShadow: "0 8px 24px rgba(0,0,0,0.12)",
          bgcolor: "rgba(255, 255, 255, 0.15)", // slightly more transparent for that frosted look
          backdropFilter: "blur(14px)",
          WebkitBackdropFilter: "blur(14px)",
          border: "1px solid rgba(255,255,255,0.25)",
          p: { xs: 3, md: 5 },
          transition: "all 0.3s ease",
          "&:hover": {
            boxShadow: "0 12px 32px rgba(0,0,0,0.18)",
            transform: "translateY(-3px)",
          },
        }}
      >
        <CardContent>
          {/* Avatar + Info */}
          <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", mb: 3 }}>
            <Avatar
              src={reviews[active].avatar}
              sx={{ width: 64, height: 64, mb: 1, border: "2px solid rgba(255,255,255,0.4)" }}
            />
            <Typography variant="subtitle1" fontWeight={700} color="#111">
              {reviews[active].name}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {reviews[active].role} – {reviews[active].company}
            </Typography>
          </Box>

          {/* Quote */}
          <Typography
            sx={{
              fontFamily: "'Roboto', sans-serif",
              fontWeight: 400,
              fontSize: 16,
              color: "#222",
              lineHeight: 1.6,
              fontStyle: "italic",
            }}
          >
            “{reviews[active].review}”
          </Typography>
        </CardContent>
      </Card>


      {/* Arrows */}
      <Grid container justifyContent="space-between" sx={{ mt: 2 }}>
        <Grid>
          <IconButton
            onClick={handlePrev}
            aria-label="previous"
            sx={{ color: "text.secondary" }}
          >
            <ArrowBackIosNewIcon />
          </IconButton>
        </Grid>
        <Grid>
          <IconButton
            onClick={handleNext}
            aria-label="next"
            sx={{ color: "text.secondary" }}
          >
            <ArrowForwardIosIcon />
          </IconButton>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Reviews;
