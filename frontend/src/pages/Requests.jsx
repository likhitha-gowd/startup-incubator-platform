import { useEffect, useState } from "react";
import API from "../services/api";

const Requests = () => {
  const [requests, setRequests] = useState([]);

  useEffect(() => {
    const fetchRequests = async () => {
      try {
        const res = await API.get("/requests");
        setRequests(res.data);
      } catch (error) {
        console.log(error);
      }
    };

    fetchRequests();
  }, []);

  return (
    <div style={{ padding: "30px" }}>
      <h1
        style={{
          color: "#0F172A",
          marginBottom: "25px",
          fontSize: "32px",
        }}
      >
        Mentorship Requests
      </h1>

      <div
        style={{
          background: "#0F172A",
          borderRadius: "15px",
          overflow: "hidden",
          boxShadow: "0px 5px 15px rgba(0,0,0,0.15)",
        }}
      >
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
          }}
        >
          <thead>
            <tr
              style={{
                background: "#1E293B",
                color: "white",
              }}
            >
              <th style={{ padding: "15px", textAlign: "left" }}>
                Startup
              </th>

              <th style={{ padding: "15px", textAlign: "left" }}>
                Mentor
              </th>

              <th style={{ padding: "15px", textAlign: "left" }}>
                Message
              </th>

              <th style={{ padding: "15px", textAlign: "left" }}>
                Status
              </th>
            </tr>
          </thead>

          <tbody>
            {requests.map((request) => (
              <tr
                key={request._id}
                style={{
                  borderBottom: "1px solid #334155",
                  color: "white",
                }}
              >
                <td style={{ padding: "15px" }}>
                  {request.startupId?.title}
                </td>

                <td style={{ padding: "15px" }}>
                  {request.mentorId?.name}
                </td>

                <td style={{ padding: "15px" }}>
                  {request.message}
                </td>

                <td
                  style={{
                    padding: "15px",
                    fontWeight: "bold",
                    color:
                      request.status === "Accepted"
                        ? "#22C55E"
                        : request.status === "Rejected"
                        ? "#EF4444"
                        : "#F59E0B",
                  }}
                >
                  {request.status}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Requests;