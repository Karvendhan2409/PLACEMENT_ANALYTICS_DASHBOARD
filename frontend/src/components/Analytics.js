import React, { useEffect, useState } from "react";
import { Card, CardContent, Typography, Grid, Skeleton, Box, Paper } from "@mui/material";
import { TrendingUp as TrendingUpIcon, People as PeopleIcon, Business as BusinessIcon, TrendingDown as TrendingDownIcon } from "@mui/icons-material";

// Enhanced Statistic Card Component
const StatCard = ({ title, value, color, icon: Icon, loading, subtext }) => (
  <Grid item xs={12} sm={6} md={4}>
    <Paper
      sx={{
        p: 3,
        borderRadius: 3,
        background: `linear-gradient(135deg, ${color}20 0%, ${color}10 100%)`,
        border: `1px solid ${color}30`,
        transition: 'all 0.3s ease',
        height: '100%',
        position: 'relative',
        overflow: 'hidden',
        '&:hover': {
          transform: 'translateY(-8px)',
          boxShadow: `0 12px 32px ${color}25`,
          border: `1px solid ${color}50`,
        },
        '&::before': {
          content: '""',
          position: 'absolute',
          top: '-50%',
          right: '-50%',
          width: '100%',
          height: '100%',
          opacity: 0.1,
          borderRadius: '50%',
          background: color,
        }
      }}
    >
      <Box sx={{ position: 'relative', zIndex: 1 }}>
        <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', mb: 2 }}>
          <Typography variant="body2" sx={{ color: '#6b7280', fontWeight: 600, fontSize: '0.875rem' }}>
            {title}
          </Typography>
          {Icon && (
            <Icon sx={{ color: color, fontSize: 24, opacity: 0.7 }} />
          )}
        </Box>
        {loading ? (
          <>
            <Skeleton variant="text" width="60%" height={40} />
            {subtext && <Skeleton variant="text" width="40%" />}
          </>
        ) : (
          <>
            <Typography variant="h4" sx={{ fontWeight: 700, color: '#1f2937', mb: 1 }}>
              {value}
            </Typography>
            {subtext && (
              <Typography variant="caption" sx={{ color: '#9ca3af', fontSize: '0.8rem' }}>
                {subtext}
              </Typography>
            )}
          </>
        )}
      </Box>
    </Paper>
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
        setStats({});
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);
  
  const totalStudents = (stats.placed || 0) + (stats.unplaced || 0);
  const placementRate = totalStudents > 0 ? (((stats.placed || 0) / totalStudents) * 100).toFixed(1) : 0;

  return (
    <Card sx={{ borderRadius: 3, boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}>
      <CardContent sx={{ p: 0 }}>
        {/* Header */}
        <Box sx={{
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white',
          p: 3,
          borderRadius: '12px 12px 0 0',
        }}>
          <Typography variant="h5" sx={{ fontWeight: 700, mb: 1 }}>
            📊 Placement Analytics
          </Typography>
          <Typography variant="body2" sx={{ opacity: 0.9 }}>
            Dashboard overview and statistics
          </Typography>
        </Box>

        <Box sx={{ p: 3 }}>
          <Grid container spacing={3} sx={{ mb: 3 }}>
            <StatCard 
              title="Placed Students" 
              value={loading ? <Skeleton width={80} /> : stats.placed} 
              color="#10b981"
              icon={TrendingUpIcon}
              loading={loading}
            />
            <StatCard 
              title="Not Placed" 
              value={loading ? <Skeleton width={80} /> : stats.unplaced} 
              color="#ef4444"
              icon={TrendingDownIcon}
              loading={loading}
            />
            <StatCard 
              title="Placement Rate" 
              value={loading ? <Skeleton width={80} /> : `${placementRate}%`} 
              color="#3b82f6"
              loading={loading}
              subtext="Success percentage"
            />
            <StatCard 
              title="Total Companies" 
              value={loading ? <Skeleton width={80} /> : stats.totalCompanies} 
              color="#f59e0b"
              icon={BusinessIcon}
              loading={loading}
            />
            <StatCard 
              title="Avg. Package" 
              value={loading ? <Skeleton width={80} /> : `₹${stats.avgLpa} LPA`} 
              color="#8b5cf6"
              loading={loading}
            />
            <StatCard 
              title="Max. Package" 
              value={loading ? <Skeleton width={80} /> : `₹${stats.maxLpa} LPA`} 
              color="#ec4899"
              loading={loading}
            />
          </Grid>

          {/* Summary Stats */}
          <Paper sx={{
            background: 'linear-gradient(135deg, #f8f9fa 0%, #f0f0f0 100%)',
            borderRadius: 2,
            p: 2.5,
            border: '1px solid #e5e7eb',
          }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-around', textAlign: 'center' }}>
              <Box>
                <Typography variant="body2" sx={{ color: '#6b7280', fontWeight: 600, mb: 0.5 }}>
                  Total Students
                </Typography>
                <Typography variant="h6" sx={{ fontWeight: 700, color: '#667eea' }}>
                  {loading ? <Skeleton width={50} /> : totalStudents}
                </Typography>
              </Box>
              <Box sx={{ borderRight: '1px solid #d1d5db' }} />
              <Box>
                <Typography variant="body2" sx={{ color: '#6b7280', fontWeight: 600, mb: 0.5 }}>
                  On Campus
                </Typography>
                <Typography variant="h6" sx={{ fontWeight: 700, color: '#10b981' }}>
                  {loading ? <Skeleton width={50} /> : stats.placed}
                </Typography>
              </Box>
              <Box sx={{ borderRight: '1px solid #d1d5db' }} />
              <Box>
                <Typography variant="body2" sx={{ color: '#6b7280', fontWeight: 600, mb: 0.5 }}>
                  Pending
                </Typography>
                <Typography variant="h6" sx={{ fontWeight: 700, color: '#ef4444' }}>
                  {loading ? <Skeleton width={50} /> : stats.unplaced}
                </Typography>
              </Box>
            </Box>
          </Paper>
        </Box>
      </CardContent>
    </Card>
  );
}

export default Analytics;
