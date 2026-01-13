import * as React from "react";
import { authActions } from "../actions/auth.actions";
import type { AppDispatch } from "../store/configureStore";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import {
  AppBar,
  Box,
  Toolbar,
  IconButton,
  Typography,
  Menu,
  Button,
  Avatar,
  Tooltip,
  MenuItem,
  ListItemIcon,
} from "@mui/material";
import Logout from "@mui/icons-material/Logout";
import AddCircleOutline from "@mui/icons-material/AddCircleOutline";
import { EntuitionLogo } from "../assets/dashboardCardImages";

interface NavbarProps {
  className?: string;
}

const pages = ["Home", "Docs", "Blog"];
const settings = [
  { label: "Add Section", icon: <AddCircleOutline fontSize="small" /> },
  { label: "Logout", icon: <Logout fontSize="small" /> },
];

const Navbar: React.FC<NavbarProps> = ({ className }) => {
  const [anchorElUser, setAnchorElUser] = React.useState<null | HTMLElement>(
    null
  );
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();

  const handleSettingClick = async (setting: string) => {
    handleCloseUserMenu();

    if (setting === "Logout") {
      try {
        await dispatch(authActions.postLogout());
        navigate("/login");
      } catch (err) {
        console.error("Logout failed:", err);
      }
    } else if (setting === "Add Section") {
      navigate("/form");
    } else {
      navigate(`/${setting.toLowerCase()}`);
    }
  };

  const handleOpenUserMenu = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorElUser(event.currentTarget);
  };

  const handleCloseUserMenu = () => {
    setAnchorElUser(null);
  };

  const handlePageClick = (page: string) => {
    navigate(page.toLowerCase() === "home" ? "/home" : `/${page.toLowerCase()}`);
  };

  return (
    <AppBar
      component="header"
      position="static"
      color="default"
      className={className}
      sx={{
        background: "transparent",
        boxShadow: "none",
        color: "black",
        height: { xs: 56, sm: 64, md: 72 },
        justifyContent: "center",
      }}
    >
      <Toolbar
        disableGutters
        sx={{
          minHeight: "unset !important",
          height: "100%",
          px: { xs: 1, sm: 2, md: 4 },
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        {/* Logo */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            mr: { xs: 2, md: 5 },
            "& svg": {
              width: { xs: 80, sm: 100, md: 120 },
              height: "auto",
            },
          }}
        >
          <EntuitionLogo />
        </Box>

        {/* Nav buttons */}
        <Box
          component="nav"
          sx={{
            flexGrow: 1,
            display: "flex",
            justifyContent: "flex-start",
            gap: { xs: 1, sm: 2, md: 4 },
            ml: { xs: 1, sm: 2, md: 4 },
          }}
        >
          {pages.map((page) => (
            <Button
              key={page}
              onClick={() => handlePageClick(page)}
              sx={{
                my: 2,
                color: "black",
                fontFamily: '"Roboto", sans-serif',
                fontWeight: 400,
                fontSize: { xs: 12, sm: 14, md: 16 },
                position: "relative",
                "&::after": {
                  content: '""',
                  position: "absolute",
                  width: 0,
                  height: "2px",
                  bottom: 0,
                  left: 0,
                  backgroundColor: "black",
                  transition: "width 0.3s ease",
                },
                "&:hover::after": {
                  width: "100%",
                },
              }}
            >
              {page}
            </Button>
          ))}
        </Box>

        {/* User menu */}
        <Box sx={{ flexGrow: 0 }}>
          <Tooltip title="Open settings">
            <IconButton onClick={handleOpenUserMenu} sx={{ p: 0 }}>
              <Avatar
                alt="User"
                src="/static/images/avatar/2.jpg"
                sx={{
                  width: { xs: 30, sm: 35, md: 40 },
                  height: { xs: 30, sm: 35, md: 40 },
                }}
              />
            </IconButton>
          </Tooltip>
          <Menu
            sx={{ mt: "45px" }}
            id="menu-appbar"
            anchorEl={anchorElUser}
            anchorOrigin={{ vertical: "top", horizontal: "right" }}
            keepMounted
            transformOrigin={{ vertical: "top", horizontal: "right" }}
            open={Boolean(anchorElUser)}
            onClose={handleCloseUserMenu}
          >
            {settings.map(({ label, icon }) => (
              <MenuItem key={label} onClick={() => handleSettingClick(label)}>
                <ListItemIcon>{icon}</ListItemIcon>
                <Typography sx={{ textAlign: "center", color: "black" }}>
                  {label}
                </Typography>
              </MenuItem>
            ))}
          </Menu>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
