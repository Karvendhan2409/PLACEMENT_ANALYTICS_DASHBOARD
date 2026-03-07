import React, { useState, useEffect } from "react";
import {
  Container,
  Typography,
  Button,
  TextField,
  Grid,
  Card,
  CardContent,
  Box,
  InputAdornment,
  Divider,
  Avatar,
} from "@mui/material";
import {
  Add as AddIcon,
  Search as SearchIcon,
  Business as BusinessIcon,
  Language as LanguageIcon,
  LocationOn as LocationOnIcon,
} from "@mui/icons-material";
import { Link, useNavigate } from "react-router-dom";

const CompanyList = () => {
  const [companies, setCompanies] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const userData = localStorage.getItem("user");
    if (userData) {
      setUser(JSON.parse(userData));
    }
    fetchCompanies();
  }, [searchTerm]);

  const fetchCompanies = async () => {
    try {
      const token = localStorage.getItem("authToken");
      const response = await fetch(
        `http://127.0.0.1:5000/api/companies/all?search=${searchTerm}`,
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );
      if (!response.ok) throw new Error("Failed to fetch companies");
      const data = await response.json();
      setCompanies(data);
    } catch (error) {
      console.error("Error fetching companies:", error);
    }
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 4 }}>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={4}>
        <Typography variant="h4" component="h1" gutterBottom fontWeight="bold">
          Company Management
        </Typography>
        {user && (
          <Button
            variant="contained"
            color="primary"
            startIcon={<AddIcon />}
            component={Link}
            to="/add-company"
          >
            Add Company
          </Button>
        )}
      </Box>

      <TextField
        fullWidth
        variant="outlined"
        placeholder="Search companies by name, industry or location..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        sx={{ mb: 4 }}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <SearchIcon />
            </InputAdornment>
          ),
        }}
      />

      <Grid container spacing={3}>
        {companies.map((company) => (
          <Grid item xs={12} sm={6} md={4} key={company._id}>
            <Card
              onClick={() => navigate(`/company/${company._id}`)}
              sx={{
                height: "100%",
                display: "flex",
                flexDirection: "column",
                transition: "transform 0.2s",
                cursor: "pointer",
                "&:hover": {
                  transform: "translateY(-4px)",
                  boxShadow: 4,
                },
              }}
            >
              <CardContent sx={{ flexGrow: 1 }}>
                <Box display="flex" alignItems="center" mb={2}>
                  <Avatar
                    src={company.logo}
                    variant="rounded"
                    sx={{ width: 50, height: 50, mr: 2, border: '1px solid #eee', bgcolor: '#fff' }}
                  >
                    <BusinessIcon color="primary" />
                  </Avatar>
                  <Typography variant="h6" component="h2" fontWeight="bold">
                    {company.name}
                  </Typography>
                </Box>
                <Typography variant="body2" color="textSecondary" noWrap sx={{ mb: 1 }}>
                  {company.industry || "General Industry"}
                </Typography>
                <Divider sx={{ my: 1 }} />
                <Box display="flex" alignItems="center" mb={1}>
                  <LocationOnIcon fontSize="small" sx={{ mr: 1, color: "text.secondary" }} />
                  <Typography variant="body2">{company.location || "N/A"}</Typography>
                </Box>
                <Box display="flex" alignItems="center" mb={1}>
                  <LanguageIcon fontSize="small" sx={{ mr: 1, color: "text.secondary" }} />
                  <Typography variant="body2" noWrap>
                    {company.website ? (
                      <a 
                        href={company.website} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        style={{ textDecoration: 'none', color: 'inherit' }}
                        onClick={(e) => e.stopPropagation()}
                      >
                        {company.website.replace(/^https?:\/\//, '')}
                      </a>
                    ) : "No Website"}
                  </Typography>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
        {companies.length === 0 && (
          <Grid item xs={12}>
            <Box textAlign="center" py={10}>
              <Typography variant="h6" color="textSecondary">
                No companies found matching your search.
              </Typography>
            </Box>
          </Grid>
        )}
      </Grid>
    </Container>
  );
};

export default CompanyList;
