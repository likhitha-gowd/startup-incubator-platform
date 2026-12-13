import { useNavigate } from "react-router-dom";
import "./Dashboard.css";

function QuickActions() {
  const navigate = useNavigate();

  return (
    <div className="quick-actions">

      <div
        className="action-card"
        onClick={() => navigate("/startups")}
      >
        <span>🚀</span>
        <h3>Create Startup</h3>
        <p>Create and manage your startup profile.</p>
      </div>

      <div
        className="action-card"
        onClick={() => navigate("/ai-advisor")}
      >
        <span>🧠</span>
        <h3>AI Startup Advisor</h3>
        <p>Ask AI anything about your startup.</p>
      </div>

      <div
        className="action-card"
        onClick={() => navigate("/business-plan")}
      >
        <span>📄</span>
        <h3>Business Plan</h3>
        <p>Generate a professional business plan.</p>
      </div>

      <div
        className="action-card"
        onClick={() => navigate("/pitch-deck")}
      >
        <span>🎤</span>
        <h3>Pitch Deck</h3>
        <p>Create an investor-ready pitch deck.</p>
      </div>

    </div>
  );
}

export default QuickActions;