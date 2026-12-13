import { useState } from "react";
import API from "../services/api";

function PitchDeck() {
  const [startup, setStartup] = useState("");
  const [pitch, setPitch] = useState("");
  const [loading, setLoading] = useState(false);

  const generatePitch = async () => {
    if (!startup.trim()) return;

    setLoading(true);

    try {
      const res = await API.post("/pitch-deck", {
        startup,
      });

      setPitch(res.data.pitch);
    } catch (err) {
      console.log(err);
      alert("Unable to generate pitch deck");
    }

    setLoading(false);
  };

  return (
    <div
      style={{
        maxWidth: "1000px",
        margin: "30px auto",
      }}
    >
      <h1>🚀 AI Pitch Deck Generator</h1>

      <textarea
        rows={8}
        value={startup}
        onChange={(e) => setStartup(e.target.value)}
        placeholder="Describe your startup idea..."
        style={{
          width: "100%",
          padding: "15px",
          borderRadius: "10px",
          fontSize: "16px",
        }}
      />

      <button
        onClick={generatePitch}
        style={{
          marginTop: "20px",
          padding: "12px 25px",
          background: "#2563EB",
          color: "white",
          border: "none",
          borderRadius: "10px",
          cursor: "pointer",
        }}
      >
        {loading ? "Generating..." : "Generate Pitch Deck"}
      </button>

      {pitch && (
        <div
          style={{
            marginTop: "30px",
            background: "white",
            padding: "20px",
            borderRadius: "10px",
            whiteSpace: "pre-wrap",
            boxShadow: "0 5px 15px rgba(0,0,0,.1)",
          }}
        >
          {pitch}
        </div>
      )}
    </div>
  );
}

export default PitchDeck;