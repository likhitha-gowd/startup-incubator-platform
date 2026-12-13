function ChatHeader() {
  return (
    <div
      style={{
        height: "70px",
        background: "#FFFFFF",
        borderBottom: "1px solid #E5E7EB",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "0 25px",
      }}
    >
      <div>
        <h2
          style={{
            margin: 0,
            color: "#111827",
          }}
        >
          🚀 Startup AI Advisor
        </h2>

        <p
          style={{
            margin: 0,
            color: "#6B7280",
            fontSize: "14px",
          }}
        >
          Powered by Groq AI
        </p>
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "10px",
        }}
      >
        <div
          style={{
            width: "40px",
            height: "40px",
            borderRadius: "50%",
            background: "#2563EB",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            color: "white",
            fontWeight: "bold",
          }}
        >
          L
        </div>

        <span
          style={{
            fontWeight: "600",
          }}
        >
          Likhitha
        </span>
      </div>
    </div>
  );
}

export default ChatHeader;