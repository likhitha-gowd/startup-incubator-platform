import { useState } from "react";
import API from "../services/api";

import AdvisorNavbar from "../components/AdvisorNavbar";
import ChatDrawer from "../components/ChatDrawer";
import ChatMessage from "../components/ChatMessage";
import ChatInput from "../components/ChatInput";

function StartupAdvisor() {
  // =========================
  // Messages
  // =========================

  const [messages, setMessages] = useState([
    {
      role: "bot",
      text: `👋 Welcome to Startup Advisor AI!

I can help you with:

🚀 Startup Ideas
📊 Market Research
💰 Funding
📈 Marketing
🎯 MVP Planning
📄 Business Plans
🎤 Pitch Decks

Ask me anything!`,
    },
  ]);

  // =========================
  // Loading
  // =========================

  const [loading, setLoading] = useState(false);

  // =========================
  // Drawer
  // =========================

  const [drawerOpen, setDrawerOpen] = useState(false);

  // =========================
  // Current Chat
  // =========================

  const [currentChat, setCurrentChat] = useState(null);

  // =========================
  // Chat History
  // =========================

  const [chats, setChats] = useState([
    {
      _id: "1",
      title: "Startup Funding",
      question: "How can I raise funding?",
      answer:
        "You can raise funding through Angel Investors, Venture Capitalists, Government Grants and Crowdfunding.",
    },
    {
      _id: "2",
      title: "Business Plan",
      question: "Generate a business plan",
      answer:
        "A business plan includes Executive Summary, Market Analysis, Marketing Strategy, Operations and Financial Plan.",
    },
  ]);

  // =========================
  // New Chat
  // =========================

  const handleNewChat = () => {
    setCurrentChat(null);

    setMessages([
      {
        role: "bot",
        text: "👋 New Chat Started.\n\nHow can I help you today?",
      },
    ]);

    setDrawerOpen(false);
  };

  // =========================
  // Select Chat
  // =========================

  const handleSelectChat = (chat) => {
    setCurrentChat(chat);

    setMessages([
      {
        role: "user",
        text: chat.question,
      },
      {
        role: "bot",
        text: chat.answer,
      },
    ]);

    setDrawerOpen(false);
  };

  // =========================
  // Send Message
  // =========================

  const handleSend = async (message) => {
    if (!message.trim()) return;

    const userMessage = {
      role: "user",
      text: message,
    };

    setMessages((prev) => [...prev, userMessage]);

    setLoading(true);

    try {
      const res = await API.post("/startup-advisor/chat", {
        message,
      });

      const botMessage = {
        role: "bot",
        text: res.data.reply,
      };

      setMessages((prev) => [...prev, botMessage]);
    } catch (err) {
      console.log(err);

      setMessages((prev) => [
        ...prev,
        {
          role: "bot",
          text: "❌ Unable to get AI response.",
        },
      ]);
    }

    setLoading(false);
  };
    return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        height: "100vh",
        background: "#F3F4F6",
      }}
    >
      {/* Navbar */}
      <AdvisorNavbar
        user={{ name: "Likhitha" }}
        onMenuClick={() => setDrawerOpen(true)}
      />

      {/* Chat Drawer */}
      <ChatDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        chats={chats}
        currentChat={currentChat}
        onNewChat={handleNewChat}
        onSelectChat={handleSelectChat}
        onRenameChat={(chat) => {
          const title = prompt("Rename Chat", chat.title);

          if (!title) return;

          setChats((prev) =>
            prev.map((c) =>
              c._id === chat._id ? { ...c, title } : c
            )
          );
        }}
        onDeleteChat={(id) => {
          setChats((prev) => prev.filter((chat) => chat._id !== id));
        }}
        onClearHistory={() => {
          if (window.confirm("Clear all chat history?")) {
            setChats([]);
            setCurrentChat(null);

            setMessages([
              {
                role: "bot",
                text: "👋 Chat history cleared.\n\nStart a new conversation!",
              },
            ]);
          }
        }}
      />

      {/* Chat Area */}
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
        }}
      >
        {/* Messages */}
        <div
          style={{
            flex: 1,
            overflowY: "auto",
            padding: "20px",
          }}
        >
          {messages.map((msg, index) => (
            <ChatMessage
              key={index}
              message={msg}
            />
          ))}

          {loading && (
            <div
              style={{
                marginTop: "20px",
                color: "#6B7280",
                fontWeight: "bold",
              }}
            >
              🤖 AI is thinking...
            </div>
          )}
        </div>

        {/* Input */}
        <ChatInput
          onSend={handleSend}
          loading={loading}
        />
      </div>
    </div>
  );
}

export default StartupAdvisor;