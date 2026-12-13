import { Routes, Route } from "react-router-dom";

import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";

import Dashboard from "./pages/Dashboard";
import Startups from "./pages/Startups";
import Mentors from "./pages/Mentors";
import Investors from "./pages/Investors";
import Requests from "./pages/Requests";
import StartupAdvisor from "./pages/StartupAdvisor";
import BusinessPlan from "./pages/BusinessPlan";
import PitchDeck from "./pages/PitchDeck";

import Login from "./pages/Login";
import Register from "./pages/Register";

function Layout({ children }) {
  return (
    <div
      style={{
        display: "flex",
        minHeight: "100vh",
      }}
    >
      <Sidebar />

      <div
        style={{
          flex: 1,
          background: "#F8FAFC",
        }}
      >
        <Navbar />

        <div
          style={{
            padding: "20px",
          }}
        >
          {children}
        </div>
      </div>
    </div>
  );
}

function App() {
  return (
    <Routes>

      {/* Public Routes */}

      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Dashboard */}

      <Route
        path="/"
        element={
          <ProtectedRoute>
            <Layout>
              <Dashboard />
            </Layout>
          </ProtectedRoute>
        }
      />

      {/* Startups */}

      <Route
        path="/startups"
        element={
          <ProtectedRoute>
            <Layout>
              <Startups />
            </Layout>
          </ProtectedRoute>
        }
      />

      {/* Mentors */}

      <Route
        path="/mentors"
        element={
          <ProtectedRoute>
            <Layout>
              <Mentors />
            </Layout>
          </ProtectedRoute>
        }
      />

      {/* Investors */}

      <Route
        path="/investors"
        element={
          <ProtectedRoute>
            <Layout>
              <Investors />
            </Layout>
          </ProtectedRoute>
        }
      />

      {/* Requests */}

      <Route
        path="/requests"
        element={
          <ProtectedRoute>
            <Layout>
              <Requests />
            </Layout>
          </ProtectedRoute>
        }
      />

      {/* AI Advisor */}

      <Route
        path="/ai-advisor"
        element={
          <ProtectedRoute>
            <Layout>
              <StartupAdvisor />
            </Layout>
          </ProtectedRoute>
        }
      />

      {/* Business Plan */}

      <Route
        path="/business-plan"
        element={
          <ProtectedRoute>
            <Layout>
              <BusinessPlan />
            </Layout>
          </ProtectedRoute>
        }
      />

      {/* Pitch Deck */}

      <Route
        path="/pitch-deck"
        element={
          <ProtectedRoute>
            <Layout>
              <PitchDeck />
            </Layout>
          </ProtectedRoute>
        }
      />

    </Routes>
  );
}

export default App;