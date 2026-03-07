import React, { useState, useEffect } from "react";
import {
  Card,
  CardContent,
  Typography,
  Grid,
  TextField,
  Button,
  FormControlLabel,
  Checkbox,
  CircularProgress,
  Alert,
  Box,
  Avatar,
  Autocomplete,
} from "@mui/material";

function AddStudent() {
  const [student, setStudent] = useState({
    name: "",
    branch: "",
    company: "",
    package: "",
    year: "",
    placed: false,
    companiesAttended: "",
    image: "",
    gpa: "",
    tenthMarks: "",
    twelfthMarks: "",
    skills: "",
    projects: "",
    placementJourney: "",
  });
  const [companies, setCompanies] = useState([]);
  const [loadingCompanies, setLoadingCompanies] = useState(false);
  const [imagePreview, setImagePreview] = useState(null);
  const [resumeFile, setResumeFile] = useState(null);
  const [interviewExperiencePdfFile, setInterviewExperiencePdfFile] = useState(null); 
  const [status, setStatus] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    fetchCompanies();
  }, []);

  const fetchCompanies = async () => {
    setLoadingCompanies(true);
    try {
      const token = localStorage.getItem("authToken");
      const res = await fetch("http://127.0.0.1:5000/api/companies/all", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setCompanies(data);
    } catch (err) {
      console.error("Error fetching companies:", err);
    } finally {
      setLoadingCompanies(false);
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setStudent((prev) => ({ ...prev, [name]: type === "checkbox" ? checked : value }));
  };

  const handleCompanyChange = (event, newValue) => {
    setStudent((prev) => ({ ...prev, company: newValue ? newValue.name : "" }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setStudent({ ...student, image: reader.result });
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleResumeChange = (e) => {
    setResumeFile(e.target.files[0]);
  };

  const handleInterviewExperiencePdfChange = (e) => { // New handler for interview experience PDF
    setInterviewExperiencePdfFile(e.target.files[0]);
  };

  const submitData = async () => {
    setIsLoading(true);
    setStatus(null);
    try {
      const token = localStorage.getItem("authToken");
      const body = {
        ...student,
        companiesAttended: student.companiesAttended.split(",").map((c) => c.trim()).filter(c => c),
        skills: student.skills.split(",").map((s) => s.trim()).filter(s => s),
        projects: student.projects.split(",").map((p) => p.trim()).filter(p => p),
        placementJourney: student.placementJourney.split(",").map((p) => p.trim()).filter(p => p),
      };

      const res = await fetch("/api/students/add", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(body),
      });
      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.message || "Failed to add student");
      }
      const newStudent = await res.json(); // Get the newly created student data

      let successMessage = "Student added successfully!";
      let isWarning = false;

      // If a resume file is selected, upload it
      if (resumeFile) {
        const formData = new FormData();
        formData.append("resume", resumeFile);
        
        const uploadRes = await fetch(`/api/students/upload/resume/${newStudent._id}`, { // Use newStudent._id
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
          },
          body: formData,
        });

        if (!uploadRes.ok) {
          const uploadErrData = await uploadRes.json();
          console.error("Resume upload failed:", uploadErrData.message);
          successMessage += ` Resume upload failed: ${uploadErrData.message}.`;
          isWarning = true;
        } else {
          successMessage += " Resume uploaded successfully.";
        }
      }

      // If an interview experience PDF is selected, upload it
      if (interviewExperiencePdfFile) {
        const formData = new FormData();
        formData.append("interviewExperiencePdf", interviewExperiencePdfFile);
        
        const uploadIeRes = await fetch(`/api/students/upload/interview-experience/${newStudent._id}`, { // Use newStudent._id
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
          },
          body: formData,
        });

        if (!uploadIeRes.ok) {
          const uploadIeErrData = await uploadIeRes.json();
          console.error("Interview experience PDF upload failed:", uploadIeErrData.message);
          successMessage += ` Interview experience PDF upload failed: ${uploadIeErrData.message}.`;
          isWarning = true;
        } else {
          successMessage += " Interview experience PDF uploaded successfully.";
        }
      }

      setStatus({ type: isWarning ? "warning" : "success", message: successMessage });
      
      // Reset form
      setStudent({
        name: "", branch: "", company: "", package: "", year: "", placed: false,
        companiesAttended: "", image: "", gpa: "", tenthMarks: "", twelfthMarks: "",
        skills: "", projects: "", placementJourney: "",
      });
      setImagePreview(null);
      setResumeFile(null); // Clear resume file state
      setInterviewExperiencePdfFile(null); // Clear interview experience PDF file state
    } catch (err) {
      setStatus({ type: "error", message: err.message || "An network error occurred." });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card>
      <CardContent>
        <Typography variant="h5" gutterBottom>
          Add New Student
        </Typography>
        {status && (
          <Alert severity={status.type} sx={{ mb: 2 }}>
            {status.message}
          </Alert>
        )}
        <Grid container spacing={3}>
          {/* Personal Details */}
          <Grid item xs={12} sm={6}>
            <TextField fullWidth label="Name" name="name" value={student.name} onChange={handleChange} />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField fullWidth label="Branch" name="branch" value={student.branch} onChange={handleChange} />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField fullWidth label="Graduation Year" name="year" type="number" value={student.year} onChange={handleChange} />
          </Grid>

          {/* Academic Details */}
          <Grid item xs={12} sm={6}>
            <TextField fullWidth label="GPA/CGPA" name="gpa" type="number" value={student.gpa} onChange={handleChange} />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField fullWidth label="10th Marks (%)" name="tenthMarks" type="number" value={student.tenthMarks} onChange={handleChange} />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField fullWidth label="12th Marks (%)" name="twelfthMarks" type="number" value={student.twelfthMarks} onChange={handleChange} />
          </Grid>
          
          {/* Skills & Projects */}
          <Grid item xs={12}>
            <TextField fullWidth label="Technical Skills (comma-separated)" name="skills" value={student.skills} onChange={handleChange} />
          </Grid>
          <Grid item xs={12}>
            <TextField fullWidth label="Projects (comma-separated)" name="projects" value={student.projects} onChange={handleChange} />
          </Grid>

          {/* Placement Details */}
          <Grid item xs={12}>
            <FormControlLabel
              control={<Checkbox name="placed" checked={student.placed} onChange={handleChange} />}
              label="Placed"
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <Autocomplete
              fullWidth
              options={companies}
              getOptionLabel={(option) => typeof option === 'string' ? option : (option.name || "")}
              value={companies.find(c => c.name === student.company) || null}
              onChange={(event, newValue) => {
                setStudent((prev) => ({ ...prev, company: newValue ? newValue.name : "" }));
              }}
              disabled={!student.placed}
              renderInput={(params) => (
                <TextField 
                  {...params} 
                  label="Company" 
                  helperText={!student.placed ? "Enable 'Placed' to select a company" : "Pick a linked company"} 
                />
              )}
              freeSolo={true} // Allow manual typing if the company is not yet added
              onInputChange={(event, newInputValue) => {
                if (event && event.type === 'change') {
                  setStudent((prev) => ({ ...prev, company: newInputValue }));
                }
              }}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField fullWidth label="Package (LPA)" name="package" type="number" value={student.package} onChange={handleChange} disabled={!student.placed} />
          </Grid>
          <Grid item xs={12}>
            <TextField fullWidth label="Companies Attended (comma-separated)" name="companiesAttended" value={student.companiesAttended} onChange={handleChange} />
          </Grid>
           <Grid item xs={12}>
            <TextField fullWidth multiline rows={3} label="Placement Journey (comma-separated events)" name="placementJourney" value={student.placementJourney} onChange={handleChange} />
          </Grid>

          {/* Image Upload */}
          <Grid item xs={12}>
              <Box display="flex" alignItems="center">
                <Button variant="outlined" component="label">
                  Upload Photo
                  <input type="file" hidden accept="image/*" onChange={handleImageChange} />
                </Button>
                {imagePreview && <Avatar src={imagePreview} sx={{ ml: 2, width: 56, height: 56, borderRadius: 2 }} variant="rounded" />}
              </Box>
          </Grid>

          {/* Resume Upload */}
          <Grid item xs={12}>
            <Button variant="outlined" component="label">
              Upload Resume (PDF, DOC, DOCX)
              <input type="file" hidden accept=".pdf,.doc,.docx" onChange={handleResumeChange} />
            </Button>
            {resumeFile && <Typography variant="body2" sx={{ ml: 2, display: 'inline' }}>{resumeFile.name}</Typography>}
          </Grid>

          {/* Interview Experience PDF Upload */}
          <Grid item xs={12}>
            <Button variant="outlined" component="label">
              Upload Interview Experience (PDF)
              <input type="file" hidden accept=".pdf" onChange={handleInterviewExperiencePdfChange} />
            </Button>
            {interviewExperiencePdfFile && <Typography variant="body2" sx={{ ml: 2, display: 'inline' }}>{interviewExperiencePdfFile.name}</Typography>}
          </Grid>

          {/* Submit Button */}
          <Grid item xs={12}>
            <Button
              variant="contained"
              color="primary"
              onClick={submitData}
              disabled={isLoading}
              startIcon={isLoading ? <CircularProgress size={20} /> : null}
            >
              {isLoading ? "Adding Student..." : "Add Student"}
            </Button>
          </Grid>
        </Grid>
      </CardContent>
    </Card>
  );
}

export default AddStudent;
