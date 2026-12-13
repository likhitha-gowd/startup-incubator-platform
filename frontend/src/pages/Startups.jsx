
import { useEffect, useState } from "react";
import API from "../services/api";

const Startups = () => {
  const [startups, setStartups] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchStartups = async () => {
      try {
        const res = await API.get("/startups");
        setStartups(
          Array.isArray(res.data) ? res.data : res.data.startups || []
        );
      } catch (err) {
        setError("Unable to load startups. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchStartups();
  }, []);

  if (loading) return <p>Loading startups...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div style={{ padding: "24px" }}>
      <h1>Startups</h1>
      <p>Explore the startups in our incubator.</p>

      {startups.length === 0 ? (
        <p>No startups available yet.</p>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
            gap: "20px",
            marginTop: "24px",
          }}
        >
          {startups.map((startup) => (
            <div
              key={startup._id}
              style={{
                padding: "20px",
                border: "1px solid #ddd",
                borderRadius: "12px",
                background: "white",
                color: "#222",
              }}
            >
              <h2>{startup.name}</h2>
              <p>
                <strong>Industry:</strong>{" "}
                {startup.industry || "Not specified"}
              </p>
              <p>
                <strong>Stage:</strong>{" "}
                {startup.stage || "Not specified"}
              </p>
              <p>{startup.description || "No description available."}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Startups;

