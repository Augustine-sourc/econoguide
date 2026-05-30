import { useState } from 'react';
import NewChatButton from './NewChatButton';
import ChatItem from './ChatItem';
import SidebarNav from './SidebarNav';
import UserProfile from './UserProfile';

export default function Sidebar({ recentChats, activeChatId, onNewChat, onSelectChat, onViewAll, onBudgetOpen, onBillOpen }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <aside
      onMouseEnter={() => setExpanded(true)}
      onMouseLeave={() => setExpanded(false)}
      className={`flex h-full flex-shrink-0 flex-col gap-4 bg-[#dde3f5] transition-all duration-300 overflow-hidden ${expanded ? 'w-64 px-4' : 'w-16 px-2'} py-4`}
    >
      {/* new chat */}
      <div className="flex items-center justify-center">
        {expanded ? (
          <button
            onClick={onNewChat}
            className="w-full flex items-center justify-center gap-2 rounded-xl border-2 border-indigo-400 bg-indigo-200/40 px-4 py-2.5 text-sm font-semibold text-indigo-900 hover:bg-indigo-300/50 transition"
          >
            <span className="text-lg leading-none">+</span> New Chat
          </button>
        ) : (
          <button
            onClick={onNewChat}
            title="New Chat"
            className="flex h-10 w-10 items-center justify-center rounded-xl border-2 border-indigo-400 bg-indigo-200/40 text-indigo-700 hover:bg-indigo-300/50 transition text-xl font-bold"
          >
            +
          </button>
        )}
      </div>

      {/* recent chats — only visible when expanded */}
      {expanded && (
        <div className="flex flex-col gap-1">
          <p className="px-2 text-xs font-semibold uppercase tracking-wide text-gray-500">Recent chats</p>
          <div className="flex flex-col gap-0.5 max-h-48 overflow-y-auto">
            {recentChats.length === 0 ? (
              <p className="px-3 py-2 text-xs text-gray-400 italic">No chats yet.</p>
            ) : (
              recentChats.map((chat) => (
                <ChatItem
                  key={chat.id}
                  label={chat.label}
                  active={chat.id === activeChatId}
                  onClick={() => onSelectChat(chat.id)}
                />
              ))
            )}
          </div>
          {recentChats.length > 0 && (
            <button onClick={onViewAll} className="mt-1 px-3 text-xs text-indigo-500 hover:underline text-left">view all</button>
          )}
        </div>
      )}

      <hr className="border-indigo-200" />

      <SidebarNav expanded={expanded} onBudgetOpen={onBudgetOpen} onBillOpen={onBillOpen} />

      <div className="flex-1" />

      <UserProfile expanded={expanded} />
    </aside>
  );
}
