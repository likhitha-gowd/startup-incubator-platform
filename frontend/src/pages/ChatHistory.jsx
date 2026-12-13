import { useEffect, useState } from "react";
import API from "../services/api";

function ChatHistory() {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    const res = await API.get(
      "/startup-advisor/history"
    );

    setHistory(res.data);
  };

  return (
    <div>
      <h1>🧠 Chat History</h1>

      {history.map((chat) => (
        <div
          key={chat._id}
          style={{
            background: "#fff",
            padding: "15px",
            marginBottom: "15px",
            borderRadius: "10px",
          }}
        >
          <h4>❓ {chat.question}</h4>

          <p>{chat.answer}</p>
        </div>
      ))}
    </div>
  );
}

export default ChatHistory;