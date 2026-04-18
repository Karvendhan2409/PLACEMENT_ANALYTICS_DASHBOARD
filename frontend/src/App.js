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
import CompanyList from "./components/CompanyList";
import AddCompany from "./components/AddCompany";
import CompanyProfile from "./components/CompanyProfile";
import Header from "./components/Header";

function App() {
  const [user, setUser] = useState(null);
  const [loadingAuth, setLoadingAuth] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("authToken");
    const userData = localStorage.getItem("user");
    if (token && userData) {
      setUser(JSON.parse(userData));
    }
    setLoadingAuth(false);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("authToken");
    localStorage.removeItem("user");
    setUser(null);
  };

  if (loadingAuth) {
    return (
      <ThemeProvider theme={theme}>
        <CssBaseline />
      </ThemeProvider>
    );
  }

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <Header user={user} handleLogout={handleLogout} />
        <Container maxWidth="lg" sx={{ mt: 4 }}>
          <Routes>
            <Route path="/login" element={user ? <Navigate to="/dashboard" /> : <Login setUser={setUser} />} />
            <Route path="/register" element={user ? <Navigate to="/dashboard" /> : <Register setUser={setUser} />} />
            
            {/* Protected Routes */}
            <Route path="/dashboard" element={user ? <DashboardLayout /> : <Navigate to="/login" />} />
            <Route path="/add-student" element={user ? <AddStudent /> : <Navigate to="/dashboard" />} />
            <Route path="/edit-student/:id" element={user ? <EditStudent /> : <Navigate to="/dashboard" />} />
            <Route path="/student/:id" element={user ? <StudentProfile /> : <Navigate to="/login" />} />
            
            {/* Company Routes */}
            <Route path="/companies" element={user ? <CompanyList /> : <Navigate to="/login" />} />
            <Route path="/add-company" element={user ? <AddCompany /> : <Navigate to="/login" />} />
            <Route path="/edit-company/:id" element={user ? <AddCompany /> : <Navigate to="/login" />} />
            <Route path="/company/:id" element={user ? <CompanyProfile /> : <Navigate to="/login" />} />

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
