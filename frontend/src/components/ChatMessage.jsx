function ChatMessage({ message }) {
  const isUser = message.role === "user";

  return (
    <div
      style={{
        display: "flex",
        justifyContent: isUser ? "flex-end" : "flex-start",
        marginBottom: "15px",
      }}
    >
      <div
        style={{
          maxWidth: "75%",
          background: isUser ? "#2563EB" : "#FFFFFF",
          color: isUser ? "#FFFFFF" : "#111827",
          padding: "14px",
          borderRadius: "15px",
          boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
          whiteSpace: "pre-wrap",
          lineHeight: "1.6",
          fontSize: "15px",
        }}
      >
        <div
          style={{
            fontWeight: "bold",
            marginBottom: "8px",
          }}
        >
          {isUser ? "👤 You" : "🤖 Startup AI"}
        </div>

        {message.text}
      </div>
    </div>
  );
}

export default ChatMessage;