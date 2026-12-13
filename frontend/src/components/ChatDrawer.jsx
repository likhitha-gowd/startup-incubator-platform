import { FiPlus, FiTrash2, FiX } from "react-icons/fi";
import ChatItem from "./ChatItem";
import "./ChatDrawer.css";

const ChatDrawer = ({
  open,
  onClose,
  chats,
  currentChat,
  onNewChat,
  onSelectChat,
  onRenameChat,
  onDeleteChat,
  onClearHistory,
}) => {
  return (
    <>
      {/* Overlay */}
      {open && <div className="drawer-overlay" onClick={onClose}></div>}

      <div className={`chat-drawer ${open ? "open" : ""}`}>
        <div className="drawer-header">
          <h2>💬 Chat History</h2>

          <button className="close-btn" onClick={onClose}>
            <FiX size={22} />
          </button>
        </div>

        <button className="new-chat-btn" onClick={onNewChat}>
          <FiPlus />
          New Chat
        </button>

        <div className="chat-list">
          {chats.length === 0 ? (
            <p className="empty-chat">No chats yet</p>
          ) : (
            chats.map((chat) => (
              <ChatItem
                key={chat._id}
                chat={chat}
                active={currentChat?._id === chat._id}
                onClick={() => {
                  onSelectChat(chat);
                  onClose();
                }}
                onRename={() => onRenameChat(chat)}
                onDelete={() => onDeleteChat(chat._id)}
              />
            ))
          )}
        </div>

        <button className="clear-btn" onClick={onClearHistory}>
          <FiTrash2 />
          Clear History
        </button>
      </div>
    </>
  );
};

export default ChatDrawer;