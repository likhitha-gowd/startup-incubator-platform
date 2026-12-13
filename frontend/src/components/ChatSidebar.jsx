import { useEffect, useState } from "react";
import API from "../services/api";

function ChatSidebar({ onSelectChat, onNewChat }) {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = async () => {
    try {
      const res = await API.get("/startup-advisor/history");
      setHistory(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const deleteChat = async (id) => {
    try {
      await API.delete(`/startup-advisor/history/${id}`);
      loadHistory();
    } catch (err) {
      console.log(err);
    }
  };

  const clearAll = async () => {
    try {
      await API.delete("/startup-advisor/history");
      setHistory([]);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div
      style={{
        width: "300px",
        background: "#0F172A",
        color: "white",
        display: "flex",
        flexDirection: "column",
        padding: "15px",
      }}
    >
      <button
        onClick={onNewChat}
        style={{
          background: "#2563EB",
          color: "white",
          border: "none",
          padding: "12px",
          borderRadius: "10px",
          cursor: "pointer",
          marginBottom: "20px",
        }}
      >
        ➕ New Chat
      </button>

      <h3>💬 Chat History</h3>

      <div
        style={{
          flex: 1,
          overflowY: "auto",
        }}
      >
        {history.map((chat) => (
          <div
            key={chat._id}
            style={{
              background: "#1E293B",
              padding: "10px",
              marginBottom: "10px",
              borderRadius: "10px",
            }}
          >
            <div
              onClick={() => onSelectChat(chat)}
              style={{
                cursor: "pointer",
                marginBottom: "8px",
              }}
            >
              {chat.question.substring(0, 30)}...
            </div>

            <button
              onClick={() => deleteChat(chat._id)}
              style={{
                background: "red",
                color: "white",
                border: "none",
                padding: "5px 10px",
                borderRadius: "6px",
                cursor: "pointer",
              }}
            >
              Delete
            </button>
          </div>
        ))}
      </div>

      <button
        onClick={clearAll}
        style={{
          background: "#DC2626",
          color: "white",
          border: "none",
          padding: "10px",
          borderRadius: "10px",
          cursor: "pointer",
          marginTop: "10px",
        }}
      >
        🗑 Clear History
      </button>
    </div>
  );
}

export default ChatSidebar;