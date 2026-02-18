import React from 'react';
import { Grid } from '@mui/material';
import Analytics from './Analytics';
import Dashboard from './Dashboard';

const DashboardLayout = () => (
  <Grid container spacing={3}>
    <Grid item xs={12} md={4}>
      <Analytics />
    </Grid>
    <Grid item xs={12} md={8}>
      <Dashboard />
    </Grid>
  </Grid>
);

export default DashboardLayout;
