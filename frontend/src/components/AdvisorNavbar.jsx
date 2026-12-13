import { HiOutlineMenu } from "react-icons/hi";
import "./AdvisorNavbar.css";

const AdvisorNavbar = ({ onMenuClick, user }) => {
  return (
    <div className="advisor-navbar">
      <button className="menu-btn" onClick={onMenuClick}>
        <HiOutlineMenu size={28} />
      </button>

      <div className="advisor-title">
        🚀 <span>Startup AI Advisor</span>
      </div>

      <div className="advisor-user">
        <div className="avatar">
          {user?.name?.charAt(0)?.toUpperCase() || "U"}
        </div>

        <span>{user?.name || "User"}</span>
      </div>
    </div>
  );
};

export default AdvisorNavbar;