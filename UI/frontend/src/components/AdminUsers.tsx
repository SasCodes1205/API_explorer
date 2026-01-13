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
import PeopleIcon from "@mui/icons-material/People";
import BusinessIcon from "@mui/icons-material/Business";
import PendingActionsIcon from "@mui/icons-material/PendingActions";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import { LineChart } from "@mui/x-charts";

interface User {
  firstName: string;
  lastName: string;
  company: string;
  email: string;
  contact: string;
  category: string | number;
  address: string;
  username: string;
  status: "Approved" | "Pending" | "Not Active";
  registeredAt?: string;
}

interface RegistrationStat {
  month: string;
  count: number;
  [key: string]: string | number;
}

const initialUsers: User[] = [
  {
    firstName: "Sasindi",
    lastName: "Welagedara",
    company: "asphodel ltd",
    email: "sas@email.com",
    contact: "0712345678",
    category: "55",
    address: "No13 Cornelia Street",
    username: "sasindi",
    status: "Approved",
  },
  {
    firstName: "Agatha",
    lastName: "Harkness",
    company: "Detective Inc",
    email: "agatha@email.com",
    contact: "0723456789",
    category: "42",
    address: "witches road",
    username: "agatha",
    status: "Pending",
  },
  {
    firstName: "Percy",
    lastName: "jackson",
    company: "Oceanic Ltd",
    email: "percy.jackson@email.com",
    contact: "0771122334",
    category: "99",
    address: "delphi fields",
    username: "percy",
    status: "Not Active",
  },
];

const statusColor = (status: string) => {
  switch (status) {
    case "Approved":
      return "success";
    case "Pending":
      return "warning";
    case "Not Active":
      return "error";
    default:
      return "default";
  }
};

const AdminUsers = () => {
  const [users, setUsers] = useState<User[]>(initialUsers);

  // filters + sorting
  const [statusFilter, setStatusFilter] = useState<string>("All");
  const [categoryFilter, setCategoryFilter] = useState<string>("All");
  const [sortOption, setSortOption] = useState<string>("Newest");

  const handleStatusChange = (index: number, newStatus: User["status"]) => {
    const updatedUsers = [...users];
    updatedUsers[index].status = newStatus;
    setUsers(updatedUsers);
  };

  const categories = Array.from(new Set(users.map((u) => u.category)));

  const filteredAndSortedUsers = useMemo(() => {
    let data = [...users];
    if (statusFilter !== "All") data = data.filter((u) => u.status === statusFilter);
    if (categoryFilter !== "All") data = data.filter((u) => String(u.category) === categoryFilter);

    if (sortOption === "Newest") data = data.reverse();
    else if (sortOption === "A-Z") data = data.sort((a, b) => a.company.localeCompare(b.company));

    return data;
  }, [users, statusFilter, categoryFilter, sortOption]);

  const totalUsers = users.length;
  const approvedUsers = users.filter((u) => u.status === "Approved").length;
  const pendingUsers = users.filter((u) => u.status === "Pending").length;
  const uniqueCompanies = new Set(users.map((u) => u.company)).size;

  const userStats: RegistrationStat[] = useMemo(() => {
    const map: Record<string, number> = {};
    users.forEach((u) => {
      const date = new Date(u.registeredAt || Date.now());
      const key = date.toLocaleString("default", { month: "short", year: "numeric" });
      map[key] = (map[key] || 0) + 1;
    });
    return Object.entries(map).map(([month, count]) => ({ month, count }));
  }, [users]);

  return (
    <Box
      sx={{
        minHeight: "100vh",
        p: { xs: 2, md: 4 },
        background: "linear-gradient(135deg, #C5D8F3 20%, #EDEDF2 32%, #F3D5EE 58%, #C5BAF2 69%)",
      }}
    >
      {/* Dashboard Cards */}
      <Grid container spacing={2} sx={{ mb: 4 }}>
        {[
          { label: "Total Users", value: totalUsers, icon: <PeopleIcon color="primary" />, bg: "#E3E7FF" },
          { label: "Approved Users", value: approvedUsers, icon: <CheckCircleIcon color="success" />, bg: "#E6F7EC" },
          { label: "Pending Users", value: pendingUsers, icon: <PendingActionsIcon color="warning" />, bg: "#FFF4E5" },
          { label: "Companies", value: uniqueCompanies, icon: <BusinessIcon color="info" />, bg: "#F0F4FF" },
        ].map((stat, i) => (
          <Grid sx={{xs:12, sm:6, md:3}} key={i}>
            <Card
              sx={{
                borderRadius: 3,
                background: "rgba(255, 255, 255, 0.25)",
                backdropFilter: "blur(12px)",
                boxShadow: "0 8px 24px rgba(0,0,0,0.15)",
              }}
            >
              <CardContent>
                <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <Box>
                    <Typography variant="body2" color="text.secondary">
                      {stat.label}
                    </Typography>
                    <Typography variant="h5" fontWeight="bold">
                      {stat.value}
                    </Typography>
                  </Box>
                  <Avatar sx={{ bgcolor: stat.bg }}>{stat.icon}</Avatar>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Filters */}
      <Box sx={{ display: "flex", gap: 2, mb: 2, flexWrap: "wrap" }}>
        <FormControl size="small" sx={{ minWidth: 150 }}>
          <InputLabel>Status</InputLabel>
          <Select value={statusFilter} label="Status" onChange={(e) => setStatusFilter(e.target.value)}>
            <MenuItem value="All">All</MenuItem>
            <MenuItem value="Approved">Approved</MenuItem>
            <MenuItem value="Pending">Pending</MenuItem>
            <MenuItem value="Not Active">Not Active</MenuItem>
          </Select>
        </FormControl>

        <FormControl size="small" sx={{ minWidth: 150 }}>
          <InputLabel>Category</InputLabel>
          <Select value={categoryFilter} label="Category" onChange={(e) => setCategoryFilter(e.target.value)}>
            <MenuItem value="All">All</MenuItem>
            {categories.map((cat) => (
              <MenuItem key={cat} value={String(cat)}>
                {cat}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        <FormControl size="small" sx={{ minWidth: 180 }}>
          <InputLabel>Sort By</InputLabel>
          <Select value={sortOption} label="Sort By" onChange={(e) => setSortOption(e.target.value)}>
            <MenuItem value="Newest">Newest → Oldest</MenuItem>
            <MenuItem value="A-Z">Company Name (A–Z)</MenuItem>
          </Select>
        </FormControl>
      </Box>

      {/* Users Table */}
      <Typography variant="h6" sx={{ mb: 2, fontWeight: "bold", color: "#333" }}>
        Users
      </Typography>
      <TableContainer
        component={Paper}
        sx={{
          borderRadius: 3,
          mb: 4,
          background: "rgba(255, 255, 255, 0.25)",
          backdropFilter: "blur(12px)",
          boxShadow: "0 8px 24px rgba(0,0,0,0.15)",
        }}
      >
        <Table size="small">
          <TableHead>
            <TableRow sx={{ bgcolor: "rgba(249, 250, 251, 0.6)" }}>
              <TableCell>Email</TableCell>
              <TableCell>First Name</TableCell>
              <TableCell>Last Name</TableCell>
              <TableCell>Company</TableCell>
              <TableCell>Category</TableCell>
              <TableCell>Contact</TableCell>
              <TableCell>Address</TableCell>
              <TableCell>Username</TableCell>
              <TableCell>Status</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredAndSortedUsers.map((user, index) => (
              <TableRow key={index}>
                <TableCell>{user.email}</TableCell>
                <TableCell>{user.firstName}</TableCell>
                <TableCell>{user.lastName}</TableCell>
                <TableCell>{user.company}</TableCell>
                <TableCell>{user.category}</TableCell>
                <TableCell>{user.contact}</TableCell>
                <TableCell>{user.address}</TableCell>
                <TableCell>{user.username}</TableCell>
                <TableCell>
                  <Select
                    value={user.status}
                    onChange={(e) => handleStatusChange(index, e.target.value as User["status"])}
                    size="small"
                    sx={{ minWidth: 120 }}
                  >
                    <MenuItem value="Approved">✅ Approved</MenuItem>
                    <MenuItem value="Pending">🕒 Pending</MenuItem>
                    <MenuItem value="Not Active">❌ Not Active</MenuItem>
                  </Select>
                  <Chip
                    label={user.status}
                    color={statusColor(user.status) as any}
                    size="small"
                    sx={{ ml: 1 }}
                  />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Chart Card */}
      <Card
        sx={{
          mb: 4,
          borderRadius: 3,
          p: { xs: 2, sm: 3 },
          background: "rgba(255, 255, 255, 0.25)",
          backdropFilter: "blur(12px)",
          boxShadow: "0 8px 24px rgba(0,0,0,0.15)",
        }}
      >
        <CardContent>
          <Typography
            variant="h6"
            gutterBottom
            sx={{ textAlign: "center", fontWeight: 600 }}
          >
            📈 User Registrations Over Time
          </Typography>
          <Box
            sx={{
              height: { xs: 250, sm: 300, md: 400 },
              width: "100%",
              overflowX: "auto",
              p: { xs: 1, sm: 2 },
            }}
          >
            <LineChart
              dataset={userStats}
              xAxis={[{ dataKey: "month", scaleType: "band" }]}
              series={[{ dataKey: "count", label: "Registrations", color: "#1976d2" }]}
              height={300}
              margin={{ top: 20, right: 20, bottom: 40, left: 50 }}
              grid={{ vertical: true, horizontal: true }}
            />
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
};

export default AdminUsers;
