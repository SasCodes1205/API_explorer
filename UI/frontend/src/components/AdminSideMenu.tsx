import React, { useState } from "react";
import {
  Box,
  Drawer,
  IconButton,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
  Divider,
  TextField,
  InputAdornment,
  useTheme,
  useMediaQuery,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import SearchIcon from "@mui/icons-material/Search";
import {
  GridView,
  People,
  Home,
  Description,
  Article,
  Settings,
  PowerSettingsNew,
} from "@mui/icons-material";

const drawerWidth = 260;

const AdminSidebar = () => {
  const theme = useTheme();
  const isSmUp = useMediaQuery(theme.breakpoints.up("sm"));
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [activeItem, setActiveItem] = useState<string>("Endpoints");

  const handleDrawerToggle = () => setMobileOpen(!mobileOpen);
  const handleItemClick = (label: string) => {
    setActiveItem(label);
    if (!isSmUp) setMobileOpen(false);
  };

  const menuItems = [
    { label: "Endpoints", icon: <GridView fontSize="small" /> },
    { label: "Users", icon: <People fontSize="small" /> },
  ];

  const pageItems = [
    { label: "Home", icon: <Home fontSize="small" /> },
    { label: "Docs", icon: <Description fontSize="small" /> },
    { label: "Blogs", icon: <Article fontSize="small" /> },
  ];

  const bottomItems = [
    { label: "Settings", icon: <Settings fontSize="small" /> },
    { label: "Logout", icon: <PowerSettingsNew fontSize="small" /> },
  ];

  const allItems = [...menuItems, ...pageItems, ...bottomItems];
  const filteredItems = allItems.filter((item) =>
    item.label.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const drawer = (
    <Box
      sx={{
        backgroundColor: theme.palette.mode === "dark" ? "#1f2937" : "#f4f6f8",
        height: "100vh",
        overflowY: "auto",
        p: 2,
      }}
    >
      {/* Search bar */}
      <TextField
        placeholder="Search..."
        variant="outlined"
        size="small"
        fullWidth
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        sx={{
          mb: 2,
          background: theme.palette.mode === "dark" ? "#374151" : "#fff",
          borderRadius: 2,
          "& input": { fontSize: 14 },
        }}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <SearchIcon sx={{ color: "#9ca3af" }} />
            </InputAdornment>
          ),
        }}
      />

      {/* Core Section */}
      <Typography
        sx={{
          fontWeight: 700,
          mb: 1,
          color: theme.palette.text.primary,
          letterSpacing: 0.5,
          borderBottom: `1px dotted ${theme.palette.divider}`,
          pb: 0.5,
        }}
      >
        Admin Menu
      </Typography>

      <List dense sx={{ p: 0 }}>
        {filteredItems.map((item) => (
          <ListItemButton
            key={item.label}
            onClick={() => handleItemClick(item.label)}
            sx={{
              mb: 0.5,
              borderRadius: 1.5,
              color: theme.palette.text.primary,
              bgcolor:
                activeItem === item.label
                  ? theme.palette.action.selected
                  : "transparent",
              boxShadow:
                activeItem === item.label
                  ? "0 2px 8px rgba(0,0,0,0.15)"
                  : "none",
              "&:hover": {
                bgcolor: theme.palette.action.hover,
                boxShadow:
                  activeItem === item.label
                    ? "0 3px 10px rgba(0,0,0,0.2)"
                    : "0 1px 4px rgba(0,0,0,0.1)",
              },
              transition: "all 0.2s ease",
            }}
          >
            <ListItemIcon sx={{ minWidth: 36 }}>{item.icon}</ListItemIcon>
            <ListItemText primary={item.label} primaryTypographyProps={{ fontSize: 14 }} />
          </ListItemButton>
        ))}
      </List>

      <Box sx={{ flexGrow: 1 }} />
      <Divider sx={{ borderColor: theme.palette.divider, my: 1 }} />
    </Box>
  );

  return (
    <Box sx={{ display: "flex" }}>
      {/* Mobile Hamburger */}
      {!isSmUp && (
        <IconButton
          color="inherit"
          aria-label="open drawer"
          edge="start"
          onClick={handleDrawerToggle}
          sx={{
            position: "fixed",
            top: 12,
            left: 12,
            zIndex: 1300,
            bgcolor: theme.palette.background.paper,
            boxShadow: 1,
            "&:hover": { bgcolor: theme.palette.background.paper },
          }}
        >
          <MenuIcon />
        </IconButton>
      )}

      {/* Drawer behavior */}
      {isSmUp ? (
        <Box
          component="nav"
          sx={{
            width: drawerWidth,
            flexShrink: 0,
            height: "100vh",
            position: "sticky",
            top: 0,
          }}
          aria-label="admin sidebar"
        >
          {drawer}
        </Box>
      ) : (
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={handleDrawerToggle}
          ModalProps={{ keepMounted: true }}
          sx={{
            "& .MuiDrawer-paper": {
              width: drawerWidth,
              boxSizing: "border-box",
              borderRadius: 2,
            },
          }}
        >
          {drawer}
        </Drawer>
      )}
    </Box>
  );
};

export default AdminSidebar;
