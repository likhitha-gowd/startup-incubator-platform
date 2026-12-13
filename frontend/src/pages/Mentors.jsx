import { useEffect, useState } from "react";
import API from "../services/api";

const Mentors = () => {
  const [mentors, setMentors] = useState([]);

  useEffect(() => {
    const fetchMentors = async () => {
      try {
        const res = await API.get("/mentors");
        setMentors(res.data);
      } catch (error) {
        console.log(error);
      }
    };

    fetchMentors();
  }, []);

  return (
    <div style={{ padding: "30px" }}>
      <h1
        style={{
          color: "#0F172A",
          marginBottom: "30px",
        }}
      >
        Mentors
      </h1>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "20px",
        }}
      >
        {mentors.map((mentor) => (
          <div
            key={mentor._id}
            style={{
              width: "300px",
              background: "white",
              padding: "20px",
              borderRadius: "15px",
              boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
              color: "#0F172A",
            }}
          >
            <h2
              style={{
                marginBottom: "15px",
                color: "#2563EB",
              }}
            >
              {mentor.name}
            </h2>

            <p>
              <strong>Email:</strong> {mentor.email}
            </p>

            <p>
              <strong>Expertise:</strong> {mentor.expertise}
            </p>

            <p>
              <strong>Experience:</strong> {mentor.experience} years
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Mentors;