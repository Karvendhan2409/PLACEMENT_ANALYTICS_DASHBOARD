import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Card,
  CardContent,
  Typography,
  Grid,
  Box,
  TextField,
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
  ToggleButton,
  ToggleButtonGroup,
} from "@mui/material";
import { Edit as EditIcon, Add as AddIcon } from "@mui/icons-material";

function Dashboard() {
  const [students, setStudents] = useState([]);
  const [filter, setFilter] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [minLPA, setMinLPA] = useState("");
  const [maxLPA, setMaxLPA] = useState("");
  const [user, setUser] = useState(null);
  const [studentLimit, setStudentLimit] = useState(56);

  useEffect(() => {
    const userData = localStorage.getItem("user");
    if (userData) {
      setUser(JSON.parse(userData));
    }
    loadStudents(filter, searchTerm, minLPA, maxLPA, studentLimit);
  }, [filter, searchTerm, minLPA, maxLPA]);

  const loadStudents = async (filter, search = "", minLPA = "", maxLPA = "", limit = null) => {
    try {
      const token = localStorage.getItem("authToken");
      let url = "/api/students/all";
      const params = new URLSearchParams();

      if (filter === "placed") params.append("placed", "true");
      else if (filter === "non-placed") params.append("placed", "false");
      if (search) params.append("search", search);
      if (minLPA) params.append("minLPA", minLPA);
      if (maxLPA) params.append("maxLPA", maxLPA);
      if (limit) params.append("limit", limit);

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
  
  const handleFilterChange = (event, newFilter) => {
    if (newFilter !== null) {
      setFilter(newFilter);
    }
  };

  return (
    <Card>
      <CardContent>
        <Typography variant="h5" component="div" gutterBottom>
          Placement Dashboard
        </Typography>

        {/* Filter and Search Controls */}
        <Box sx={{ mb: 4, display: 'flex', gap: 2, flexWrap: 'wrap' }}>
          <TextField
            label="Search by name, company, or branch"
            variant="outlined"
            size="small"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            sx={{ flexGrow: 1, minWidth: '200px' }}
          />
          <TextField
            label="Min LPA"
            type="number"
            variant="outlined"
            size="small"
            value={minLPA}
            onChange={(e) => setMinLPA(e.target.value)}
            sx={{ width: '120px' }}
          />
          <TextField
            label="Max LPA"
            type="number"
            variant="outlined"
            size="small"
            value={maxLPA}
            onChange={(e) => setMaxLPA(e.target.value)}
            sx={{ width: '120px' }}
          />
          <ToggleButtonGroup
            color="primary"
            value={filter}
            exclusive
            onChange={handleFilterChange}
            aria-label="Filter students"
            size="small"
          >
            <ToggleButton value="all">All</ToggleButton>
            <ToggleButton value="placed">Placed</ToggleButton>
            <ToggleButton value="non-placed">Not Placed</ToggleButton>
          </ToggleButtonGroup>
        </Box>

        {/* Add Student Button */}
        {user && (
            <Box sx={{ mb: 2, display: 'flex', justifyContent: 'flex-end' }}>
                <Button
                    variant="contained"
                    startIcon={<AddIcon />}
                    component={Link}
                    to="/add-student"
                >
                    Add Student
                </Button>
            </Box>
        )}

        {/* Students Table */}
        <TableContainer component={Paper}>
          <Table sx={{ minWidth: 650 }} aria-label="simple table">
            <TableHead>
              <TableRow>
                <TableCell>Photo</TableCell>
                <TableCell>Name</TableCell>
                <TableCell>Branch</TableCell>
                <TableCell>Company</TableCell>
                <TableCell align="right">Package (LPA)</TableCell>
                <TableCell>Year</TableCell>
                <TableCell>Status</TableCell>
                <TableCell>Action</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {students.length > 0 ? students.map((s) => (
                <TableRow key={s._id}>
                  <TableCell>
                    <Avatar src={s.image} alt={s.name} variant="rounded" sx={{ borderRadius: 2 }}>
                      {s.name.charAt(0)}
                    </Avatar>
                  </TableCell>
                  <TableCell component="th" scope="row">
                    <Link to={`/student/${s._id}`}>{s.name}</Link>
                  </TableCell>
                  <TableCell>{s.branch}</TableCell>
                  <TableCell>{s.company || "-"}</TableCell>
                  <TableCell align="right">{s.package ? s.package : "-"}</TableCell>
                  <TableCell>{s.year}</TableCell>
                  <TableCell>
                    <Chip
                      label={s.placed ? "Placed" : "Not Placed"}
                      color={s.placed ? "success" : "default"}
                      size="small"
                    />
                  </TableCell>
                  <TableCell>
                    {user && (
                      <Button
                        startIcon={<EditIcon />}
                        size="small"
                        component={Link}
                        to={`/edit-student/${s._id}`}
                      >
                        Edit
                      </Button>
                    )}
                  </TableCell>
                </TableRow>
              )) : (
                <TableRow>
                  <TableCell colSpan={8} align="center">
                    No students found.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </CardContent>
    </Card>
  );
}

export default Dashboard;
