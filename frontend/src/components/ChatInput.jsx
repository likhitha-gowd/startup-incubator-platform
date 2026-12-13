import { useState } from "react";

function ChatInput({ onSend, loading }) {
  const [input, setInput] = useState("");

  const send = () => {
    if (!input.trim()) return;

    onSend(input);
    setInput("");
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !loading) {
      send();
    }
  };

  return (
    <div
      style={{
        display: "flex",
        padding: "15px",
        background: "#FFFFFF",
        borderTop: "1px solid #E5E7EB",
      }}
    >
      <input
        type="text"
        placeholder="Ask anything about your startup..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={handleKeyPress}
        style={{
          flex: 1,
          padding: "12px",
          borderRadius: "12px",
          border: "1px solid #D1D5DB",
          outline: "none",
          fontSize: "15px",
        }}
      />

      <button
        onClick={send}
        disabled={loading}
        style={{
          marginLeft: "10px",
          padding: "12px 20px",
          background: loading ? "#94A3B8" : "#2563EB",
          color: "#FFFFFF",
          border: "none",
          borderRadius: "12px",
          cursor: loading ? "not-allowed" : "pointer",
          fontWeight: "bold",
        }}
      >
        {loading ? "..." : "➤"}
      </button>
    </div>
  );
}

export default ChatInput;