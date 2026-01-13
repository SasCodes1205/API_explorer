import React from "react";
import { Box} from "@mui/material";
import SideBar from "../../components/SideBar"; 
import Footer from "../../components/Footer";
import Navbar from "../../components/Navbar";
import {Paper} from "@mui/material";
import {Typography} from "@mui/material";
import LinkChips from "../../components/ChipMobile";
import { Divider } from "@mui/material";
import {Button} from '@mui/material';
import { useNavigate } from "react-router-dom";
import 'draft-js/dist/Draft.css';
import { useSelector } from "react-redux"; // if you’re pulling from redux
import { useState } from 'react';



const tocItems = [
  "Introduction",
  "Prerequisites",
  "Authentication",
  "First API Call",
  "Setting Up A Project",
  "Common Operations",
  "Error Handling",
  "Next Steps"
];


export default function AdminDocs({ children }) {
const [selectedFormId] = useState<number | null>(null);
const [ setSelectedEndpoint] = useState<any>(null);

// get ebnpoints list
const endpointsList = useSelector(
  (state: any) => state.apiModules?.endpointsList ?? []
);

    const navigate = useNavigate();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        navigate("/form"); 
    };


  return (
    <Box sx={{
          background: "linear-gradient(135deg, #C5D8F3 20%, #EDEDF2 32%, #F3D5EE 58%, #C5BAF2 69%)",
          minHeight: { xs: 'auto', md: 'auto' },         
        }}>
    <Navbar />
    <Box sx={{ display: "flex", minHeight: "100vh", bgcolor: "#f7f7fb" }}>
      {/* Side Menu */}
      <SideBar />

      {/* Main Content */}
      
      <Box
        component="main"
        sx={{
          flex: 1,
          py: 1,
          px: { xs: 1, md: 1 },
          minWidth: 0, 
          margin: "0 auto",
        }}
      > 
       <LinkChips
        selectedModule={selectedFormId}
        endpointsList={endpointsList}
        onSelectEndpoint={setSelectedEndpoint}
      />

      <Typography px={2} py={2} sx={{
        fontSize: '16px',
        fontWeight: 'bold',
        color: "#222",
        fontFamily: "'Montserrat', sans-serif",
        textAlign: "left"}}>
        <h1>API Endpoints</h1>
      </Typography>
      <Typography px={2} py={1} sx={{ fontSize: '14px', fontWeight: 'medium', color: "#222", fontFamily: "'Roboto', sans-serif", textAlign: "left"}}> 
        Explore our comprehensive collection of API endpoints designed to power your applications
      </Typography>

      <div style={{ maxWidth: 800, margin: 'auto', padding: 20 }}>
    </div>
      
    
      </Box>

      {/*  Right table of contents for desktop + footer  */}
       <Box
        sx={{
         
          width: 240,
          bgcolor: '#f7f7fb',
          px: 1,
          py: 1,
          borderLeft: '1px solid #e5e7ef',
          display: { xs: 'none', md: 'block' },
          height: '100vh',
        }}
      >
      
        <Paper sx={{
          p: 1,
          background: '#f7f7fb',
          borderRadius: 2,
          boxShadow: 0,
        }}>
          <Divider component="li" orientation="vertical" />
          {tocItems.map(section => (
              <Typography
                sx={{
                  fontSize: 15,
                  color: '#222',
                  py: 1,
                  px: 1,
                  borderRadius: 1,
                  cursor: 'pointer',
                  transition: 'background .2s',
                  "&:hover": { background: "#f0f1fa" },
                }}>
                {section}
              </Typography>
          ))}
        </Paper>
        <Box> <Button type="submit" onClick={handleSubmit}> Add Section </Button> </Box>
      </Box>
      
    </Box>
    <Footer /> 
    </Box>
  );
}
