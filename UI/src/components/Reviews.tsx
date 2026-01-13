import React, { useState } from "react";
import { Box, Card, CardContent, Avatar, Typography, IconButton, Grid } from "@mui/material";
import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";


interface reviews {
  name: string;
  role: string;
  company: string;
  quote: string;
  avatar: string;
}

const reviews = [
  {
    name: "Scarlett Dragna",
    role: "Developer",
    company:"Green Fields Agriculture",
    review: "The Entution API has completely streamlined our operations. We can now track crop data in real-time, and integrating it with our existing tools was a breeze. It’s saved us countless hours of manual work. ",
    avatar: "idk", //import from images.tsx svgs
  },
  {
    name: "Fang Runin",
    role: "Technical Writer",
    company:"Sunrise Foods",
    review: "With Entution API, creating documentation has never been easier. The consistency and reliability of the API make it simple to write and maintain accurate guides for our team.",
    avatar: "lala",
  },
  {
    name: "Julian Santos",
    role: "Lead Engineer",
    company:"AgroTech Solutions",
    review: "The ability to integrate Entution API seamlessly into our workflows was a game-changer. It allowed us to automate tracking for both crops and livestock, reducing errors and improving efficiency",
    avatar: "#hjkfekj",
  },
 
];

const Reviews: React.FC = () => {
  const [active, setActive] = useState(0);
  const max = reviews.length;

  const handlePrev = () => setActive((prev) => (prev === 0 ? max - 1 : prev - 1));
  const handleNext = () => setActive((prev) => (prev === max - 1 ? 0 : prev + 1));

  return (
    //main grid
    
    <Grid sx={{ maxWidth: 300, mx: "auto", p: 1,  pt: 3, pb: 2, bgcolor: "background.paper", borderRadius: 3, boxShadow: 3 }}>
      
      <Grid container spacing={2} alignItems="center" justifyContent="center">
        {/*content */}
        <Grid>
          
          <Card sx={{ Width: 200, height:300, borderRadius: 2, boxShadow: "none" }}>
            <CardContent>
              <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
                <Avatar src={reviews[active].avatar as string} sx={{ width: 56, height: 56, mr: 1 }} />
                <Box>
                  <Typography variant="subtitle1" fontWeight={700}>
                    {reviews[active].name}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {reviews[active].role} – {reviews[active].company}
                  </Typography>
                </Box>
              </Box>
              <Typography sx={{
                fontFamily: "'Roboto', sans-serif",
                fontWeight: 400,
                fontSize: 16,
                color: "#222",
                lineHeight: 1.5,
                fontStyle: "italic",
              }}>"{reviews[active].review}"</Typography>
            </CardContent>
          </Card>
        </Grid>
        {/*arrow left */}
        <Grid>
          <IconButton onClick={handlePrev} aria-label="previous">
            <ArrowBackIosNewIcon />
          </IconButton>
        </Grid>
        {/*arrow right */}
        <Grid>
          <IconButton onClick={handleNext} aria-label="next">
            <ArrowForwardIosIcon />
          </IconButton>
        </Grid>
      </Grid>
    </Grid>
  );
};

export default Reviews;
