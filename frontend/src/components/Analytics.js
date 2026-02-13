import React, { useEffect, useState } from "react";
import { Card, CardContent, Typography, Grid, Skeleton, Box } from "@mui/material";

// Reusable component for displaying a single statistic
const StatCard = ({ title, value, color, loading }) => (
  <Grid item xs={6}>
    <Card sx={{ borderLeft: `4px solid ${color || '#ccc'}`, height: '100%' }}>
      <CardContent>
        {loading ? (
          <>
            <Skeleton variant="text" width="80%" />
            <Skeleton variant="text" width="40%" />
          </>
        ) : (
          <>
            <Typography sx={{ fontSize: 14 }} color="text.secondary" gutterBottom>
              {title}
            </Typography>
            <Typography variant="h5" component="div">
              {value}
            </Typography>
          </>
        )}
      </CardContent>
    </Card>
  </Grid>
);

function Analytics() {
  const [stats, setStats] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      setLoading(true);
      try {
        const token = localStorage.getItem("authToken");
        const res = await fetch("/api/students/stats", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        if (!res.ok) throw new Error(res.statusText);
        const data = await res.json();
        setStats(data);
      } catch (err) {
        console.error("Failed to load analytics:", err);
        setStats({}); // Clear stats on error
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);
  
  const totalStudents = (stats.placed || 0) + (stats.unplaced || 0);
  const placementRate = totalStudents > 0 ? (((stats.placed || 0) / totalStudents) * 100).toFixed(1) : 0;

  return (
    <Card>
      <CardContent>
        <Typography variant="h6" gutterBottom>
          Placement Overview
        </Typography>
        <Grid container spacing={2}>
          <StatCard title="Placed Students" value={stats.placed} color="#4caf50" loading={loading} />
          <StatCard title="Not Placed" value={stats.unplaced} color="#f44336" loading={loading} />
          <StatCard title="Placement Rate" value={`${placementRate}%`} color="#2196f3" loading={loading} />
          <StatCard title="Total Companies" value={stats.totalCompanies} color="#ff9800" loading={loading} />
          <StatCard title="Avg. Package (LPA)" value={stats.avgLpa} color="#9c27b0" loading={loading} />
          <StatCard title="Max. Package (LPA)" value={stats.maxLpa} color="#e91e63" loading={loading} />
        </Grid>
        <Box mt={2}>
            <Typography variant="body2" color="text.secondary">
                Total Students: {loading ? <Skeleton variant="text" width={50} /> : totalStudents}
            </Typography>
        </Box>
      </CardContent>
    </Card>
  );
}

export default Analytics;
