import { useState } from "react";
import { FiMoreVertical, FiEdit2, FiTrash2 } from "react-icons/fi";
import "./ChatItem.css";

const ChatItem = ({
  chat,
  active,
  onClick,
  onRename,
  onDelete,
}) => {
  const [showMenu, setShowMenu] = useState(false);

  return (
    <div className={`chat-item ${active ? "active" : ""}`}>
      <div className="chat-title" onClick={onClick}>
        💬 {chat.title}
      </div>

      <div className="chat-actions">
        <button
          className="menu-btn"
          onClick={() => setShowMenu(!showMenu)}
        >
          <FiMoreVertical />
        </button>

        {showMenu && (
          <div className="chat-menu">
            <button
              onClick={() => {
                setShowMenu(false);
                onRename();
              }}
            >
              <FiEdit2 />
              Rename
            </button>

            <button
              className="delete"
              onClick={() => {
                setShowMenu(false);
                onDelete();
              }}
            >
              <FiTrash2 />
              Delete
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ChatItem;
