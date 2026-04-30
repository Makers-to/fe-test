import React from 'react';
import { Card, CardContent, Typography, Box } from '@mui/material';

const OrderSummary = ({ orders }) => {
  const totalAmount = orders.reduce((sum, order) => sum + order.totalAmount, 0);

  return (
    <Card sx={{ mb: 3 }}>
      <CardContent>
        <Box display="flex" justifyContent="space-between" alignItems="center">
          <Typography variant="h6" component="div">
            Total Orders: {orders.length}
          </Typography>
          <Typography variant="h6" component="div" color="primary.main">
            Total Revenue: ${totalAmount.toFixed(2)}
          </Typography>
        </Box>
      </CardContent>
    </Card>
  );
};

export default OrderSummary;
