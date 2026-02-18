import React, { useState, useEffect } from "react";
import { useParams, Link as RouterLink } from "react-router-dom";
import {
  Card,
  CardContent,
  Typography,
  Grid,
  Avatar,
  Chip,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Divider,
  Box,
  Skeleton,
  Alert,
  Button,
} from "@mui/material";
import {
  School as SchoolIcon,
  Work as WorkIcon,
  Business as BusinessIcon,
  Event as EventIcon,
  Star as StarIcon,
  Timeline as TimelineIcon,
} from "@mui/icons-material";

const DetailItem = ({ icon, primary, secondary }) => (
  <ListItem>
    <ListItemIcon>{icon}</ListItemIcon>
    <ListItemText primary={primary} secondary={secondary} />
  </ListItem>
);

const StudentProfile = () => {
  const { id } = useParams();
  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [user, setUser] = useState(null);


  useEffect(() => {
    const userData = localStorage.getItem("user");
    if (userData) {
      setUser(JSON.parse(userData));
    }

    const fetchStudent = async () => {
      setLoading(true);
      try {
        const token = localStorage.getItem("authToken");
        const res = await fetch(`/api/students/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!res.ok) throw new Error(`Error: ${res.status} ${res.statusText}`);
        const data = await res.json();
        setStudent(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchStudent();
  }, [id]);

  if (loading) {
    return (
      <Card>
        <CardContent>
          <Grid container spacing={3}>
            <Grid item xs={12} md={4} sx={{ display: 'flex', justifyContent: 'center' }}>
              <Skeleton variant="rounded" width={150} height={150} />
            </Grid>
            <Grid item xs={12} md={8}>
              <Skeleton variant="text" width="60%" height={40} />
              <Skeleton variant="text" width="40%" />
              <Skeleton variant="text" width="50%" />
            </Grid>
          </Grid>
          <Divider sx={{ my: 3 }} />
          <Grid container spacing={2}>
              {[...Array(6)].map((_,i) =>(
                <Grid item xs={12} md={6} key={i}>
                    <Skeleton variant="rectangular" height={60} />
                </Grid>
              ))}
          </Grid>
        </CardContent>
      </Card>
    );
  }

  if (error) return <Alert severity="error">Error: {error}</Alert>;
  if (!student) return <Alert severity="warning">Student not found.</Alert>;

  return (
    <Card>
      <CardContent>
        {/* Header */}
        <Grid container spacing={3} alignItems="center">
          <Grid item xs={12} md={3} sx={{ display: 'flex', justifyContent: 'center' }}>
            <Avatar src={student.image} sx={{ width: 150, height: 150, fontSize: '4rem', borderRadius: 2 }} variant="rounded">
              {student.name.charAt(0)}
            </Avatar>
          </Grid>
          <Grid item xs={12} md={9}>
            <Typography variant="h4" component="h1" gutterBottom>
              {student.name}
            </Typography>
            <Typography variant="h6" color="text.secondary">
              {student.branch} - {student.year}
            </Typography>
            <Chip
              label={student.placed ? "Placed" : "Not Placed"}
              color={student.placed ? "success" : "error"}
              sx={{ mt: 1 }}
            />
             {user && (user.role === 'admin' || user.role === 'placement_officer') && (
                <Button component={RouterLink} to={`/edit-student/${student._id}`} variant="outlined" sx={{ml: 2, mt: 1}}>Edit Profile</Button>
            )}
          </Grid>
        </Grid>
        
        <Divider sx={{ my: 3 }} />

        {/* Details Grid */}
        <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
                 <Typography variant="h6" gutterBottom>Academic Details</Typography>
                 <List dense>
                    <DetailItem icon={<SchoolIcon />} primary="GPA / CGPA" secondary={student.gpa || 'N/A'} />
                    <DetailItem icon={<SchoolIcon />} primary="10th Marks" secondary={student.tenthMarks ? `${student.tenthMarks}%` : 'N/A'} />
                    <DetailItem icon={<SchoolIcon />} primary="12th Marks" secondary={student.twelfthMarks ? `${student.twelfthMarks}%` : 'N/A'} />
                    {student.resume && (() => {
                                        const backendBaseUrl = "http://127.0.0.1:5000"; // Assuming backend runs on 5000
                                        const resumeUrl = `${backendBaseUrl}${student.resume}`;
                                        return (
                                          <ListItem>
                                            <ListItemIcon><WorkIcon /></ListItemIcon>
                                            <ListItemText
                                              primary={
                                                <Button
                                                  variant="outlined"
                                                  size="small"
                                                  component="a"
                                                  href={resumeUrl}
                                                  target="_blank"
                                                  rel="noopener noreferrer"
                                                >
                                                  View Resume
                                                </Button>
                                              }
                                              secondary="Click to view student's resume"
                                            />
                                          </ListItem>
                                        );
                                      })()}
                    {student.interviewExperiencePdf && (() => {
                                        const backendBaseUrl = "http://127.0.0.1:5000"; // Assuming backend runs on 5000
                                        const interviewExperienceUrl = `${backendBaseUrl}${student.interviewExperiencePdf}`;
                                        return (
                                          <ListItem>
                                            <ListItemIcon><BusinessIcon /></ListItemIcon> {/* Using BusinessIcon for now, can be changed */}
                                            <ListItemText
                                              primary={
                                                <Button
                                                  variant="outlined"
                                                  size="small"
                                                  component="a"
                                                  href={interviewExperienceUrl}
                                                  target="_blank"
                                                  rel="noopener noreferrer"
                                                >
                                                  View Interview Experience
                                                </Button>
                                              }
                                              secondary="Click to view student's interview experience"
                                            />
                                          </ListItem>
                                        );
                                      })()}
                 </List>
            </Grid>
             {student.placed && (
                <Grid item xs={12} md={6}>
                    <Typography variant="h6" gutterBottom>Placement Details</Typography>
                    <List dense>
                        <DetailItem icon={<BusinessIcon />} primary="Company" secondary={student.company || 'N/A'} />
                        <DetailItem icon={<WorkIcon />} primary="Package" secondary={student.package ? `${student.package} LPA` : 'N/A'} />
                    </List>
                </Grid>
             )}
        </Grid>

        {/* Skills */}
        {student.skills && student.skills.length > 0 && (
          <Box mt={3}>
            <Typography variant="h6" gutterBottom>Skills</Typography>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
              {student.skills.map((skill, index) => (
                <Chip key={index} label={skill} variant="outlined" icon={<StarIcon />} />
              ))}
            </Box>
          </Box>
        )}

        {/* Projects */}
        {student.projects && student.projects.length > 0 && (
            <Box mt={3}>
                <Typography variant="h6" gutterBottom>Projects</Typography>
                <List dense>
                    {student.projects.map((project, index) => (
                        <ListItem key={index}>
                           <ListItemIcon><EventIcon /></ListItemIcon>
                           <ListItemText primary={project} />
                        </ListItem>
                    ))}
                </List>
            </Box>
        )}
        
        {/* Companies Attended */}
        {student.companiesAttended && student.companiesAttended.length > 0 && (
            <Box mt={3}>
                <Typography variant="h6" gutterBottom>Companies Attended</Typography>
                <Typography variant="body1" color="text.secondary">
                    {student.companiesAttended.join(", ")}
                </Typography>
            </Box>
        )}
        
        {/* Placement Journey */}
        {student.placementJourney && student.placementJourney.length > 0 && (
          <Box mt={3}>
            <Typography variant="h6" gutterBottom>Placement Journey</Typography>
            <List>
              {student.placementJourney.map((event, index) => (
                <ListItem key={index}>
                  <ListItemIcon><TimelineIcon /></ListItemIcon>
                  <ListItemText primary={event} />
                </ListItem>
              ))}
            </List>
          </Box>
        )}

      </CardContent>
    </Card>
  );
};

export default StudentProfile;
