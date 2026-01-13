import React from "react";
import { Box, Button, Grid, Card, Typography, Stack } from "@mui/material";
import Paper from '@mui/material/Paper';
import Navbar from "../../components/Navbar";
import { CheckMarkIcon, DesignerIcon, DevIcon, LightningIcon, RectangleHome, SecurityLockIcon,DevOpsIcon,SupportIcon } from "../../assets/dashboardCardImages";
import Reviews from "../../components/Reviews";
import Footer from "../../components/Footer";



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



export const Homepage = () => {
  return (
    <Grid
      spacing={2}
    >
      <Box
        sx={{
        //backgroundColor: "#F5F5F5",
        background: "linear-gradient(135deg, #C5D8F3 20%, #EDEDF2 32%, #F3D5EE 58%, #C5BAF2 69%)",
        pb: 3,
        mx: "5",
        my: "5",
        minHeight: "100vh",
        overflow: "hidden",
         }}
    >
      {/* Gradient & Navbar + Hero  */}
      <Box
        sx={{
          //background: "linear-gradient(135deg, #C5D8F3 20%, #EDEDF2 32%, #F3D5EE 58%, #C5BAF2 69%)",
          minHeight: { xs: 'auto', md: 'auto' },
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
              color: "#333",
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

      {/* Features Section  */}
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
                background: "rgba(255, 255, 255, 0.4)", 
                backdropFilter: "blur(12px)",            
                WebkitBackdropFilter: "blur(12px)",       
                borderRadius: "20px",
                border: "1px solid rgba(255, 255, 255, 0.5)", 
                boxShadow: "0 8px 24px rgba(0, 0, 0, 0.15)", 
                p: 3,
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
                background: "rgba(255, 255, 255, 0.4)", 
                backdropFilter: "blur(12px)",            
                WebkitBackdropFilter: "blur(12px)",       
                borderRadius: "20px",
                border: "1px solid rgba(255, 255, 255, 0.5)", 
                boxShadow: "0 8px 24px rgba(0, 0, 0, 0.15)", 
                p: 3,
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
                background: "rgba(255, 255, 255, 0.4)", 
                backdropFilter: "blur(12px)",             
                WebkitBackdropFilter: "blur(12px)",      
                borderRadius: "20px",
                border: "1px solid rgba(255, 255, 255, 0.5)",
                boxShadow: "0 8px 24px rgba(0, 0, 0, 0.15)", 
                p: 3,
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
        width: "100%",
        maxWidth: 1200,
        mx: "auto",
        px: { xs: 2, sm: 4 },
        py: { xs: 4, md: 6 },
      }}
    >
      <Paper
        elevation={3}
        sx={{
          background: "rgba(255, 255, 255, 0.4)",
          backdropFilter: "blur(12px)",             
          WebkitBackdropFilter: "blur(12px)",                    
          border: "1px solid rgba(255, 255, 255, 0.5)", 
          boxShadow: "0 8px 24px rgba(0, 0, 0, 0.15)", 
          borderRadius: 3,
          p: { xs: 3, sm: 6 },
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-around",
          alignItems: "center",
          gap: { xs: 4, sm: 6, md: 10 },
        }}
      >
        {/* Advantage 1 */}
        <Stack spacing={1} sx={{ textAlign: "center", minWidth: 100, flex: "1 1 150px" }}>
          <Typography fontSize={{ xs: 20, sm: 28, md: 36 }} fontWeight={700} color="#333">
            99.9%
          </Typography>
          <Typography fontSize={{ xs: 12, sm: 16, md: 20 }} fontWeight={400} color="#333">
            Uptime
          </Typography>
        </Stack>

        {/* Advantage 2 */}
        <Stack spacing={1} sx={{ textAlign: "center", minWidth: 100, flex: "1 1 150px" }}>
          <Typography fontSize={{ xs: 20, sm: 28, md: 36 }} fontWeight={700} color="#333">
            &lt;100ms
          </Typography>
          <Typography fontSize={{ xs: 12, sm: 16, md: 20 }} fontWeight={400} color="#333">
            Response Time
          </Typography>
        </Stack>

        {/* Advantage 3 */}
        <Stack spacing={1} sx={{ textAlign: "center", minWidth: 100, flex: "1 1 150px" }}>
          <Typography fontSize={{ xs: 20, sm: 28, md: 36 }} fontWeight={700} color="#333">
            24/7
          </Typography>
          <Typography fontSize={{ xs: 12, sm: 16, md: 20 }} fontWeight={400} color="#333">
            Support
          </Typography>
        </Stack>

        {/* Advantage 4 */}
        <Stack spacing={1} sx={{ textAlign: "center", minWidth: 100, flex: "1 1 150px" }}>
          <Typography fontSize={{ xs: 20, sm: 28, md: 36 }} fontWeight={700} color="#333">
            100+
          </Typography>
          <Typography fontSize={{ xs: 12, sm: 16, md: 20 }} fontWeight={400} color="#333" >
            Endpoints
          </Typography>
        </Stack>
      </Paper>
    </Box>

    {/*{/* Full Potential Section */}
      <Box
        sx={{
          maxWidth: 1200,
          mx: "auto",
          px: { xs: 2, md: 4 },
          py: { xs: 5, md: 8 },
          position: "relative",
          borderRadius: "20px",
          overflow: "hidden",
          //background: "rgba(255, 255, 255, 0.15)", 
         // backdropFilter: "blur(20px)", 
         // WebkitBackdropFilter: "blur(20px)",
          //border: "1px solid rgba(255, 255, 255, 0.25)",
          //boxShadow: "0 8px 32px rgba(0, 0, 0, 0.1)", 
        }}
      >
        <Box
          sx={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            //background:"linear-gradient(135deg, rgba(255,255,255,0.25) 0%, rgba(255,255,255,0) 100%)",
            pointerEvents: "none",
          }}
        />

        {/* Title */}
        <Typography
          sx={{
            fontFamily: "'Montserrat', sans-serif",
            fontWeight: 600,
            fontSize: { xs: 22, md: 28 },
            textAlign: "center",
            color: "#000", 
            mb: { xs: 4, md: 6 },
            position: "relative", 
            zIndex: 1,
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
          sx={{ position: "relative", zIndex: 1 }}
        >
          {/* Feature Card */}
          {[
            {
              title: "Onboarding",
              desc: "Make Onboarding a Breeze with Developer-First Hubs",
            },
            {
              title: "Collaboration",
              desc: "Bridge the gap between teams with integrated version control.",
            },
            {
              title: "Governance",
              desc: "Develop with control, foster with purpose, discover with insight.",
            },
          ].map((item, index) => (
            <Box
              key={index}
              sx={{
                maxWidth: 330,
                px: 2,
                py: 3,
                borderRadius: "16px",
                background: "rgba(255, 255, 255, 0.2)",
                backdropFilter: "blur(10px)",
                WebkitBackdropFilter: "blur(10px)",
                border: "1px solid rgba(255, 255, 255, 0.3)",
                boxShadow: "0 4px 16px rgba(0,0,0,0.1)",
              }}
            >
              <RectangleHome />
              <Typography
                sx={{
                  fontFamily: "'Montserrat', sans-serif",
                  fontWeight: 600,
                  fontSize: 20,
                  textAlign: "center",
                  color: "#000",
                  mb: 1,
                }}
              >
                {item.title}
              </Typography>
              <Typography
                sx={{
                  fontFamily: "'Roboto', sans-serif",
                  fontWeight: 400,
                  fontSize: 15,
                  textAlign: "center",
                  color: "rgba(0,0,0,0.85)",
                }}
              >
                {item.desc}
              </Typography>
            </Box>
          ))}
        </Stack>
      </Box>


    {/*guides cards TODO: optimize the mobile view with padding*/}
    <Box sx={{
        maxWidth: 1200,
        mx: "auto",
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
                    background: "rgba(255, 255, 255, 0.4)",
                    backdropFilter: "blur(12px)",            
                    WebkitBackdropFilter: "blur(12px)",      
                    borderRadius: 2,
                    border: "1px solid rgba(255, 255, 255, 0.5)", 
                    boxShadow: "0 8px 24px rgba(0, 0, 0, 0.15)", 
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
                background: "rgba(255, 255, 255, 0.4)",  
                backdropFilter: "blur(12px)",            
                WebkitBackdropFilter: "blur(12px)",      
                borderRadius: 2,
                border: "1px solid rgba(255, 255, 255, 0.5)",
                boxShadow: "0 8px 24px rgba(0, 0, 0, 0.15)",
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
        maxWidth: "1200",
        mx: "auto",
        px: { xs: 2, md: 4 },
        py: { xs: 4, md: 6 },
        alignItems: "center",
        position: "center",
        justifyContent: "center"
        
      }}
    >
      <Grid container sx={{ maxWidth: "1200", mx: "auto", alignItems: "center" }} spacing={4}>
        {/* Left Text Section */}
        <Grid sx={{ xs: 12, md: 5 }}>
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
        <Grid sx={{ xs: 12, md: 7 }} >
          <Card
            sx={{
              background: "rgba(255, 255, 255, 0.4)",  
              backdropFilter: "blur(12px)",
              WebkitBackdropFilter: "blur(12px)",
              borderRadius: 2,
              border: "1px solid rgba(255,255,255,0.5)",
              p: { xs: 3, md: 5 },
              display: "grid",
              gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
              gap: 4,
              minHeight: { xs: 400, md: 320 },
              "& > div": {
                borderRight: { sm: "1px dashed #D1D5DB", xs: "none" },
                borderBottom: { xs: "1px dashed #D1D5DB", sm: "none" },
                p: 2,
              },
              
              "& > div:last-child, & > div:nth-last-of-type(2):nth-of-type(even)": {
                borderRight: "none",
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