import React from "react";
import { Box, Button, Grid, Card, CardContent, Divider, Typography, Stack } from "@mui/material";
import Paper from '@mui/material/Paper';
import Navbar from "../components/Navbar";
import { CheckMarkIcon, DesignerIcon, DevIcon, DottedLineHome, LightningIcon, RectangleHome, SecurityLockIcon,DevOpsIcon,SupportIcon } from "../assets/dashboardCardImages";
import Reviews from "../components/Reviews";
import Footer from "../components/Footer";

//roles for the users section
const roles = [
  {
    IconComponent: DevIcon,
    label: "Developers",
    desc: "Code, test, and document APIs directly from your IDE.",
    bgColor: "#99BFFF",
  },
  {
    IconComponent: DesignerIcon,
    label: "Designers",
    desc: "Ensure API interfaces are intuitive and user-friendly.",
    bgColor: "#C5BAF2",
  },
  {
    IconComponent: DevOpsIcon,
    label: "DevOps Teams",
    desc: "Streamline deployment pipelines with API-first practices.",
    bgColor: "#E2B3E6",
  },
  {
    IconComponent: SupportIcon,
    label: "Support Teams",
    desc: "Access detailed API insights to resolve issues faster.",
    bgColor: "#ACD2EC",
  },
];


{/* TODO: make sure text styling is consistent throughout the page aaand the padding and stylings for components too! */}
export const Homepage = () => {
  return (
    <Grid
      spacing={2}
    >
      <Box
        sx={{
        backgroundColor: "#F5F5F5",
        pb: 6,
        minHeight: "100vh",
        overflow: "hidden",
         }}
    >
      {/* Gradient & Navbar + Hero  TODO: fix the sizing issues of the gradient section*/}
      <Box
        sx={{
          background: "linear-gradient(135deg, #99baf4 15%, #f3d5ee 34%, #f5f5f5 70%, #c5baf2 85%)",
          minHeight: { xs: 'auto', md: '100vh' },
          pb: 8,
          px: { xs: 2, md: 4 },
          py: { xs: 4, md: 6 },
        }}
      >
        {/* Navbar*/}
        <Navbar />
        {/* Hero Section */}
        <Box
          sx={{
            pt: { xs: 4, md: 10 },
            px: { xs: 2, md: 0 },
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
          }}
        >
          {/* Main headline */}
          <Typography
            sx={{
              fontFamily: "'Montserrat', sans-serif",
              fontWeight: 900,
              fontSize: { xs: 28, md: 40 },
              color: "#000",
              maxWidth: 857,
              mb: 2,
            }}
          >
            Supercharge Your Success <br /> with Smarter APIs
          </Typography>
          {/* Subheading */}
          <Typography
            sx={{
              fontFamily: "'Roboto', sans-serif",
              fontWeight: 300,
              fontSize: { xs: 14, md: 16 },
              lineHeight: "1.5",
              color: "#000",
              maxWidth: 857,
              mb: 4,
              px: { xs: 2, md: 0 },
            }}
          >
            Powerful, secure, and developer-friendly APIs to accelerate your
            development process.  <br /> Get started in minutes with our comprehensive
            documentation.
          </Typography>
          {/* Quick Start Button */}
          <Button
            variant="contained"
            className="quick-start-button"
            sx={{
              backgroundColor: "#141414",
              borderRadius: 2,
              width: { xs: 150, md: 197 },
              height: { xs: 50, md: 66 },
              fontWeight: 300,
              fontSize: { xs: 14, md: 16 },
              textTransform: "none",
            }}
          >
            Quick Start
          </Button>
</Box>
      </Box>

      {/* Features Section  TODO: responsive? yes. but theres some issues with padding and alignment*/}
      <Box sx={{
        position: "relative",
        width: "100%",
        maxWidth: 1200,         
        mx: "auto",                  
        px: { xs: 2, md: 4 },
        py: { xs: 4, md: 6 },          
      }}>
      <Grid
        container
        spacing={10}
        justifyContent="center"
        alignItems="center"
        display="flex"  
      >
        {/* Feature 1 : secure auth*/}
        <Grid size={{ xs: 12, md: 4 }} >
          <Box sx={{ position: "relative", width: "100%", height: 300 }}>
            {/* Card background */}
            <Paper 
              elevation={4}
              sx={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
                bgcolor: "#fff",
                borderRadius: 2,
                boxShadow: "0px 7px 29px 0px rgba(100,100,111,0.2)",
              }}
            >
            {/* Gradient icon background */}
            <Box
              sx={{
                position: "absolute",
                top: 32,
                left: 32,
                width: 69.5,
                height: 69.3,
                borderRadius: 5,
                background:
                  "linear-gradient(-29.38deg, #c5baf2 57%, #ededf2 95%)",
                boxShadow: "0px 4px 4px 0px rgba(0,0,0,0.25)",
              }}
            >
            {/* Security lock icon */}
            <Box
            sx={{
              position: "absolute",
              top: 10,
              left: 10,
              width: 30,
              height: 30,
            }}>
              <SecurityLockIcon></SecurityLockIcon>
            </Box> </Box>
            {/* Title */}
            <Typography
              sx={{
                position: "absolute",
                top: 133,
                left: 10,
                color: "#000",
                fontFamily: "'Montserrat', sans-serif",
                fontWeight: 600,
                fontSize: 20,
                textAlign: "center",
                width: 260,
              }}
            >
              Secure Authentication
            </Typography>
            {/* Description */}
            <Typography
              sx={{
                position: "absolute",
                top: 189,
                left: 32,
                color: "#55555b",
                fontFamily: "'Roboto', sans-serif",
                fontWeight: 300,
                fontSize: 16,
                textAlign: "left",
                width: 300,
              }}
            >
              Enterprise-grade JWT-based authentication system ensuring your data remains protected with industry-standard security protocols.
            </Typography>
            </Paper>
          </Box>
        </Grid>
        {/* Feature 2 : RESTful Design */}
        <Grid size={{ xs: 12, md: 4 }} >
          <Box sx={{ position: "relative", width: "100%", height: 300 }}>
            {/* Card background */}
            <Paper 
              elevation={4}
              sx={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
                bgcolor: "#fff",
                borderRadius: 2,
                boxShadow: "0px 7px 29px 0px rgba(100,100,111,0.2)",
              }}
            >
            {/* Gradient icon background */}
            <Box
              sx={{
                position: "absolute",
                top: 32,
                left: 32,
                width: 69.5,
                height: 69.3,
                borderRadius: 5,
                background:
                  "linear-gradient(-29.38deg, #F3D5EE 57%, #EDEDF2 95%)",
                boxShadow: "0px 4px 4px 0px rgba(0,0,0,0.25)",
              }}
            >
            {/* Security lock icon */}
            <Box
            sx={{
              position: "absolute",
              top: 10,
              left: 10,
              width: 30,
              height: 30,
            }}>
              <CheckMarkIcon></CheckMarkIcon>
            </Box> </Box>
            {/* Title */}
            <Typography
              sx={{
                position: "absolute",
                top: 133,
                left: -15,
                color: "#000",
                fontFamily: "'Montserrat', sans-serif",
                fontWeight: 600,
                fontSize: 20,
                textAlign: "center",
                width: 260,
              }}
            >
              RESTful Design
            </Typography>
            {/* Description */}
            <Typography
              sx={{
                position: "absolute",
                top: 189,
                left: 32,
                color: "#55555b",
                fontFamily: "'Roboto', sans-serif",
                fontWeight: 300,
                fontSize: 16,
                textAlign: "left",
                width: 300,
              }}
            >
              Clean, intuitive REST API architecture with predictable endpoints, comprehensive JSON responses, and standardized HTTP methods.
            </Typography>
            </Paper>
          </Box>
        </Grid>
        {/* Feature 3 : Lightning Fast */}
        <Grid size={{ xs: 12, md: 4 }} >
          <Box sx={{ position: "relative", width: "100%", height: 300 }}>
            {/* Card background */}
            <Paper 
              elevation={4}
              sx={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
                bgcolor: "#fff",
                borderRadius: 2,
                boxShadow: "0px 7px 29px 0px rgba(100,100,111,0.2)",
              }}
            >
            {/* Gradient icon background */}
            <Box
              sx={{
                position: "absolute",
                top: 32,
                left: 32,
                width: 69.5,
                height: 69.3,
                borderRadius: 5,
                background:
                  "linear-gradient(-29.38deg, #99BAF4 57%, #EDEDF2 95%)",
                boxShadow: "0px 4px 4px 0px rgba(0,0,0,0.25)",
              }}
            >
            {/* Security lock icon */}
            <Box
            sx={{
              position: "absolute",
              top: 10,
              left: 10,
              width: 30,
              height: 30,
            }}>
              <LightningIcon></LightningIcon>
            </Box> </Box>
            {/* Title */}
            <Typography
              sx={{
                position: "absolute",
                top: 133,
                left: -15,
                color: "#000",
                fontFamily: "'Montserrat', sans-serif",
                fontWeight: 600,
                fontSize: 20,
                textAlign: "center",
                width: 260,
              }}
            >
              Lightning Fast
            </Typography>
            {/* Description */}
            <Typography
              sx={{
                position: "absolute",
                top: 189,
                left: 32,
                color: "#55555b",
                fontFamily: "'Roboto', sans-serif",
                fontWeight: 300,
                fontSize: 16,
                textAlign: "left",
                width: 300,
              }}
            >
              High-performance endpoints optimized for speed and reliability, with global CDN support and 99.9% uptime guarantee.
            </Typography>
            </Paper>
          </Box>
        </Grid>
</Grid>
      </Box>

      {/* advantages box TODO: responsive but there's some issues with the size */}
      <Box
      sx={{
        minHeight: { xs: 180, md: 200 },
        minWidth: { xs: 500, md: 400 },
        maxWidth: 1200,
        mx: 'auto',
        px: { xs: 2, sm: 2, md: 4 },
        py: { xs: 4, sm: 4, md: 6 },
        transformOrigin: "top center",
        transform: {
          xs: "scale(0.7)",  
          sm: "scale(0.85)", 
          md: "scale(1)",   
        },
      }}
    >
      <Paper
        elevation={3}
        sx={{
          bgcolor: '#222222',
          p: { xs: 3, sm: 6, md: 6 },
          minHeight: { xs: 180, md: 200 },
          minWidth: { xs: 400, md: 400 },
          display: 'flex',
          flexDirection: 'row',
          justifyContent: 'space-around',
          alignItems: 'center',
          gap: { xs: 3, sm: 5 },
          borderRadius: 2,
        }}
      >
        <Stack 
          direction={{ xs: 'row', sm: 'row' }}
          spacing={{ xs: 4, sm: 15 }}
          alignItems="center"
          justifyContent="space-around"
          >
        {/* Advantage item 1 */}
        <Stack spacing={1} sx={{ textAlign: 'center' }}>
          <Typography 
          fontSize={{ xs: 18, sm: 28, md: 36 }} 
          variant="h4" 
          fontWeight={700} 
          color="#fff" 
          lineHeight={1}>
            99.9%
          </Typography>
          <Typography fontSize={{ xs: 12, sm: 16, md: 20 }} variant="h6" fontWeight={400} color="#fff">
            Uptime
          </Typography>
        </Stack>
        {/* advantage 2 */}
        <Stack spacing={1} sx={{ textAlign: 'center' }}>
          <Typography fontSize={{ xs: 18, sm: 28, md: 36 }} variant="h4" fontWeight={700} color="#fff" lineHeight={1}>
            &lt;100ms
          </Typography>
          <Typography fontSize={{ xs: 12, sm: 16, md: 20 }} variant="h6" fontWeight={400} color="#fff">
            Response Time
          </Typography>
        </Stack>
        {/* advantage 3 */}
        <Stack spacing={1} sx={{ textAlign: 'center' }}>
          <Typography fontSize={{ xs: 18, sm: 28, md: 36 }} variant="h4" fontWeight={700} color="#fff" lineHeight={1}>
            24/7
          </Typography>
          <Typography fontSize={{ xs: 12, sm: 16, md: 20 }} variant="h6" fontWeight={400} color="#fff">
            Support
          </Typography>
        </Stack>
        {/* advantage 4 */}
        <Stack spacing={1} sx={{ textAlign: 'center' }}>
          <Typography fontSize={{ xs: 18, sm: 28, md: 36 }} variant="h4" fontWeight={700} color="#fff" lineHeight={1}>
            100+
          </Typography>
          <Typography fontSize={{ xs: 12, sm: 16, md: 20 }} variant="h6" fontWeight={400} color="#fff">
            Endpoints
          </Typography>
        </Stack>
        </Stack>
      </Paper>
    </Box>

    {/* full potential section TODO: more edits and make it responsive, also make sure the gradient lines are centered*/}
   <Box
      sx={{
        maxWidth: 1200,
        mx: "auto",
        px: { xs: 2, md: 4 },
        py: { xs: 5, md: 8 },
        background: "#F4F4F7",
      }}
    >
      {/* Title */}
      <Typography
        sx={{
          fontFamily: "'Montserrat', sans-serif",
          fontWeight: 600,
          fontSize: { xs: 22, md: 28 },
          textAlign: "center",
          color: "#222",
          mb: { xs: 4, md: 6 },
        }}
      >
        Unlock the Full Potential of APIs with Ease
      </Typography>

      {/* Features */}
      <Stack
        direction={{ xs: "column", md: "row" }}
        spacing={{ xs: 5, md: 0 }}
        justifyContent="space-between"
        alignItems="center"
      >
        {/* Onboarding */}
        <Box sx={{ maxWidth: 330, px: 2 }}>
          <RectangleHome />
          <Typography
            sx={{
              fontFamily: "'Montserrat', sans-serif",
              fontWeight: 600,
              fontSize: 20,
              textAlign: "center",
              color: "#222",
              mb: 1,
            }}
          >
            Onboarding
          </Typography>
          <Typography
            sx={{
              fontFamily: "'Roboto', sans-serif",
              fontWeight: 400,
              fontSize: 15,
              textAlign: "center",
              color: "#666",
            }}
          >
            Make Onboarding a Breeze with <br /> Developer-First Hubs
          </Typography>
        </Box>

        {/* Collaboration */}
        <Box sx={{ maxWidth: 330, px: 2 }}>
          <RectangleHome/>
          <Typography
            sx={{
              fontFamily: "'Montserrat', sans-serif",
              fontWeight: 600,
              fontSize: 20,
              textAlign: "center",
              color: "#222",
              mb: 1,
            }}
          >
            Collaboration
          </Typography>
          <Typography
            sx={{
              fontFamily: "'Roboto', sans-serif",
              fontWeight: 400,
              fontSize: 15,
              textAlign: "center",
              color: "#666",
            }}
          >
            Bridge the gap between teams with integrated version control.
          </Typography>
        </Box>

        {/* Governance */}
        <Box sx={{ maxWidth: 330, px: 2 }}>
          <RectangleHome />
          <Typography
            sx={{
              fontFamily: "'Montserrat', sans-serif",
              fontWeight: 600,
              fontSize: 20,
              textAlign: "center",
              color: "#222",
              mb: 1,
            }}
          >
            Governance
          </Typography>
          <Typography
            sx={{
              fontFamily: "'Roboto', sans-serif",
              fontWeight: 400,
              fontSize: 15,
              textAlign: "center",
              color: "#666",
            }}
          >
            Develop with control, foster with <br />purpose, discover with insight.
          </Typography>
        </Box>
      </Stack>
    </Box>

    {/*guides cards TODO: optimize the mobile view with padding*/}
    <Box sx={{
        maxWidth: 1200,
        mx: "auto",
        background: "#F4F4F7",
        position: "relative",
        width: "100%",                   
        px: { xs: 2, md: 4 },
        py: { xs: 4, md: 6 },
      }}>
            <Grid container spacing={6}>
                {/* Card1 */}
                <Grid size={{ xs: 12, sm: 6, md: 6 }} >
                <Paper
                    sx={{
                    minWidth: 400,
                    minHeight: 250,
                    background: "linear-gradient(135deg, #C5D8F3 25%, #C5BAF2 56%, #EDEDF2 100%)",
                    borderRadius: 2,
                    boxShadow: 3,
                    overflow: "visible",
                    }}
                >
                    <Stack
                    sx={{
                        paddingY: 3, // 30px vertical
                        paddingX: 2.5, // 25px horizontal (2.5 * 8px spacing unit)
                        gap: 5.625, // 45px gap (5.625 * 8px)
                        alignItems: "flex-start", // left aligned
                    }}
                    >
                    <Typography
                        sx={{
                        fontFamily: "'Montserrat', sans-serif",
                        fontWeight: 700,
                        fontSize: 20,
                        color: "#000",
                        textAlign: "left",
                        }}
                    >
                        Getting Started Guide
                    </Typography>

                    <Typography
                        sx={{
                        fontFamily: "'Roboto', sans-serif",
                        fontWeight: 400,
                        fontSize: 16,
                        color: "#000",
                        textAlign: "left",
                        }}
                    >
                        New to our API? Start with our comprehensive getting started guide to begin integrating in minutes.
                    </Typography>

                    <Button
                        variant="text"
                        sx={{
                        padding: 0,
                        textTransform: "none",
                        fontFamily: "'Montserrat', sans-serif",
                        fontWeight: 600,
                        fontSize: 16,
                        color: "black", 
                        alignSelf: "flex-start",
                        boxShadow: "none",
                        "&:hover": {
                            backgroundColor: "transparent",
                            textDecoration: "underline",
                            boxShadow: "none",
                        },
                        }}
                    >
                        Start Building
                    </Button>
                    </Stack>
                </Paper>
                </Grid>
             {/*card2 */}
             <Grid size={{ xs: 12, sm: 6, md: 6 }} >
             <Paper
                    sx={{
                    minWidth: 400,
                    minHeight: 250,
                    background: "linear-gradient(63deg, #F3D5EE 25%, #EABEE3 58%, #EDEDF2 100%)",
                    borderRadius: 2,
                    boxShadow: 3,
                    overflow: "visible",
                    }}
                >
                    <Stack
                    sx={{
                        paddingY: 3, 
                        paddingX: 2.5, 
                        gap: 5.625, 
                        alignItems: "flex-start",
                    }}
                    >
                    <Typography
                        sx={{
                        fontFamily: "'Montserrat', sans-serif",
                        fontWeight: 700,
                        fontSize: 20,
                        color: "#000",
                        textAlign: "left",
                        }}
                    >
                        Need Help?
                    </Typography>

                    <Typography
                        sx={{
                        fontFamily: "'Roboto', sans-serif",
                        fontWeight: 400,
                        fontSize: 16,
                        color: "#000",
                        textAlign: "left",
                        }}
                    >
                        Our support team is available 24/7 to help you with integration questions and technical support.
                    </Typography>

                    <Button
                        variant="text"
                        sx={{
                        padding: 0,
                        textTransform: "none",
                        fontFamily: "'Montserrat', sans-serif",
                        fontWeight: 600,
                        fontSize: 16,
                        color: "black", // primary color default
                        alignSelf: "flex-start",
                        boxShadow: "none",
                        "&:hover": {
                            backgroundColor: "transparent",
                            textDecoration: "underline",
                            boxShadow: "none",
                        },
                        }}
                    >
                        Contact Support 
                    </Button>
                    </Stack>
                </Paper>
                </Grid>
 
          
        </Grid>

    </Box>
    
    {/* types of users section */}
    <Box
      sx={{
        backgroundColor: "#F4F4F7",
        py: { xs: 5, md: 8 },
        px: { xs: 2, md: 4 },
      }}
    >
      <Grid container sx={{ maxWidth: 1200, mx: "auto", alignItems: "center" }} spacing={4}>
        {/* Left Text Section */}
        <Grid size={{ xs: 12, md: 5 }}>
          <Box sx={{ pr: { md: 6 }, mb: { xs: 4, md: 0 } }}>
            <Typography
              sx={{
                fontFamily: "'Montserrat', sans-serif",
                fontWeight: 600,
                fontSize: { xs: 22, md: 28 },
                color: "#222",
                mb: 2,
                lineHeight: 1.2,
              }}
            >
              Your Ecosystem,<br />
              Elevated
            </Typography>
            <Typography
              sx={{
                fontFamily: "'Roboto', sans-serif",
                fontWeight: 400,
                fontSize: 16,
                color: "#222",
                lineHeight: 1.5,
              }}
            >
              Work smarter with a single workflow for your team’s docs and code.
            </Typography>
          </Box>
        </Grid>

        {/* Right User Cards Section */}
        <Grid size={{ xs: 12, md: 7 }} >
          <Card
            sx={{
              backgroundColor: "#F7F7FA",
              borderRadius: 2,
              p: { xs: 3, md: 5 },
              display: "grid",
              gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
              gap: 4,
              minHeight: { xs: 400, md: 320 },
              "& > div": {
                borderRight: { sm: "1px dashed #D1D5DB", xs: "none" },
                borderBottom: { xs: "1px dashed #D1D5DB", sm: "none" },
                paddingLeft: 0,
              },
              "& > div:nth-of-type(2), & > div:nth-of-type(4)": {
                borderRight: "none",
              },
              "& > div:nth-of-type(3), & > div:nth-of-type(4)": {
                borderBottom: "none",
              },
            }}
          >
            {roles.map(({ IconComponent, label, desc, bgColor }) => (
              <Box key={label} sx={{ display: "flex", alignItems: "flex-start", gap: 2 }}>
                
                  <IconComponent/>
                
                <Box>
                  <Typography
                    sx={{
                      fontFamily: "'Montserrat', sans-serif",
                      fontWeight: 600,
                      fontSize: 17,
                      color: "#222",
                      mb: 0.5,
                    }}
                  >
                    {label}
                  </Typography>
                  <Typography
                    sx={{
                      fontFamily: "'Roboto', sans-serif",
                      fontWeight: 400,
                      fontSize: 14,
                      color: "#666",
                    }}
                  >
                    {desc}
                  </Typography>
                </Box>
              </Box>
            ))}
          </Card>
        </Grid>
      </Grid>
    </Box>

    {/*black box  TODO: size issues its a bit too small imo width wise*/}
    <Box
          sx={{
            maxWidth: 1200,
            mx: "auto",
            px: { xs: 2, md: 4 },
            py: { xs: 4, md: 6 },
            minHeight: { xs: 180, md: 200 },
            // Use fixed width or maxWidth with responsive scaling
            width: { xs: "100%", sm: 500, md: "auto" },
            transformOrigin: "top center",
            transform: {
              xs: "scale(0.7)",
              sm: "scale(0.85)",
              md: "scale(1)",
            },
            display: "flex",
            justifyContent: "center",
          }}
        >
          <Card
            elevation={3}
            sx={{
              bgcolor: "#222222",
              borderRadius: 2,
              p: { xs: 3, sm: 5, md: 6 },
              minHeight: { xs: 180, md: 100 },
              width: "100%",
              maxWidth: 700,
              display: "flex",
              flexDirection: { xs: "column", sm: "row" },
              justifyContent: "space-between",
              alignItems: { xs: "flex-start", sm: "center" },
              gap: { xs: 3, sm: 4 },
              color: "white",
              textAlign: { xs: "center", sm: "left" },
            }}
          >
            <Stack spacing={1} sx={{ flex: 1 }}>
              <Typography
                variant="h5"
                sx={{
                  fontFamily: "'Montserrat', sans-serif",
                  fontWeight: 600,
                  fontSize: { xs: 20, md: 24 },
                  lineHeight: 1.2,
                }}
              >
                Let’s redefine connectivity with APIs, together.
              </Typography>
              
            </Stack>
            <Button
              className="journey-button"
              variant="contained"
              sx={{
                bgcolor: "#141414",
                borderRadius: 2,
                width: { xs: 150, md: 197 },
                height: { xs: 50, md: 66 },
                fontWeight: 300,
                fontSize: { xs: 14, md: 16 },
                textTransform: "none",
                "&:hover": {
                  bgcolor: "#79A1E6",
                },
              }}
            >
              Start Your Journey
            </Button>
          </Card>
        </Box>

      {/* reviews section TODO: padding*/}
        <Box sx={{
            maxWidth: 1200,
            mx: "auto",
            px: { xs: 2, md: 2 },
            py: { xs: 2, md: 2 },
            minHeight: { xs: 50, md: 50 },
            width: { xs: "100%", sm: 500, md: "auto" },
            transformOrigin: "top left",
            transform: {
              xs: "scale(0.7)",
              sm: "scale(0.85)",
              md: "scale(1)",
            },
            display: "flex",
            justifyContent: "left",
          }}>
    <Typography
      textAlign="left"
      sx={{
        fontFamily: "'Montserrat', sans-serif",
        fontWeight: 600,
        fontSize: { xs: 22, md: 28 },
        color: "#222",
        lineHeight: 1.2,
        mb: 1,
      }}
    >
      Our Stories
    </Typography>
  </Box >
  <Reviews />
</Box>

<Footer />
    </Grid>




  );
};