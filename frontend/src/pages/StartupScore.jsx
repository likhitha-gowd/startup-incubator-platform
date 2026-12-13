import { useState } from "react";
import API from "../services/api";

const StartupScore = () => {
  const [idea, setIdea] = useState("");
  const [result, setResult] = useState("");

  const analyzeIdea = async () => {
    const res = await API.post(
      "/startup-advisor/score",
      { idea }
    );

    setResult(res.data.result);
  };

  return (
    <div>
      <h2>📊 Startup Idea Score</h2>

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
          borderRadius: "10px",
        }}
      />

      <button
        onClick={analyzeIdea}
        style={{
          marginTop: "15px",
          padding: "12px 20px",
          background: "#2563EB",
          color: "white",
          border: "none",
          borderRadius: "10px",
        }}
      >
        Analyze Idea
      </button>

      {result && (
        <div
          style={{
            marginTop: "20px",
            padding: "20px",
            background: "#0F172A",
            color: "white",
            borderRadius: "10px",
            whiteSpace: "pre-wrap",
          }}
        >
          {result}
        </div>
      )}
    </div>
  );
};

export default StartupScore;