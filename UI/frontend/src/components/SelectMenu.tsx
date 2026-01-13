import React from 'react';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { deepPurple } from '@mui/material/colors';
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import Select, { selectClasses } from '@mui/material/Select';
import { menuClasses } from '@mui/material/Menu';

export function SelectMenu() {
  const [val, setVal] = React.useState(1);

  return (
    <FormControl
      variant="standard"
      sx={{
        minWidth: { xs: 140, sm: 200 }, 
        width: '100%',
      }}
    >
      <InputLabel id="select-category-label" sx={{ display: 'none' }}>
        Category
      </InputLabel>
      <Select
        labelId="select-category-label"
        disableUnderline
        IconComponent={ExpandMoreIcon}
        MenuProps={{
          anchorOrigin: { vertical: 'bottom', horizontal: 'left' },
          transformOrigin: { vertical: 'top', horizontal: 'left' },
          sx: {
            marginBlock: '0.5rem',
            [`& .${menuClasses.paper}`]: {
              borderRadius: 2,
            },
            [`& .${menuClasses.list}`]: {
              paddingTop: 0,
              paddingBottom: 0,
              background: '#C5D8F3',
              '& li': {
                paddingTop: 1.5,
                paddingBottom: 1.5,
              },
              '& li:hover': {
                background: deepPurple[50],
              },
              '& li.Mui-selected': {
                color: 'white',
                background: deepPurple[400],
              },
              '& li.Mui-selected:hover': {
                background: deepPurple[500],
              },
            },
          },
        }}
        value={val}
        onChange={(event) => setVal(event.target.value)}
        sx={{
          [`& .${selectClasses.select}`]: {
            border: '1px solid #55555B',
            background: '#C5D8F3',
            color: '#55555B',
            borderRadius: 2,
            padding: '14px 24px 15px',
            boxShadow: '0px 5px 8px -3px rgba(0,0,0,0.14)',
            fontSize: { xs: 12, sm: 14 }, 
            '&:focus': {
              borderRadius: 2,
              background: 'white',
              borderColor: deepPurple[100],
            },
          },
          [`& .${selectClasses.icon}`]: {
            right: 12,
            fontSize: { xs: 18, sm: 24 },
          },
        }}
        inputProps={{ 'aria-label': 'select data category' }}
      >
        <MenuItem value={0}>Requests</MenuItem>
        <MenuItem value={1}>Response</MenuItem>
        <MenuItem value={2}>API</MenuItem>
        <MenuItem value={3}>Info</MenuItem>
      </Select>
    </FormControl>
  );
}
