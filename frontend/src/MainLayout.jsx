import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

// --- Fake authentication ---
const isAuthenticated = false; // change to true to simulate login

// --- Pages ---
function Home() {
  return <h2> Home (Public)</h2>;
}

function Login() {
  return <h2> Login Page</h2>;
}

function Dashboard() {
  return <h2> Dashboard (Protected)</h2>;
}

// --- Protected Route Wrapper ---
function PrivateRoute({ children }) {
  return isAuthenticated ? children : <Navigate to="/login" />;
}

// --- App Router ---
export default function MainLayout() {
  return (
    <Router>
      <Routes>
        {/* Public Route */}
        <Route path="/" element={<Home />} />

        {/* Login Page */}
        <Route path="/login" element={<Login />} />

        {/* Protected Route */}
        <Route
          path="/dashboard"
          element={
            <PrivateRoute>
              <Dashboard />
            </PrivateRoute>
          }
        />
      </Routes>
    </Router>
  );
}
