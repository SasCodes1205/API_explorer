import React, { useEffect, useState, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { apiModulesActions } from "../actions/apiModules.actions";
import { apiModulesServicesActions } from "../services";
import {
  Box,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Chip,
  Select,
  MenuItem,
  Grid,
  Card,
  CardContent,
  Avatar,
  FormControl,
  InputLabel,
  TextField,
  CircularProgress,
} from "@mui/material";
import { GridView } from "@mui/icons-material";
import HttpIcon from "@mui/icons-material/Http";
import PlaylistAddCheckIcon from "@mui/icons-material/PlaylistAddCheck";

// Interfaces 
interface EndpointAttribute {
  AttributeId: number;
  AttributeName: string;
  DataType: string;
  IsRequired: string;
}

interface EndpointDto {
  EndPointId: number;
  FormId: number;
  FormName: string;
  Method: string;
  Version: number;
  Url: string;
  Description: string;
  Body?: string;
  Attributes: EndpointAttribute[];
}

const AdminEndpoints = () => {
  const dispatch = useDispatch()<any>;

  const { endpointsList, loading } = useSelector((state: any) => state.apiModules);

  // Filters
  const [formFilter, setFormFilter] = useState<string>("All");
  const [typeFilter, setTypeFilter] = useState<string>("All");
  const [sortOption, setSortOption] = useState<string>("IdAsc");
  const [searchQuery, setSearchQuery] = useState<string>("");

 
  useEffect(() => {
    dispatch(apiModulesServicesActions.fetchAllEndpoints() as any);
  }, [dispatch]);

  // Dynamic Filters
  const formIds = useMemo(() => 
    Array.from(new Set(endpointsList.map((ep: EndpointDto) => ep.FormId))), 
  [endpointsList]);

  const types = useMemo(() => 
    Array.from(new Set(endpointsList.map((ep: EndpointDto) => ep.Method))), 
  [endpointsList]);

  // Filtering & Sorting Logic
  const filteredAndSortedEndpoints = useMemo(() => {
    let data = [...endpointsList];

    if (formFilter !== "All") {
      data = data.filter((ep) => String(ep.FormId) === formFilter);
    }
    if (typeFilter !== "All") {
      data = data.filter((ep) => ep.Method === typeFilter);
    }
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      data = data.filter(
        (ep) =>
          ep.FormName.toLowerCase().includes(query) ||
          ep.Description?.toLowerCase().includes(query)
      );
    }

    if (sortOption === "IdAsc") {
      data = data.sort((a, b) => a.EndPointId - b.EndPointId);
    } else if (sortOption === "IdDesc") {
      data = data.sort((a, b) => b.EndPointId - a.EndPointId);
    } else if (sortOption === "A-Z") {
      data = data.sort((a, b) => a.FormName.localeCompare(b.FormName));
    }

    return data;
  }, [endpointsList, formFilter, typeFilter, sortOption, searchQuery]);

  // dashboard graph
  const totalEndpoints = endpointsList.length;
  const getEndpointsCount = endpointsList.filter((e: any) => e.Method === "GET").length;
  const postEndpointsCount = endpointsList.filter((e: any) => e.Method === "POST").length;

  //consistent frosted glass styling for uis
  const glassStyle = {
    borderRadius: 3,
    boxShadow: "0 8px 32px rgba(31, 38, 135, 0.15)",
    backdropFilter: "blur(12px)",
    WebkitBackdropFilter: "blur(12px)",
    background: "rgba(255, 255, 255, 0.4)",
    border: "1px solid rgba(255, 255, 255, 0.2)",
  };

  if (loading && endpointsList.length === 0) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", mt: 10 }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box sx={{ p: { xs: 2, md: 3 }, minHeight: "100vh", background: "linear-gradient(135deg, #C5D8F3 0%, #F3D5EE 100%)" }}>
      

      {/* Stats Section */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {[
          { label: "Total Endpoints", value: totalEndpoints, icon: <GridView color="primary" />, bg: "rgba(227,231,255,0.7)" },
          { label: "GET Requests", value: getEndpointsCount, icon: <HttpIcon color="success" />, bg: "rgba(230,247,236,0.7)" },
          { label: "POST Requests", value: postEndpointsCount, icon: <PlaylistAddCheckIcon color="warning" />, bg: "rgba(255,244,229,0.7)" },
        ].map((stat, index) => (
          <Grid sx={{xs:12, md:4, sm:6}} >
            <Card sx={glassStyle}>
              <CardContent sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <Box>
                  <Typography variant="body2" color="text.secondary">{stat.label}</Typography>
                  <Typography variant="h4" fontWeight="bold">{stat.value}</Typography>
                </Box>
                <Avatar sx={{ bgcolor: stat.bg, width: 56, height: 56 }}>{stat.icon}</Avatar>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Filter Bar */}
      <Box sx={{ display: "flex", gap: 2, mb: 3, flexWrap: "wrap", p: 2, ...glassStyle }}>
        <TextField
          size="small"
          label="Search by Name or Description"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          sx={{ flexGrow: 1, minWidth: 250 }}
        />

        <FormControl size="small" sx={{ minWidth: 150 }}>
          <InputLabel>Form ID</InputLabel>
          <Select value={formFilter} label="Form ID" onChange={(e) => setFormFilter(e.target.value)}>
            <MenuItem value="All">All Forms</MenuItem>
            {formIds.map((id: any) => <MenuItem key={id} value={String(id)}>{id}</MenuItem>)}
          </Select>
        </FormControl>

        <FormControl size="small" sx={{ minWidth: 150 }}>
          <InputLabel>Method</InputLabel>
          <Select value={typeFilter} label="Method" onChange={(e) => setTypeFilter(e.target.value)}>
            <MenuItem value="All">All Methods</MenuItem>
            {types.map((t: any) => <MenuItem key={t} value={t}>{t}</MenuItem>)}
          </Select>
        </FormControl>

        <FormControl size="small" sx={{ minWidth: 150 }}>
          <InputLabel>Sort By</InputLabel>
          <Select value={sortOption} label="Sort By" onChange={(e) => setSortOption(e.target.value)}>
            <MenuItem value="IdAsc">ID (Low to High)</MenuItem>
            <MenuItem value="IdDesc">ID (High to Low)</MenuItem>
            <MenuItem value="A-Z">Name (A–Z)</MenuItem>
          </Select>
        </FormControl>
      </Box>

      {/* Data Table */}
     {/* TODO: fix the table data display : its returning empty despite 200 status code */}
      <TableContainer component={Paper} sx={{ ...glassStyle, overflow: "hidden" }}>
        <Table stickyHeader>
          <TableHead>
            <TableRow>
              <TableCell sx={{ fontWeight: "bold" }}>ID</TableCell>
              <TableCell sx={{ fontWeight: "bold" }}>Form ID</TableCell>
              <TableCell sx={{ fontWeight: "bold" }}>Name</TableCell>
              <TableCell sx={{ fontWeight: "bold" }}>Method</TableCell>
              <TableCell sx={{ fontWeight: "bold" }}>URL</TableCell>
              <TableCell sx={{ fontWeight: "bold" }}>Attributes</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredAndSortedEndpoints.map((ep: EndpointDto) => (
              <TableRow key={ep.EndPointId} hover>
                <TableCell>{ep.EndPointId}</TableCell>
                <TableCell>{ep.FormId}</TableCell>
                <TableCell>
                  <Typography variant="body2" fontWeight="medium">{ep.FormName}</Typography>
                  <Typography variant="caption" color="text.secondary" sx={{ display: "block" }}>
                    {ep.Description}
                  </Typography>
                </TableCell>
                <TableCell>
                  <Chip 
                    label={ep.Method} 
                    size="small" 
                    color={ep.Method === "GET" ? "success" : ep.Method === "POST" ? "primary" : "error"} 
                  />
                </TableCell>
                <TableCell>
                   <Typography variant="caption" sx={{ fontFamily: "monospace", opacity: 0.7 }}>
                     {ep.Url}
                   </Typography>
                </TableCell>
                <TableCell>
                  {ep.Attributes?.length > 0 ? (
                    ep.Attributes.map((attr) => (
                      <Chip
                        key={attr.AttributeId}
                        label={attr.AttributeName}
                        variant="outlined"
                        size="small"
                        sx={{ mr: 0.5, mb: 0.5, fontSize: "0.7rem" }}
                      />
                    ))
                  ) : (
                    <Typography variant="caption" color="text.disabled">No attributes</Typography>
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
};

export default AdminEndpoints;