import "./Dashboard.css";

function RecentActivity() {
  return (
    <div className="activity-card">

      <h3>📝 Recent Activity</h3>

      <div className="empty-activity">
        <h4>No recent activity</h4>

        <p>
          Your activity will appear here once you create your first startup or
          use the AI tools.
        </p>
      </div>

    </div>
  );
}

export default RecentActivity;