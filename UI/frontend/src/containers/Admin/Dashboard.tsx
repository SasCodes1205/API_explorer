import React from "react";
import { Grid, Box } from "@mui/material";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import AdminSideBar from "../../components/AdminSideMenu";
import AdminUsers from "../../components/AdminUsers";

export const Dashboard = () => {
  return (
    <Box
          sx={{
            background:
              "linear-gradient(135deg, #C5D8F3 20%, #EDEDF2 32%, #F3D5EE 58%, #C5BAF2 69%)",
            minHeight: "100vh",
          }}
        >
          <Navbar />
          <Box sx={{ display: "flex", minHeight: "100vh", bgcolor: "#f7f7fb" }}>
            <AdminSideBar />
    
            <Box
              component="main"
              sx={{
                background: "linear-gradient(135deg, #C5D8F3 20%, #EDEDF2 32%, #F3D5EE 58%, #C5BAF2 69%)",
                flex: 1,
                py: 1,
                px: { xs: 1, md: 1 },
                minWidth: 0,
                margin: "0 auto",
              }}
            >
              
              <AdminUsers/>
            </Box>
        </Box>
     </Box>
  );
};

export default Dashboard;
