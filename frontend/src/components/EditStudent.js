import React, { useState, useEffect } from "react";
import { useParams, useNavigate, Link as RouterLink } from "react-router-dom";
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
  Skeleton,
} from "@mui/material";

function EditStudent() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] =useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [resumeFile, setResumeFile] = useState(null);
  const [existingResume, setExistingResume] = useState(null);
  const [interviewExperiencePdfFile, setInterviewExperiencePdfFile] = useState(null); // New state for interview experience PDF
  const [existingInterviewExperiencePdf, setExistingInterviewExperiencePdf] = useState(null); // New state for existing interview experience PDF
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchStudent = async () => {
      setLoading(true);
      try {
        const token = localStorage.getItem("authToken");
        const res = await fetch(`/api/students/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!res.ok) throw new Error("Student not found");
        
        const data = await res.json();
        setFormData({
          ...data,
          companiesAttended: (data.companiesAttended || []).join(", "),
          skills: (data.skills || []).join(", "),
          projects: (data.projects || []).join(", "),
          placementJourney: (data.placementJourney || []).join(", "),
        });
        setImagePreview(data.image);
        setExistingResume(data.resume);
        setExistingInterviewExperiencePdf(data.interviewExperiencePdf); // Populate existing interview experience PDF
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchStudent();
  }, [id]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({ ...formData, [name]: type === "checkbox" ? checked : value });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData({ ...formData, image: reader.result });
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

  const handleSubmit = async () => {
    setIsSubmitting(true);
    setError("");
    try {
      const token = localStorage.getItem("authToken");
      const updateData = {
        ...formData,
        companiesAttended: formData.companiesAttended.split(",").map(c => c.trim()).filter(c => c),
        skills: formData.skills.split(",").map(s => s.trim()).filter(s => s),
        projects: formData.projects.split(",").map(p => p.trim()).filter(p => p),
        placementJourney: formData.placementJourney.split(",").map(p => p.trim()).filter(p => p),
      };

      const res = await fetch(`/api/students/update/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(updateData),
      });

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.error || "Failed to update student");
      }

      // If a resume file is selected, upload it separately
      if (resumeFile) {
        const formData = new FormData();
        formData.append("resume", resumeFile);
        
        const uploadRes = await fetch(`/api/students/upload/resume/${id}`, {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
          },
          body: formData,
        });

        if (!uploadRes.ok) {
          const uploadErrData = await uploadRes.json();
          console.error("Resume upload failed:", uploadErrData.message);
          setError("Student updated, but resume upload failed: " + uploadErrData.message);
          setIsSubmitting(false);
          return;
        }
      }

      // If an interview experience PDF is selected, upload it separately
      if (interviewExperiencePdfFile) {
        const formData = new FormData();
        formData.append("interviewExperiencePdf", interviewExperiencePdfFile);
        
        const uploadIeRes = await fetch(`/api/students/upload/interview-experience/${id}`, {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
          },
          body: formData,
        });

        if (!uploadIeRes.ok) {
          const uploadIeErrData = await uploadIeRes.json();
          console.error("Interview experience PDF upload failed:", uploadIeErrData.message);
          setError("Student updated, but interview experience PDF upload failed: " + uploadIeErrData.message);
          setIsSubmitting(false);
          return;
        }
      }

      navigate("/dashboard");
    } catch (err) {
      setError(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };
  
  if (loading) {
    return (
      <Card>
        <CardContent>
          <Typography variant="h5" gutterBottom>
            <Skeleton width="40%" />
          </Typography>
          <Grid container spacing={3}>
            {[...Array(10)].map((_, i) => (
              <Grid item xs={12} sm={6} key={i}>
                <Skeleton variant="rectangular" height={56} />
              </Grid>
            ))}
          </Grid>
        </CardContent>
      </Card>
    );
  }
  
  if (error && !formData) {
    return <Alert severity="error">{error}</Alert>;
  }

  return (
    <Card>
      <CardContent>
        <Typography variant="h5" gutterBottom>
          Edit Student: {formData.name}
        </Typography>
        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
        <Grid container spacing={3}>
            {/* Form fields identical to AddStudent, but populated with formData */}
            <Grid item xs={12} sm={6}>
              <TextField fullWidth label="Name" name="name" value={formData.name} onChange={handleChange} />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField fullWidth label="Branch" name="branch" value={formData.branch} onChange={handleChange} />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField fullWidth label="Graduation Year" name="year" type="number" value={formData.year} onChange={handleChange} />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField fullWidth label="GPA/CGPA" name="gpa" type="number" value={formData.gpa} onChange={handleChange} />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField fullWidth label="10th Marks (%)" name="tenthMarks" type="number" value={formData.tenthMarks} onChange={handleChange} />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField fullWidth label="12th Marks (%)" name="twelfthMarks" type="number" value={formData.twelfthMarks} onChange={handleChange} />
            </Grid>
            <Grid item xs={12}>
              <TextField fullWidth label="Technical Skills (comma-separated)" name="skills" value={formData.skills} onChange={handleChange} />
            </Grid>
            <Grid item xs={12}>
              <TextField fullWidth label="Projects (comma-separated)" name="projects" value={formData.projects} onChange={handleChange} />
            </Grid>
            <Grid item xs={12}>
              <FormControlLabel
                control={<Checkbox name="placed" checked={formData.placed} onChange={handleChange} />}
                label="Placed"
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField fullWidth label="Company" name="company" value={formData.company} onChange={handleChange} disabled={!formData.placed} />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField fullWidth label="Package (LPA)" name="package" type="number" value={formData.package} onChange={handleChange} disabled={!formData.placed} />
            </Grid>
            <Grid item xs={12}>
              <TextField fullWidth label="Companies Attended (comma-separated)" name="companiesAttended" value={formData.companiesAttended} onChange={handleChange} />
            </Grid>
            <Grid item xs={12}>
                <TextField fullWidth multiline rows={3} label="Placement Journey (comma-separated events)" name="placementJourney" value={formData.placementJourney} onChange={handleChange} />
            </Grid>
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
                {existingResume && !resumeFile && (
                  <Button
                    variant="text"
                    color="info"
                    component="a"
                    href={existingResume}
                    target="_blank"
                    rel="noopener noreferrer"
                    sx={{ ml: 2 }}
                  >
                    View Current Resume
                  </Button>
                )}
            </Grid>

            {/* Interview Experience PDF Upload */}
            <Grid item xs={12}>
                <Button variant="outlined" component="label">
                  Upload Interview Experience (PDF)
                  <input type="file" hidden accept=".pdf" onChange={handleInterviewExperiencePdfChange} />
                </Button>
                {interviewExperiencePdfFile && <Typography variant="body2" sx={{ ml: 2, display: 'inline' }}>{interviewExperiencePdfFile.name}</Typography>}
                {existingInterviewExperiencePdf && !interviewExperiencePdfFile && (
                  <Button
                    variant="text"
                    color="info"
                    component="a"
                    href={existingInterviewExperiencePdf}
                    target="_blank"
                    rel="noopener noreferrer"
                    sx={{ ml: 2 }}
                  >
                    View Current Interview Experience
                  </Button>
                )}
            </Grid>
            <Grid item xs={12}>
              <Box sx={{ display: 'flex', gap: 2 }}>
                <Button
                  variant="contained"
                  color="primary"
                  onClick={handleSubmit}
                  disabled={isSubmitting}
                  startIcon={isSubmitting ? <CircularProgress size={20} /> : null}
                >
                  {isSubmitting ? "Saving..." : "Save Changes"}
                </Button>
                <Button variant="outlined" component={RouterLink} to="/dashboard">
                  Cancel
                </Button>
              </Box>
            </Grid>
        </Grid>
      </CardContent>
    </Card>
  );
}

export default EditStudent;