import { Link, useLocation } from "react-router-dom";

function Sidebar() {
  const location = useLocation();
  
const menu = [
  { name: "Dashboard", icon: "📊", path: "/" },
  { name: "Startups", icon: "🚀", path: "/startups" },
  { name: "Mentors", icon: "🎓", path: "/mentors" },
  { name: "Investors", icon: "💰", path: "/investors" },
  { name: "Requests", icon: "📩", path: "/requests" },
  { name: "Startup Advisor", icon: "🧠", path: "/ai-advisor" },
];


  return (
    <div
      style={{
        width: "260px",
        minHeight: "100vh",
        background: "#0F172A",
        color: "white",
        padding: "20px",
      }}
    >
      <h2
        style={{
          textAlign: "center",
          marginBottom: "35px",
        }}
      >
        🚀 Startup Hub
      </h2>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "12px",
        }}
      >
        {menu.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            style={{
              textDecoration: "none",
              color: "white",
              padding: "12px",
              borderRadius: "10px",
              fontWeight: "500",
              background:
                location.pathname === item.path
                  ? "#2563EB"
                  : "#1E293B",
              transition: "0.3s",
            }}
          >
            {item.icon} {item.name}
          </Link>
        ))}
      </div>
    </div>
  );
}

export default Sidebar;