import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Card,
  CardContent,
  Typography,
  Grid,
  Box,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Avatar,
  Chip,
} from "@mui/material";
import { Edit as EditIcon, Add as AddIcon } from "@mui/icons-material";
import SearchFilter from "./SearchFilter";

function Dashboard() {
  const [students, setStudents] = useState([]);
  const [user, setUser] = useState(null);
  const [filters, setFilters] = useState({
    search: "",
    status: "",
    branch: "",
    year: "",
    company: "",
    minLPA: "",
    maxLPA: "",
  });

  useEffect(() => {
    const userData = localStorage.getItem("user");
    if (userData) {
      setUser(JSON.parse(userData));
    }
    loadStudents(filters);
  }, []);

  const loadStudents = async (filterObj) => {
    try {
      const token = localStorage.getItem("authToken");
      let url = "/api/students/all";
      const params = new URLSearchParams();

      if (filterObj.search) params.append("search", filterObj.search);
      if (filterObj.status === "placed") params.append("placed", "true");
      else if (filterObj.status === "non-placed") params.append("placed", "false");
      if (filterObj.branch) params.append("branch", filterObj.branch);
      if (filterObj.year) params.append("year", filterObj.year);
      if (filterObj.company) params.append("company", filterObj.company);
      if (filterObj.minLPA) params.append("minLPA", filterObj.minLPA);
      if (filterObj.maxLPA) params.append("maxLPA", filterObj.maxLPA);

      if (params.toString()) url += `?${params.toString()}`;

      const res = await fetch(url, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (!res.ok) throw new Error(res.statusText);
      const data = await res.json();
      setStudents(data);
    } catch (err) {
      console.error("Failed to load students:", err);
      setStudents([]);
    }
  };

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
    loadStudents(newFilters);
  };

  return (
    <Box sx={{ padding: 2 }}>
      {/* Search Filter Component */}
      <SearchFilter onFilterChange={handleFilterChange} />

      {/* Add Student Button */}
      {user && (
        <Box sx={{ mb: 2, display: "flex", justifyContent: "flex-end" }}>
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            component={Link}
            to="/add-student"
            sx={{
              background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
              fontWeight: 600,
              px: 3,
            }}
          >
            Add Student
          </Button>
        </Box>
      )}

      {/* Results Summary */}
      <Card sx={{ mb: 2 }}>
        <CardContent>
          <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
            📊 Results: <strong>{students.length}</strong> student{students.length !== 1 ? "s" : ""} found
          </Typography>
        </CardContent>
      </Card>

      {/* Students Table */}
      <TableContainer component={Paper} sx={{ borderRadius: 2, boxShadow: 2 }}>
        <Table sx={{ minWidth: 650 }} aria-label="students table">
          <TableHead sx={{ backgroundColor: "#f5f5f5" }}>
            <TableRow>
              <TableCell><strong>Photo</strong></TableCell>
              <TableCell><strong>Name</strong></TableCell>
              <TableCell><strong>Branch</strong></TableCell>
              <TableCell><strong>Company</strong></TableCell>
              <TableCell align="right"><strong>Package (LPA)</strong></TableCell>
              <TableCell><strong>Year</strong></TableCell>
              <TableCell><strong>Status</strong></TableCell>
              <TableCell><strong>Action</strong></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {students.length > 0 ? (
              students.map((s) => (
                <TableRow key={s._id} hover>
                  <TableCell>
                    <Avatar
                      src={s.image}
                      alt={s.name}
                      variant="rounded"
                      sx={{ borderRadius: 1 }}
                    >
                      {s.name.charAt(0)}
                    </Avatar>
                  </TableCell>
                  <TableCell component="th" scope="row">
                    <Link
                      to={`/student/${s._id}`}
                      style={{
                        textDecoration: "none",
                        color: "#667eea",
                        fontWeight: 600,
                      }}
                    >
                      {s.name}
                    </Link>
                  </TableCell>
                  <TableCell>{s.branch || "-"}</TableCell>
                  <TableCell>{s.company || "-"}</TableCell>
                  <TableCell align="right">
                    {s.package ? `₹${s.package} LPA` : "-"}
                  </TableCell>
                  <TableCell>{s.year || "-"}</TableCell>
                  <TableCell>
                    <Chip
                      label={s.placed ? "Placed ✓" : "Not Placed"}
                      color={s.placed ? "success" : "default"}
                      size="small"
                      variant={s.placed ? "filled" : "outlined"}
                    />
                  </TableCell>
                  <TableCell>
                    {user && (
                      <Button
                        startIcon={<EditIcon />}
                        size="small"
                        component={Link}
                        to={`/edit-student/${s._id}`}
                        sx={{ color: "#667eea" }}
                      >
                        Edit
                      </Button>
                    )}
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={8} align="center" sx={{ py: 4 }}>
                  <Typography variant="body2" color="textSecondary">
                    No students found matching your filters. Try adjusting your search criteria.
                  </Typography>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
}

export default Dashboard;
