import React, { useState, useEffect } from "react";
import {
  Container,
  Typography,
  Grid,
  Paper,
  Box,
  Divider,
  Avatar,
  Chip,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Link as MuiLink,
  CircularProgress,
  IconButton,
  Card,
  Button,
} from "@mui/material";
import {
  Business as BusinessIcon,
  Language as LanguageIcon,
  LocationOn as LocationOnIcon,
  Email as EmailIcon,
  Phone as PhoneIcon,
  Work as WorkIcon,
  People as PeopleIcon,
  LinkedIn as LinkedInIcon,
  Twitter as TwitterIcon,
  ContactPage as ContactPageIcon,
  Timeline as TimelineIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  CloudUpload as UploadIcon,
  PictureAsPdf as PdfIcon,
} from "@mui/icons-material";
import { useParams, Link as RouterLink, useNavigate } from "react-router-dom";

const CompanyProfile = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [company, setCompany] = useState(null);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    const userData = localStorage.getItem("user");
    if (userData) {
      setUser(JSON.parse(userData));
    }

    fetchCompany();
  }, [id]);

  const fetchCompany = async () => {
    try {
      const token = localStorage.getItem("authToken");
      // Add timestamp to prevent caching issues
      const response = await fetch(`http://127.0.0.1:5000/api/companies/${id}?t=${Date.now()}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (!response.ok) throw new Error("Failed to fetch company details");
      const data = await response.json();
      setCompany(data);
    } catch (error) {
      console.error("Error fetching company details:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleUploadInterviewExperience = async (studentId, file) => {
    if (!file) return;
    
    const formData = new FormData();
    formData.append("interviewExperiencePdf", file);

    setUploading(true);
    try {
      const token = localStorage.getItem("authToken");
      const response = await fetch(`http://127.0.0.1:5000/api/students/upload/interview-experience/${studentId}`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Failed to upload interview experience");
      }

      alert("Interview experience uploaded successfully!");
      fetchCompany(); // Refresh company data to show updated student info
    } catch (error) {
      console.error("Error uploading interview experience:", error);
      alert(error.message);
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async () => {
    if (window.confirm("Are you sure you want to delete this company?")) {
      try {
        const token = localStorage.getItem("authToken");
        const response = await fetch(`http://127.0.0.1:5000/api/companies/delete/${id}`, {
          method: "DELETE",
          headers: { Authorization: `Bearer ${token}` }
        });
        
        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.error || errorData.message || "Failed to delete company");
        }
        
        navigate("/companies");
      } catch (error) {
        console.error("Error deleting company:", error);
        alert(error.message);
      }
    }
  };

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" height="80vh">
        <CircularProgress size={60} />
      </Box>
    );
  }

  if (!company) {
    return (
      <Container maxWidth="md" sx={{ mt: 4 }}>
        <Typography variant="h5" color="error" align="center">
          Company not found.
        </Typography>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Grid container spacing={4}>
        {/* Left Column: Basic Info & Contact */}
        <Grid item xs={12} md={4}>
          <Paper elevation={3} sx={{ p: 4, borderRadius: 2, textAlign: "center", position: "relative" }}>
            <Avatar
              src={company.logo}
              sx={{
                width: 120,
                height: 120,
                bgcolor: "#fff",
                fontSize: 60,
                mx: "auto",
                mb: 2,
                boxShadow: 2,
                border: "1px solid #eee",
                color: "primary.main",
              }}
              variant="rounded"
            >
              {company.name[0]}
            </Avatar>
            <Typography variant="h4" fontWeight="bold" color="primary">
              {company.name}
            </Typography>
            <Typography variant="body1" color="textSecondary" sx={{ mt: 1, fontStyle: "italic" }}>
              {company.industry || "General Industry"}
            </Typography>
            
            <Box display="flex" justifyContent="center" gap={1} mt={2}>
              {company.socialMedia?.linkedin && (
                <IconButton color="primary" component="a" href={company.socialMedia.linkedin} target="_blank">
                  <LinkedInIcon />
                </IconButton>
              )}
              {company.socialMedia?.twitter && (
                <IconButton color="info" component="a" href={company.socialMedia.twitter} target="_blank">
                  <TwitterIcon />
                </IconButton>
              )}
            </Box>

            <Divider sx={{ my: 3 }} />

            <Box textAlign="left">
              <List dense>
                <ListItem sx={{ px: 0 }}>
                  <ListItemIcon sx={{ minWidth: 40 }}>
                    <LocationOnIcon color="action" />
                  </ListItemIcon>
                  <ListItemText primary="Location" secondary={company.location || "Not specified"} />
                </ListItem>
                <ListItem sx={{ px: 0 }}>
                  <ListItemIcon sx={{ minWidth: 40 }}>
                    <LanguageIcon color="action" />
                  </ListItemIcon>
                  <ListItemText 
                    primary="Website" 
                    secondary={
                      company.website ? (
                        <MuiLink href={company.website} target="_blank" underline="hover">
                          {company.website.replace(/^https?:\/\//, '')}
                        </MuiLink>
                      ) : "None"
                    } 
                  />
                </ListItem>
              </List>

              <Typography variant="subtitle1" fontWeight="bold" color="primary" mt={3} display="flex" alignItems="center">
                <ContactPageIcon sx={{ mr: 1, fontSize: 20 }} /> Recruitment Contact
              </Typography>
              <List dense>
                <ListItem sx={{ px: 0 }}>
                  <ListItemIcon sx={{ minWidth: 40 }}>
                    <PeopleIcon color="action" />
                  </ListItemIcon>
                  <ListItemText 
                    primary={company.contactPerson?.name || "N/A"} 
                    secondary={company.contactPerson?.designation || "No Designation"} 
                  />
                </ListItem>
                <ListItem sx={{ px: 0 }}>
                  <ListItemIcon sx={{ minWidth: 40 }}>
                    <EmailIcon color="action" />
                  </ListItemIcon>
                  <ListItemText primary="Email" secondary={company.contactPerson?.email || "N/A"} />
                </ListItem>
                <ListItem sx={{ px: 0 }}>
                  <ListItemIcon sx={{ minWidth: 40 }}>
                    <PhoneIcon color="action" />
                  </ListItemIcon>
                  <ListItemText primary="Phone" secondary={company.contactPerson?.phone || "N/A"} />
                </ListItem>
              </List>

              {user && (
                <Box mt={4}>
                  <Button
                    fullWidth
                    variant="contained"
                    startIcon={<EditIcon />}
                    component={RouterLink}
                    to={`/edit-company/${company._id}`}
                  >
                    Edit Company Details
                  </Button>
                </Box>
              )}
            </Box>
          </Paper>
        </Grid>

        {/* Right Column: Detailed Info & History */}
        <Grid item xs={12} md={8}>
          <Paper elevation={3} sx={{ p: 4, borderRadius: 2, height: "100%" }}>
            <Box mb={4}>
              <Typography variant="h5" fontWeight="bold" gutterBottom display="flex" alignItems="center">
                <BusinessIcon sx={{ mr: 1 }} color="primary" /> About the Company
              </Typography>
              <Typography variant="body1" color="textPrimary" sx={{ lineHeight: 1.8, whiteSpace: "pre-line" }}>
                {company.description || "No description available for this company."}
              </Typography>
            </Box>

            <Divider sx={{ my: 4 }} />

            <Box mb={4}>
              <Typography variant="h5" fontWeight="bold" gutterBottom display="flex" alignItems="center">
                <TimelineIcon sx={{ mr: 1 }} color="primary" /> Hiring History
              </Typography>
              {company.hiringHistory && company.hiringHistory.length > 0 ? (
                <TableContainer>
                  <Table size="small">
                    <TableHead>
                      <TableRow sx={{ bgcolor: "grey.100" }}>
                        <TableCell sx={{ fontWeight: "bold" }}>Year</TableCell>
                        <TableCell sx={{ fontWeight: "bold" }}>Positions</TableCell>
                        <TableCell sx={{ fontWeight: "bold" }} align="right">Students Placed</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {company.hiringHistory.map((record, index) => (
                        <TableRow key={index} hover>
                          <TableCell>{record.year}</TableCell>
                          <TableCell>
                            {Array.isArray(record.positions) 
                              ? record.positions.map((p, i) => (
                                  <Chip key={i} label={p} size="small" sx={{ mr: 0.5, mb: 0.5 }} />
                                ))
                              : record.positions}
                          </TableCell>
                          <TableCell align="right">
                            <Chip 
                              label={record.numberOfStudentsPlaced} 
                              color="primary" 
                              variant="outlined" 
                              size="small" 
                            />
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              ) : (
                <Typography variant="body2" color="textSecondary">
                  No hiring history data available.
                </Typography>
              )}
            </Box>

            <Divider sx={{ my: 4 }} />

            <Box>
              <Typography variant="h5" fontWeight="bold" gutterBottom display="flex" alignItems="center">
                <PeopleIcon sx={{ mr: 1 }} color="primary" /> Placed Students
              </Typography>
              {company.placedStudents && company.placedStudents.length > 0 ? (
                <Grid container spacing={2} sx={{ mt: 1 }}>
                  {company.placedStudents.map((student) => (
                    <Grid item xs={12} sm={6} key={student._id}>
                      <Card variant="outlined" sx={{ 
                        p: 2, 
                        display: "flex", 
                        flexDirection: "column",
                        gap: 1.5,
                        transition: "box-shadow 0.2s",
                        "&:hover": { boxShadow: 2 }
                      }}>
                        <Box
                          component={RouterLink}
                          to={`/student/${student._id}`}
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            textDecoration: "none",
                            color: "inherit",
                          }}
                        >
                          <Avatar sx={{ mr: 2 }}>{student.name[0]}</Avatar>
                          <Box>
                            <Typography variant="subtitle2" fontWeight="bold">{student.name}</Typography>
                            <Typography variant="caption" color="textSecondary">{student.branch} | {student.year}</Typography>
                          </Box>
                        </Box>

                        <Box display="flex" gap={1} flexWrap="wrap">
                          {student.interviewExperiencePdf ? (
                            <Button
                              variant="outlined"
                              size="small"
                              startIcon={<PdfIcon />}
                              component="a"
                              href={`http://127.0.0.1:5000${student.interviewExperiencePdf}`}
                              target="_blank"
                              sx={{ flexGrow: 1 }}
                            >
                              View Experience
                            </Button>
                          ) : (
                            <Typography variant="caption" color="textSecondary" sx={{ flexGrow: 1, display: 'flex', alignItems: 'center' }}>
                              No experience uploaded
                            </Typography>
                          )}

                          {user && (
                            <Box sx={{ flexGrow: 0 }}>
                              <input
                                accept="application/pdf"
                                style={{ display: 'none' }}
                                id={`upload-ie-${student._id}`}
                                type="file"
                                onChange={(e) => handleUploadInterviewExperience(student._id, e.target.files[0])}
                                disabled={uploading}
                              />
                              <label htmlFor={`upload-ie-${student._id}`}>
                                <Button
                                  variant="contained"
                                  size="small"
                                  component="span"
                                  startIcon={<UploadIcon />}
                                  disabled={uploading}
                                  sx={{ minWidth: 120 }}
                                >
                                  {uploading ? "Uploading..." : "Upload IE"}
                                </Button>
                              </label>
                            </Box>
                          )}
                        </Box>
                      </Card>
                    </Grid>
                  ))}
                </Grid>
              ) : (
                <Typography variant="body2" color="textSecondary">
                  No student records linked to this company yet.
                </Typography>
              )}
            </Box>
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
};

export default CompanyProfile;
