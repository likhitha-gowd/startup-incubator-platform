import { useState } from "react";
import API from "../services/api";

function BusinessPlan() {
  const [idea, setIdea] = useState("");
  const [plan, setPlan] = useState("");
  const [loading, setLoading] = useState(false);

  const generatePlan = async () => {
    try {
      setLoading(true);

      const res = await API.post(
        "/startup-advisor/business-plan",
        {
          idea,
        }
      );

      setPlan(res.data.plan);

      setLoading(false);
    } catch (err) {
      console.log(err);

      setLoading(false);
    }
  };

  return (
    <div
      style={{
        padding: "30px",
      }}
    >
      <h1>
        📄 AI Business Plan Generator
      </h1>

      <textarea
        rows="6"
        value={idea}
        onChange={(e) =>
          setIdea(e.target.value)
        }
        placeholder="Enter startup idea..."
        style={{
          width: "100%",
          padding: "15px",
          borderRadius: "12px",
          border: "1px solid #ccc",
        }}
      />

      <button
        onClick={generatePlan}
        style={{
          marginTop: "20px",
          padding: "12px 25px",
          border: "none",
          borderRadius: "10px",
          background: "#2563EB",
          color: "white",
          cursor: "pointer",
        }}
      >
        Generate Plan
      </button>

      {loading && (
        <h3>
          🤖 Creating Business Plan...
        </h3>
      )}

      {plan && (
        <div
          style={{
            marginTop: "30px",
            padding: "20px",
            background: "#0F172A",
            color: "white",
            borderRadius: "15px",
            whiteSpace: "pre-wrap",
          }}
        >
          {plan}
        </div>
      )}
    </div>
  );
}

export default BusinessPlan;