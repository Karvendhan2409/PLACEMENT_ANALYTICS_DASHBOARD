import React, { useState, useEffect } from "react";
import {
  Container,
  Typography,
  TextField,
  Button,
  Grid,
  Paper,
  Box,
  Divider,
  IconButton,
  List,
  ListItem,
  ListItemText,
  ListItemSecondaryAction,
  Card,
  Avatar,
  Autocomplete,
  CircularProgress,
  ListItemAvatar,
} from "@mui/material";
import {
  Add as AddIcon,
  Delete as DeleteIcon,
  Business as BusinessIcon,
  ContactPhone as ContactPhoneIcon,
  History as HistoryIcon,
  CloudUpload as CloudUploadIcon,
  Language as LanguageIcon,
  People as PeopleIcon,
} from "@mui/icons-material";
import { useParams, useNavigate } from "react-router-dom";

const AddCompany = () => {
  const { id } = useParams();
  const isEdit = !!id;
  const navigate = useNavigate();

  const [company, setCompany] = useState({
    name: "",
    website: "",
    description: "",
    logo: "",
    location: "",
    industry: "",
    contactPerson: {
      name: "",
      email: "",
      phone: "",
      designation: "",
    },
    hiringHistory: [],
    socialMedia: {
      linkedin: "",
      twitter: "",
    },
  });

  const [imagePreview, setImagePreview] = useState(null);
  const [placedStudents, setPlacedStudents] = useState([]);
  const [allStudents, setAllStudents] = useState([]);
  const [loadingStudents, setLoadingStudents] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState(null);

  const [newHiringRecord, setNewHiringRecord] = useState({
    year: new Date().getFullYear(),
    positions: "",
    numberOfStudentsPlaced: 0,
    averagePackage: 0,
  });

  useEffect(() => {
    if (isEdit) {
      fetchCompanyData();
    }
    fetchAllStudents();
  }, [id]);

  const fetchAllStudents = async () => {
    setLoadingStudents(true);
    try {
      const token = localStorage.getItem("authToken");
      const response = await fetch("http://127.0.0.1:5000/api/students/all", {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (!response.ok) throw new Error("Failed to fetch students");
      const data = await response.json();
      setAllStudents(data);
    } catch (error) {
      console.error("Error fetching students:", error);
    } finally {
      setLoadingStudents(false);
    }
  };

  const fetchCompanyData = async () => {
    try {
      const token = localStorage.getItem("authToken");
      const response = await fetch(`http://127.0.0.1:5000/api/companies/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (!response.ok) throw new Error("Failed to fetch company data");
      const data = await response.json();
      
      // Ensure nested objects exist to avoid controlled/uncontrolled component warnings
      setCompany({
        ...data,
        contactPerson: {
          name: data.contactPerson?.name || "",
          email: data.contactPerson?.email || "",
          phone: data.contactPerson?.phone || "",
          designation: data.contactPerson?.designation || "",
        },
        socialMedia: {
          linkedin: data.socialMedia?.linkedin || "",
          twitter: data.socialMedia?.twitter || "",
        },
        hiringHistory: data.hiringHistory || [],
        logo: data.logo || "",
        description: data.description || "",
        website: data.website || "",
        location: data.location || "",
        industry: data.industry || "",
      });
      
      if (data.logo) {
        setImagePreview(data.logo);
      }

      if (data.placedStudents) {
        setPlacedStudents(data.placedStudents);
      }
    } catch (error) {
      console.error("Error fetching company data:", error);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    if (name.includes(".")) {
      const [parent, child] = name.split(".");
      setCompany((prev) => ({
        ...prev,
        [parent]: {
          ...(prev[parent] || {}),
          [child]: value,
        },
      }));
    } else {
      setCompany((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  const handleLogoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setCompany({ ...company, logo: reader.result });
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleHiringRecordChange = (e) => {
    const { name, value } = e.target;
    setNewHiringRecord((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const addHiringRecord = () => {
    if (newHiringRecord.year && newHiringRecord.numberOfStudentsPlaced >= 0) {
      const formattedRecord = {
        ...newHiringRecord,
        positions: typeof newHiringRecord.positions === 'string' 
          ? newHiringRecord.positions.split(",").map((p) => p.trim()).filter(p => p)
          : newHiringRecord.positions,
        numberOfStudentsPlaced: Number(newHiringRecord.numberOfStudentsPlaced),
        averagePackage: Number(newHiringRecord.averagePackage),
        year: Number(newHiringRecord.year)
      };

      setCompany((prev) => ({
        ...prev,
        hiringHistory: [...(prev.hiringHistory || []), formattedRecord],
      }));

      setNewHiringRecord({
        year: new Date().getFullYear(),
        positions: "",
        numberOfStudentsPlaced: 0,
        averagePackage: 0,
      });
    }
  };

  const removeHiringRecord = (index) => {
    setCompany((prev) => ({
      ...prev,
      hiringHistory: prev.hiringHistory.filter((_, i) => i !== index),
    }));
  };

  const addStudentToCompany = () => {
    if (selectedStudent) {
      if (placedStudents.find(s => s._id === selectedStudent._id)) {
        alert("Student already added");
        return;
      }
      setPlacedStudents([...placedStudents, selectedStudent]);
      setSelectedStudent(null);
    }
  };

  const removeStudentFromCompany = (studentId) => {
    setPlacedStudents(placedStudents.filter(s => s._id !== studentId));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("authToken");
      
      // Sanitize data: remove fields that should not be sent to backend
      const { _id, __v, placedStudents: existingPlacedStudents, createdAt, ...payload } = company;

      // Include the IDs of placed students so the backend can update them
      payload.studentIds = placedStudents.map(s => s._id);

      const url = isEdit 
        ? `http://127.0.0.1:5000/api/companies/update/${id}`
        : "http://127.0.0.1:5000/api/companies/add";
      
      const method = isEdit ? "PUT" : "POST";

      const response = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || errorData.message || "Error saving company data");
      }

      navigate("/companies");
    } catch (error) {
      console.error("Error saving company:", error);
      alert(error.message);
    }
  };

  return (
    <Container maxWidth="md" sx={{ mt: 4, mb: 4 }}>
      <Paper elevation={3} sx={{ p: 4, borderRadius: 2 }}>
        <Typography variant="h4" gutterBottom fontWeight="bold" color="primary">
          {isEdit ? "Edit Company Profile" : "Add New Company"}
        </Typography>
        <Divider sx={{ mb: 4 }} />

        <form onSubmit={handleSubmit}>
          <Grid container spacing={3}>
            {/* General Info Section */}
            <Grid item xs={12}>
              <Box display="flex" alignItems="center" mb={2}>
                <BusinessIcon color="primary" sx={{ mr: 1 }} />
                <Typography variant="h6" fontWeight="bold">Company Information</Typography>
              </Box>
            </Grid>

            {/* Logo Upload */}
            <Grid item xs={12}>
              <Box display="flex" alignItems="center" gap={3} mb={2}>
                <Avatar
                  src={imagePreview}
                  variant="rounded"
                  sx={{ width: 100, height: 100, border: '1px solid #eee', bgcolor: '#fff' }}
                >
                  <BusinessIcon sx={{ fontSize: 60, color: 'primary.main' }} />
                </Avatar>
                <Button
                  variant="outlined"
                  component="label"
                  startIcon={<CloudUploadIcon />}
                >
                  Upload Logo
                  <input
                    type="file"
                    hidden
                    accept="image/*"
                    onChange={handleLogoChange}
                  />
                </Button>
                {imagePreview && (
                  <Button 
                    color="error" 
                    onClick={() => {
                      setImagePreview(null);
                      setCompany({...company, logo: ""});
                    }}
                  >
                    Remove
                  </Button>
                )}
              </Box>
            </Grid>

            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Company Name"
                name="name"
                value={company.name}
                onChange={handleInputChange}
                required
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Website URL"
                name="website"
                placeholder="https://example.com"
                value={company.website}
                onChange={handleInputChange}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Industry"
                name="industry"
                value={company.industry}
                onChange={handleInputChange}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Location"
                name="location"
                value={company.location}
                onChange={handleInputChange}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Company Description"
                name="description"
                multiline
                rows={3}
                value={company.description}
                onChange={handleInputChange}
              />
            </Grid>

            {/* Social Media Section */}
            <Grid item xs={12}>
              <Box display="flex" alignItems="center" mb={2} mt={2}>
                <LanguageIcon color="primary" sx={{ mr: 1 }} />
                <Typography variant="h6" fontWeight="bold">Social Media Presence</Typography>
              </Box>
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="LinkedIn URL"
                name="socialMedia.linkedin"
                value={company.socialMedia.linkedin}
                onChange={handleInputChange}
                placeholder="https://linkedin.com/company/..."
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Twitter URL"
                name="socialMedia.twitter"
                value={company.socialMedia.twitter}
                onChange={handleInputChange}
                placeholder="https://twitter.com/..."
              />
            </Grid>

            {/* Contact Person Section */}
            <Grid item xs={12}>
              <Box display="flex" alignItems="center" mb={2} mt={2}>
                <ContactPhoneIcon color="primary" sx={{ mr: 1 }} />
                <Typography variant="h6" fontWeight="bold">Recruitment Contact Person</Typography>
              </Box>
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Contact Name"
                name="contactPerson.name"
                value={company.contactPerson.name}
                onChange={handleInputChange}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Designation"
                name="contactPerson.designation"
                value={company.contactPerson.designation}
                onChange={handleInputChange}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Email"
                type="email"
                name="contactPerson.email"
                value={company.contactPerson.email}
                onChange={handleInputChange}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Phone Number"
                name="contactPerson.phone"
                value={company.contactPerson.phone}
                onChange={handleInputChange}
              />
            </Grid>

            {/* Hiring History Section */}
            <Grid item xs={12}>
              <Box display="flex" alignItems="center" mb={2} mt={2}>
                <HistoryIcon color="primary" sx={{ mr: 1 }} />
                <Typography variant="h6" fontWeight="bold">Hiring History (Stats)</Typography>
              </Box>
            </Grid>
            <Grid item xs={12}>
              <Card variant="outlined" sx={{ p: 2, mb: 2, bgcolor: "grey.50" }}>
                <Grid container spacing={2} alignItems="flex-end">
                  <Grid item xs={12} sm={3}>
                    <TextField
                      fullWidth
                      label="Year"
                      type="number"
                      name="year"
                      size="small"
                      value={newHiringRecord.year}
                      onChange={handleHiringRecordChange}
                    />
                  </Grid>
                  <Grid item xs={12} sm={5}>
                    <TextField
                      fullWidth
                      label="Positions (comma separated)"
                      name="positions"
                      size="small"
                      value={newHiringRecord.positions}
                      onChange={handleHiringRecordChange}
                    />
                  </Grid>
                  <Grid item xs={12} sm={2}>
                    <TextField
                      fullWidth
                      label="Count"
                      type="number"
                      name="numberOfStudentsPlaced"
                      size="small"
                      value={newHiringRecord.numberOfStudentsPlaced}
                      onChange={handleHiringRecordChange}
                    />
                  </Grid>
                  <Grid item xs={12} sm={2}>
                    <Button
                      fullWidth
                      variant="contained"
                      color="secondary"
                      onClick={addHiringRecord}
                      startIcon={<AddIcon />}
                    >
                      Add
                    </Button>
                  </Grid>
                </Grid>
              </Card>

              {company.hiringHistory.length > 0 && (
                <List sx={{ bgcolor: "background.paper", borderRadius: 1, border: "1px solid #ddd", mb: 2 }}>
                  {company.hiringHistory.map((record, index) => (
                    <ListItem key={index} divider={index !== company.hiringHistory.length - 1}>
                      <ListItemText
                        primary={`${record.year} - ${record.numberOfStudentsPlaced} students placed`}
                        secondary={`Positions: ${Array.isArray(record.positions) ? record.positions.join(", ") : record.positions}`}
                      />
                      <ListItemSecondaryAction>
                        <IconButton edge="end" color="error" onClick={() => removeHiringRecord(index)}>
                          <DeleteIcon />
                        </IconButton>
                      </ListItemSecondaryAction>
                    </ListItem>
                  ))}
                </List>
              )}
            </Grid>

            {/* Placed Students Management Section */}
            <Grid item xs={12}>
              <Box display="flex" alignItems="center" mb={2} mt={2}>
                <PeopleIcon color="primary" sx={{ mr: 1 }} />
                <Typography variant="h6" fontWeight="bold">Placed Students Management</Typography>
              </Box>
              <Typography variant="body2" color="textSecondary" gutterBottom>
                Directly link student records to this company.
              </Typography>
            </Grid>

            <Grid item xs={12}>
              <Card variant="outlined" sx={{ p: 2, mb: 2, bgcolor: "grey.50" }}>
                <Grid container spacing={2} alignItems="center">
                  <Grid item xs={12} sm={9}>
                    <Autocomplete
                      fullWidth
                      options={allStudents}
                      getOptionLabel={(option) => 
                        `${option.name} (${option.branch}, ${option.year}) ${option.placed ? ` - Placed in ${option.company}` : " - Unplaced"}`
                      }
                      value={selectedStudent}
                      onChange={(event, newValue) => {
                        setSelectedStudent(newValue);
                      }}
                      loading={loadingStudents}
                      renderInput={(params) => (
                        <TextField
                          {...params}
                          label="Search Students"
                          variant="outlined"
                          size="small"
                          InputProps={{
                            ...params.InputProps,
                            endAdornment: (
                              <>
                                {loadingStudents ? <CircularProgress color="inherit" size={20} /> : null}
                                {params.InputProps.endAdornment}
                              </>
                            ),
                          }}
                        />
                      )}
                    />
                  </Grid>
                  <Grid item xs={12} sm={3}>
                    <Button
                      fullWidth
                      variant="contained"
                      color="primary"
                      onClick={addStudentToCompany}
                      disabled={!selectedStudent}
                      startIcon={<AddIcon />}
                    >
                      Link Student
                    </Button>
                  </Grid>
                </Grid>
              </Card>

              <List sx={{ bgcolor: "background.paper", borderRadius: 1, border: "1px solid #ddd" }}>
                {placedStudents.length > 0 ? (
                  placedStudents.map((student) => (
                    <ListItem key={student._id} divider>
                      <ListItemAvatar>
                        <Avatar src={student.image}>{student.name[0]}</Avatar>
                      </ListItemAvatar>
                      <ListItemText
                        primary={student.name}
                        secondary={`${student.branch} | ${student.year} | Package: ${student.package || 0} LPA`}
                      />
                      <ListItemSecondaryAction>
                        <IconButton edge="end" color="error" onClick={() => removeStudentFromCompany(student._id)}>
                          <DeleteIcon />
                        </IconButton>
                      </ListItemSecondaryAction>
                    </ListItem>
                  ))
                ) : (
                  <ListItem>
                    <ListItemText primary="No students linked yet." />
                  </ListItem>
                )}
              </List>
            </Grid>

            <Grid item xs={12} sx={{ mt: 4 }}>
              <Box display="flex" justifyContent="flex-end" gap={2}>
                <Button variant="outlined" onClick={() => navigate("/companies")}>
                  Cancel
                </Button>
                <Button variant="contained" type="submit" size="large" sx={{ px: 4 }}>
                  {isEdit ? "Update Company" : "Save Company"}
                </Button>
              </Box>
            </Grid>
          </Grid>
        </form>
      </Paper>
    </Container>
  );
};

export default AddCompany;
