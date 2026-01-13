import React, { useState, useEffect } from "react";
import { Box, Paper, Typography, Divider } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import SideBar from "../../components/SideBar"; 
import Footer from "../../components/Footer";
import Navbar from "../../components/Navbar";
import LinkChips from "../../components/ChipMobile";
import { fetchEndpointsByFormId } from "../../services/apiModules.services";
import Body from "../../components/Body";
import { useNavigate } from "react-router-dom";
import { RootState } from "../../store/configureStore";
import { Button } from "@mui/material";

export default function ApiDocs() {
  const dispatch = useDispatch();
  const endpointsList = useSelector((state: any) => state.apiModules?.endpointsList ?? []);
  const [selectedFormId, setSelectedFormId] = useState<number | null>(null);
  const [selectedEndpoint, setSelectedEndpoint] = useState<any>(null);
  const modulesList = useSelector((state: any) => state.apiModules?.modulesList ?? []);

   useEffect(() => {
    if (selectedFormId === null && modulesList.length > 0) {
      setSelectedFormId(modulesList[0].formId);
    }
  }, [modulesList, selectedFormId]);

  // fetch endpoints 
  useEffect(() => {
    if (selectedFormId !== null) {
      dispatch(fetchEndpointsByFormId(selectedFormId) as any);
      setSelectedEndpoint(null);
    }
  }, [selectedFormId, dispatch]);

  // pick first endpoint 
  useEffect(() => {
    if (endpointsList.length > 0 && !selectedEndpoint) {
      setSelectedEndpoint(endpointsList[0]);
    }
  }, [endpointsList, selectedEndpoint]);

  const navigate = useNavigate();
  const Role = useSelector((state: RootState) => state.auth.user?.role); 

  const endpointWithAttributes = selectedEndpoint;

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
        <SideBar onSelectModule={setSelectedFormId} />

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
          <Body selectedEndpoint={endpointWithAttributes} />
        </Box>

        {/* Desktop TOC */}
        <Box
          sx={{
            width: 240,
            bgcolor: "#f7f7fb",
            px: 1,
            py: 1,
            borderLeft: "1px solid #e5e7ef",
            display: { xs: "none", md: "block" },
            height: "100vh",
          }}
        >
          <Paper
            sx={{
              p: 1,
              background: "#f7f7fb",
              borderRadius: 2,
              boxShadow: 0,
            }}
          >
            {/* Add Section Button (only for admin) : doesnt work -- RESOLVED */}
            {Role === "admin" && (
              <Button
                fullWidth
                variant="contained"
                sx={{ mb: 2 }}
                onClick={() => navigate("/form")}
              >
                Add Section
              </Button>
            )}

            <Divider orientation="horizontal" />

            {endpointsList.map((ep: any) => (
              <Typography
                key={ep.endPointId}
                onClick={() => setSelectedEndpoint(ep)}
                sx={{
                  fontSize: 15,
                  color: "#222",
                  py: 1,
                  px: 1,
                  borderRadius: 1,
                  cursor: "pointer",
                  "&:hover": { background: "#f0f1fa" },
                }}
              >
                {ep.description || ep.url}
              </Typography>
            ))}
          </Paper>

        </Box>
      </Box>
      <Footer />
    </Box>
  );
}
