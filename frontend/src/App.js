import React, { useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { ThemeProvider, CssBaseline, Container, Grid } from "@mui/material";
import theme from "./theme";

// Components
import Login from "./components/Login";
import Register from "./components/Register";
import Dashboard from "./components/Dashboard";
import AddStudent from "./components/AddStudent";
import Analytics from "./components/Analytics";
import EditStudent from "./components/EditStudent";
import StudentProfile from "./components/StudentProfile";
import Header from "./components/Header";

function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("authToken");
    const userData = localStorage.getItem("user");
    if (token && userData) {
      setUser(JSON.parse(userData));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("authToken");
    localStorage.removeItem("user");
    setUser(null);
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <Header user={user} handleLogout={handleLogout} />
        <Container maxWidth="lg" sx={{ mt: 4 }}>
          <Routes>
            <Route path="/login" element={<Login setUser={setUser} />} />
            <Route path="/register" element={<Register />} />
            
            {/* Protected Routes */}
            <Route path="/dashboard" element={user ? <DashboardLayout /> : <Navigate to="/login" />} />
            <Route path="/add-student" element={user ? <AddStudent /> : <Navigate to="/dashboard" />} />
            <Route path="/edit-student/:id" element={user ? <EditStudent /> : <Navigate to="/dashboard" />} />
            <Route path="/student/:id" element={user ? <StudentProfile /> : <Navigate to="/login" />} />

            <Route path="/" element={<Navigate to={user ? "/dashboard" : "/login"} />} />
          </Routes>
        </Container>
      </Router>
    </ThemeProvider>
  );
}

// A new component to structure the dashboard layout
const DashboardLayout = () => (
  <Grid container spacing={3}>
    <Grid item xs={12} md={4}>
      <Analytics />
    </Grid>
    <Grid item xs={12} md={8}>
      <Dashboard />
    </Grid>
  </Grid>
);

export default App;
