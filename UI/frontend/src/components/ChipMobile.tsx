import * as React from 'react';
import {  useEffect } from 'react';
import { Box, Paper, Divider, Stack, Chip } from "@mui/material";
import { useDispatch,  } from "react-redux";
import { fetchEndpointsByFormId } from "../services/apiModules.services";

interface LinkChipsProps {
  selectedModule: number | null;         
  endpointsList: any[];
  onSelectEndpoint: (endpoint: any) => void;
}

export default function LinkChips({ selectedModule, endpointsList, onSelectEndpoint }: LinkChipsProps) {
  const dispatch = useDispatch();

  // get the endpoints when a module is clicked
  useEffect(() => {
    if (selectedModule !== null && selectedModule !== undefined) {
      dispatch(fetchEndpointsByFormId(selectedModule) as any);
    }
  }, [selectedModule, dispatch]);

  const tocItems = endpointsList.length > 0
    ? endpointsList
    : [
        { endPointId: "intro", description: "Introduction" },
        { endPointId: "auth", description: "Authentication" },
        { endPointId: "first", description: "First API Call" },
      ];

  return (
    <Box sx={{ position: 'sticky', top: 0, zIndex: 1100, width: '100%', bgcolor: '#f7f7fb', px: 1, py: 1, display: { xs: 'block', md: 'none' }, overflowX: 'auto' }}>
      <Paper sx={{ p: 1, background: '#f7f7fb', borderRadius: 2, boxShadow: 0 }}>
        <Stack direction="row" spacing={1} sx={{ overflowX: 'auto', '&::-webkit-scrollbar': { display: 'none' } }}>
          {tocItems.map((ep: any) => (
            <Chip
              key={ep.endPointId}
              label={ep.description || ep.url}
              clickable
              onClick={() => onSelectEndpoint(ep)}  
              sx={{
                fontSize: 15,
                color: '#222',
                background: '#f7f7fb',
                whiteSpace: 'nowrap',
                "&:hover": { background: "#f0f1fa" }
              }}
            />
          ))}
        </Stack>
      </Paper>
      <Divider />
    </Box>
  );
}