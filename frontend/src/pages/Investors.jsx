import { useEffect, useState } from "react";
import API from "../services/api";

const Investors = () => {
  const [investors, setInvestors] = useState([]);

  useEffect(() => {
    const fetchInvestors = async () => {
      try {
        const res = await API.get("/investors");
        setInvestors(res.data);
      } catch (error) {
        console.log(error);
      }
    };

    fetchInvestors();
  }, []);

  return (
    <div style={{ padding: "30px" }}>
      <h1
        style={{
          color: "#0F172A",
          marginBottom: "30px",
        }}
      >
        Investors
      </h1>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "25px",
        }}
      >
        {investors.map((investor) => (
          <div
            key={investor._id}
            style={{
              width: "320px",
              background: "#0F172A",
              color: "white", // FIX
              padding: "25px",
              borderRadius: "15px",
              boxShadow: "0 10px 25px rgba(0,0,0,0.15)",
            }}
          >
            <h2
              style={{
                color: "#38BDF8",
                marginBottom: "15px",
              }}
            >
              {investor.name}
            </h2>

            <p>
              <strong>Email:</strong> {investor.email}
            </p>

            <p>
              <strong>Company:</strong> {investor.company}
            </p>

            <p>
              <strong>Investment:</strong> {investor.investmentRange}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Investors;