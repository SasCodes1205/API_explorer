import React, { useState, useMemo } from "react";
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
} from "@mui/material";
import { GridView } from "@mui/icons-material";
import HttpIcon from "@mui/icons-material/Http";
import PlaylistAddCheckIcon from "@mui/icons-material/PlaylistAddCheck";

// ----- Interfaces -----
interface AttributeDetail {
  attributeDetailId: number;
  parentAttributeId: number;
  attributeDetailName: string;
  description: string;
  dataType: string;
  isRequired: boolean;
}

interface EndpointAttribute {
  endpointId: number;
  attributeId: number;
  attributeName: string;
  dataType: string;
  isRequired: boolean;
  description: string;
  attributeDetails: AttributeDetail[] | null;
}

// ----- Sample Data -----
const fakeData: EndpointAttribute[] = [
  {
    endpointId: 1,
    attributeId: 1,
    attributeName: "VendorCode",
    dataType: "string",
    isRequired: true,
    description: "VendorCode",
    attributeDetails: null,
  },
  {
    endpointId: 1,
    attributeId: 2,
    attributeName: "Address",
    dataType: "object",
    isRequired: true,
    description: "Address",
    attributeDetails: [
      {
        attributeDetailId: 1,
        parentAttributeId: 2,
        attributeDetailName: "StreetName",
        description: "Street name of the address",
        dataType: "string",
        isRequired: true,
      },
      {
        attributeDetailId: 2,
        parentAttributeId: 2,
        attributeDetailName: "City",
        description: "City name",
        dataType: "string",
        isRequired: true,
      },
    ],
  },
];

// ----- Component -----
const EndpointAttributesTable = () => {
  const [endpoints] = useState<EndpointAttribute[]>(fakeData);
  const [typeFilter, setTypeFilter] = useState<string>("All");
  const [sortOption, setSortOption] = useState<string>("IdAsc");

  const filteredAndSortedEndpoints = useMemo(() => {
    let data = [...endpoints];

    if (typeFilter !== "All") {
      data = data.filter((ep) => ep.dataType === typeFilter);
    }
    if (typeFilter !== "All") {
  data = data.filter((ep) => String(ep.endpointId) === typeFilter);
}


    if (sortOption === "IdAsc") {
      data.sort((a, b) => a.attributeId - b.attributeId);
    } else if (sortOption === "IdDesc") {
      data.sort((a, b) => b.attributeId - a.attributeId);
    }

    return data;
  }, [endpoints, typeFilter, sortOption]);

  const totalEndpoints = endpoints.length;
  const glassStyle = {
    borderRadius: 3,
    boxShadow: "0 8px 32px rgba(31, 38, 135, 0.2)",
    backdropFilter: "blur(12px)",
    WebkitBackdropFilter: "blur(12px)",
    background: "rgba(255, 255, 255, 0.25)",
    border: "1px solid rgba(255, 255, 255, 0.18)",
  };

  return (
    <Box
      sx={{
        p: { xs: 2, md: 3 },
        minHeight: "100vh",
        background:
          "linear-gradient(135deg, #C5D8F3 20%, #EDEDF2 32%, #F3D5EE 58%, #C5BAF2 69%)",
      }}
    >
      {/* Dashboard cards */}
      <Grid container spacing={2} sx={{ mb: 4 }}>
        <Grid sx={{xs: 12, sm: 6, md: 4}} >
          <Card sx={glassStyle}>
            <CardContent>
              <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                <Box>
                  <Typography variant="body2">Total Attributes</Typography>
                  <Typography variant="h5" fontWeight="bold">
                    {totalEndpoints}
                  </Typography>
                </Box>
                <Avatar sx={{ bgcolor: "rgba(227,231,255,0.7)" }}>
                  <GridView color="primary" />
                </Avatar>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Filters */}
      <Box sx={{ display: "flex", gap: 2, mb: 2, flexWrap: "wrap" }}>
        <FormControl size="small" sx={{ minWidth: 180 }}>
          <InputLabel>Type</InputLabel>
          <Select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
          >
            <MenuItem value="All">All</MenuItem>
            <MenuItem value="string">string</MenuItem>
            <MenuItem value="object">object</MenuItem>
          </Select>
        </FormControl>

        <FormControl size="small" sx={{ minWidth: 180 }}>
          <InputLabel>Endpoint ID</InputLabel>
          <Select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
          >
            <MenuItem value="All">All</MenuItem>
            <MenuItem value="1">1</MenuItem>
            <MenuItem value="2">2</MenuItem>
          </Select>
        </FormControl>

        <FormControl size="small" sx={{ minWidth: 180 }}>
          <InputLabel>Sort By</InputLabel>
          <Select
            value={sortOption}
            onChange={(e) => setSortOption(e.target.value)}
          >
            <MenuItem value="IdAsc">ID ↑</MenuItem>
            <MenuItem value="IdDesc">ID ↓</MenuItem>
          </Select>
        </FormControl>
      </Box>

      {/* Table */}
      <Typography variant="h6" sx={{ mb: 2 }}>
        Attributes
      </Typography>
      <TableContainer component={Paper} sx={glassStyle}>
        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCell>ID</TableCell>
              <TableCell>Name</TableCell>
              <TableCell>Type</TableCell>
              <TableCell>Required</TableCell>
              <TableCell>Description</TableCell>
              <TableCell>Details</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredAndSortedEndpoints.map((ep) => (
              <TableRow key={ep.attributeId}>
                <TableCell>{ep.attributeId}</TableCell>
                <TableCell>{ep.attributeName}</TableCell>
                <TableCell>{ep.dataType}</TableCell>
                <TableCell>
                  <Chip
                    label={ep.isRequired ? "Yes" : "No"}
                    color={ep.isRequired ? "error" : "default"}
                    size="small"
                  />
                </TableCell>
                <TableCell>{ep.description}</TableCell>
                <TableCell>
                  {ep.attributeDetails
                    ? ep.attributeDetails.map((d) => (
                        <Chip
                          key={d.attributeDetailId}
                          label={`${d.attributeDetailName} (${d.dataType})`}
                          size="small"
                          sx={{ mr: 0.5 }}
                        />
                      ))
                    : "—"}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
};

export default EndpointAttributesTable;
