import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

import "./Dashboard.css";

const data = [
  { month: "Jan", startups: 4 },
  { month: "Feb", startups: 7 },
  { month: "Mar", startups: 10 },
  { month: "Apr", startups: 15 },
  { month: "May", startups: 18 },
  { month: "Jun", startups: 24 },
];

function DashboardChart() {
  return (
    <div className="chart-card">
      <h3>📈 Startup Growth</h3>

      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />

          <XAxis dataKey="month" />

          <YAxis />

          <Tooltip />

          <Line
            type="monotone"
            dataKey="startups"
            stroke="#2563EB"
            strokeWidth={3}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export default DashboardChart;