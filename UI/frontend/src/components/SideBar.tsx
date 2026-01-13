import React, { useEffect, useState, useMemo } from "react";
import { useSelector, useDispatch } from "react-redux";
import { fetchModules } from "../services/apiModules.services"; 
import {
  Box,
  Drawer,
  IconButton,
  List,
  ListItemButton,
  ListItemText,
  Typography,
  TextField,
  InputAdornment,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import SearchIcon from '@mui/icons-material/Search';

const drawerWidth = 260;

interface SideBarProps {
  onSelectModule?: (formId: number) => void; 
}

export default function ResponsiveSidebar({ onSelectModule }: SideBarProps) {
  const theme = useTheme();
  const isSmUp = useMediaQuery(theme.breakpoints.up('sm'));
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeModule, setActiveModule] = useState<number | null>(null);

  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchModules() as any);
  }, [dispatch]);

  const modulesList = useSelector((state: any) => state.apiModules?.modulesList ?? []);

  const filteredModules = useMemo(() => {
    return modulesList.filter((mod: any) =>
      mod.moduleName?.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [modulesList, searchTerm]);

  const handleDrawerToggle = () => setMobileOpen(!mobileOpen);
  const handleModuleClick = (formId: number) => {
    setActiveModule(formId);
    onSelectModule?.(formId);
    if (!isSmUp) setMobileOpen(false);
  };

  const drawer = (
    <Box
      sx={{
        backgroundColor: theme.palette.mode === 'dark' ? '#1f2937' : '#f4f6f8',
        height: '100vh',
        overflowY: 'auto',
        p: 3,
      }}
    >
      {/* Search */}
      <TextField
        placeholder="Search modules"
        variant="outlined"
        size="small"
        fullWidth
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        sx={{
          mb: 2,
          background: theme.palette.mode === 'dark' ? '#374151' : '#fff',
          borderRadius: 2,
          '& input': { fontSize: 14 },
        }}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <SearchIcon sx={{ color: '#9ca3af' }} />
            </InputAdornment>
          ),
        }}
      />

      {/* Modules list */}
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
        Core Modules
      </Typography>

      <List dense sx={{ p: 0 }}>
        {filteredModules.map((item: any) => (
          <ListItemButton
          key={item.formId}
          onClick={() => handleModuleClick(item.formId)}
          sx={{
            mb: 0.5,
            borderRadius: 1.5,
            bgcolor: 'transparent', 
            color: theme.palette.text.primary,
            boxShadow: activeModule === item.formId 
              ? '0 2px 8px rgba(0, 0, 0, 0.15)' 
              : 'none',
            '&:hover': {
              bgcolor: theme.palette.action.hover,
              boxShadow: activeModule === item.formId 
                ? '0 3px 10px rgba(0, 0, 0, 0.2)' 
                : '0 1px 4px rgba(0,0,0,0.1)',
            },
            transition: 'all 0.2s ease',
          }}
        >
          <ListItemText
            primary={item.moduleName}
            primaryTypographyProps={{ fontSize: 14 }}
          />
        </ListItemButton>

        ))}
      </List>
    </Box>
  );

  return (
    <Box sx={{ display: 'flex' }}>
      {/* Mobile hamburger */}
      {!isSmUp && (
        <IconButton
          color="inherit"
          aria-label="open drawer"
          edge="start"
          onClick={handleDrawerToggle}
          sx={{
            position: 'fixed',
            top: 12,
            left: 12,
            zIndex: 1300,
            bgcolor: theme.palette.background.paper,
            boxShadow: 1,
            '&:hover': { bgcolor: theme.palette.background.paper },
          }}
        >
          <MenuIcon />
        </IconButton>
      )}

      {/* Desktop permanent drawer */}
      {isSmUp ? (
        <Box
          component="nav"
          sx={{ width: drawerWidth, flexShrink: 0, height: '100vh', position: 'sticky', top: 0 }}
          aria-label="sidebar navigation"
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
            '& .MuiDrawer-paper': { width: drawerWidth, boxSizing: 'border-box', borderRadius: 2 },
          }}
        >
          {drawer}
        </Drawer>
      )}
    </Box>
  );
}
