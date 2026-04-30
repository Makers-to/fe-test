import React from 'react';
import { TextField, Box } from '@mui/material';

const SearchInput = ({ searchQuery, onSearchChange }) => {
  return (
    <Box sx={{ mb: 3 }}>
      <TextField
        fullWidth
        label="Search by Customer Name"
        variant="outlined"
        value={searchQuery}
        onChange={(e) => onSearchChange(e.target.value)}
        sx={{ bgcolor: 'background.paper' }}
      />
    </Box>
  );
};

export default SearchInput;
