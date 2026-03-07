import React, { useEffect, useState } from "react";
import {
  Box,
  TextField,
  Button,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Grid,
  Card,
  CardContent,
  Typography,
  Chip,
  Stack,
  OutlinedInput,
  InputAdornment,
} from "@mui/material";
import { Search as SearchIcon, Clear as ClearIcon } from "@mui/icons-material";

function SearchFilter({ onFilterChange }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [status, setStatus] = useState("all");
  const [branch, setBranch] = useState("");
  const [year, setYear] = useState("");
  const [company, setCompany] = useState("");
  const [minLPA, setMinLPA] = useState("");
  const [maxLPA, setMaxLPA] = useState("");
  const [branches, setBranches] = useState([]);
  const [years, setYears] = useState([]);
  const [companies, setCompanies] = useState([]);
  const [activeFilters, setActiveFilters] = useState(0);

  useEffect(() => {
    // Fetch filter options from backend
    const fetchFilterOptions = async () => {
      try {
        const res = await fetch("/api/students/filter-options/all");
        if (!res.ok) throw new Error("Failed to fetch filter options");
        const data = await res.json();
        setBranches(data.branches || []);
        setYears(data.years || []);
        setCompanies(data.companies || []);
      } catch (err) {
        console.error("Failed to load filter options:", err);
      }
    };

    fetchFilterOptions();
  }, []);

  // Count active filters
  useEffect(() => {
    let count = 0;
    if (searchTerm) count++;
    if (status !== "all") count++;
    if (branch) count++;
    if (year) count++;
    if (company) count++;
    if (minLPA || maxLPA) count++;
    setActiveFilters(count);
  }, [searchTerm, status, branch, year, company, minLPA, maxLPA]);

  const handleApplyFilters = () => {
    const filters = {
      search: searchTerm,
      status: status === "all" ? "" : status,
      branch: branch,
      year: year,
      company: company,
      minLPA: minLPA,
      maxLPA: maxLPA,
    };
    onFilterChange(filters);
  };

  const handleClearFilters = () => {
    setSearchTerm("");
    setStatus("all");
    setBranch("");
    setYear("");
    setCompany("");
    setMinLPA("");
    setMaxLPA("");
    onFilterChange({
      search: "",
      status: "",
      branch: "",
      year: "",
      company: "",
      minLPA: "",
      maxLPA: "",
    });
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleApplyFilters();
    }
  };

  return (
    <Card sx={{ mb: 3, background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)" }}>
      <CardContent>
        <Typography variant="h6" sx={{ mb: 2, color: "white", fontWeight: 600 }}>
          🔍 Advanced Search & Filtering
          {activeFilters > 0 && <Chip label={`${activeFilters} active`} size="small" sx={{ ml: 1 }} />}
        </Typography>

        <Grid container spacing={2}>
          {/* Search Bar */}
          <Grid item xs={12} sm={6} md={4}>
            <TextField
              fullWidth
              label="Search Students"
              placeholder="Name, company, or branch..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onKeyPress={handleKeyPress}
              variant="outlined"
              size="small"
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon />
                  </InputAdornment>
                ),
              }}
              sx={{ backgroundColor: "white", borderRadius: 1 }}
            />
          </Grid>

          {/* Status Filter */}
          <Grid item xs={12} sm={6} md={4}>
            <FormControl fullWidth size="small">
              <InputLabel>Status</InputLabel>
              <Select
                value={status}
                label="Status"
                onChange={(e) => setStatus(e.target.value)}
                sx={{ backgroundColor: "white" }}
              >
                <MenuItem value="all">All Students</MenuItem>
                <MenuItem value="placed">Placed</MenuItem>
                <MenuItem value="non-placed">Non-Placed</MenuItem>
              </Select>
            </FormControl>
          </Grid>

          {/* Branch Filter */}
          <Grid item xs={12} sm={6} md={4}>
            <FormControl fullWidth size="small">
              <InputLabel>Branch</InputLabel>
              <Select
                value={branch}
                label="Branch"
                onChange={(e) => setBranch(e.target.value)}
                sx={{ backgroundColor: "white" }}
              >
                <MenuItem value="">All Branches</MenuItem>
                {branches.map((b) => (
                  <MenuItem key={b} value={b}>
                    {b}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>

          {/* Year Filter */}
          <Grid item xs={12} sm={6} md={4}>
            <FormControl fullWidth size="small">
              <InputLabel>Year</InputLabel>
              <Select
                value={year}
                label="Year"
                onChange={(e) => setYear(e.target.value)}
                sx={{ backgroundColor: "white" }}
              >
                <MenuItem value="">All Years</MenuItem>
                {years.map((y) => (
                  <MenuItem key={y} value={y}>
                    {y}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>

          {/* Company Filter */}
          <Grid item xs={12} sm={6} md={4}>
            <FormControl fullWidth size="small">
              <InputLabel>Company</InputLabel>
              <Select
                value={company}
                label="Company"
                onChange={(e) => setCompany(e.target.value)}
                sx={{ backgroundColor: "white" }}
              >
                <MenuItem value="">All Companies</MenuItem>
                {companies.map((c) => (
                  <MenuItem key={c} value={c}>
                    {c}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>

          {/* Salary Range */}
          <Grid item xs={12} sm={6} md={4}>
            <Box sx={{ display: "flex", gap: 1 }}>
              <TextField
                label="Min LPA"
                type="number"
                value={minLPA}
                onChange={(e) => setMinLPA(e.target.value)}
                onKeyPress={handleKeyPress}
                size="small"
                sx={{ flex: 1, backgroundColor: "white", borderRadius: 1 }}
              />
              <TextField
                label="Max LPA"
                type="number"
                value={maxLPA}
                onChange={(e) => setMaxLPA(e.target.value)}
                onKeyPress={handleKeyPress}
                size="small"
                sx={{ flex: 1, backgroundColor: "white", borderRadius: 1 }}
              />
            </Box>
          </Grid>

          {/* Action Buttons */}
          <Grid item xs={12}>
            <Stack direction="row" spacing={2} justifyContent="flex-end">
              <Button
                variant="contained"
                startIcon={<SearchIcon />}
                onClick={handleApplyFilters}
                sx={{
                  backgroundColor: "#fff",
                  color: "#667eea",
                  fontWeight: 600,
                  "&:hover": { backgroundColor: "rgba(255,255,255,0.9)" },
                }}
              >
                Apply Filters
              </Button>
              <Button
                variant="outlined"
                startIcon={<ClearIcon />}
                onClick={handleClearFilters}
                sx={{
                  borderColor: "#fff",
                  color: "#fff",
                  "&:hover": { borderColor: "rgba(255,255,255,0.8)", backgroundColor: "rgba(255,255,255,0.1)" },
                }}
              >
                Clear All
              </Button>
            </Stack>
          </Grid>
        </Grid>
      </CardContent>
    </Card>
  );
}

export default SearchFilter;
