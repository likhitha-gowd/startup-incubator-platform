import StatCard from "../components/dashboard/StatCard";
import DashboardChart from "../components/dashboard/DashboardChart";
import RecentActivity from "../components/dashboard/RecentActivity";
import "../components/dashboard/Dashboard.css";

function Dashboard() {
  return (
    <div
      style={{
        padding: "30px",
        background: "#F3F4F6",
        minHeight: "100vh",
      }}
    >
      {/* Header */}
      <div style={{ marginBottom: "30px" }}>
        <h1 style={{ marginBottom: "10px" }}>
          🚀 Startup Incubator Dashboard
        </h1>

        <p style={{ color: "#6B7280" }}>
          Welcome back! Here's an overview of your platform.
        </p>
      </div>

      {/* Statistics */}
      <div className="dashboard-grid">
        <StatCard
          title="Startups"
          value="12"
          icon="🚀"
          color="#2563EB"
        />

        <StatCard
          title="Mentors"
          value="8"
          icon="🎓"
          color="#10B981"
        />

        <StatCard
          title="Investors"
          value="5"
          icon="💰"
          color="#F59E0B"
        />

        <StatCard
          title="Requests"
          value="20"
          icon="📩"
          color="#EF4444"
        />
      </div>

      {/* Chart */}
      <DashboardChart />

      {/* Recent Activity */}
      <RecentActivity />
    </div>
  );
}

export default Dashboard;