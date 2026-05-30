import { useEffect, useState } from 'react';
import { getAllSessions } from '../../services/api';

export default function AllChatsModal({ onSelect, onClose }) {
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getAllSessions()
      .then(setSessions)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
      <div className="relative flex flex-col w-96 max-h-[70vh] rounded-2xl bg-[#dde3f5] shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 border-b border-indigo-200">
          <h2 className="text-base font-bold text-indigo-900">All Chats</h2>
          <button onClick={onClose} className="text-indigo-400 hover:text-indigo-700 transition">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-3 py-3 flex flex-col gap-1">
          {loading && <p className="text-sm text-gray-400 px-2 py-4 text-center">Loading...</p>}
          {!loading && sessions.length === 0 && (
            <p className="text-sm text-gray-400 px-2 py-4 text-center">No saved chats yet.</p>
          )}
          {sessions.map((session) => (
            <button
              key={session.sessionId}
              onClick={() => { onSelect(session); onClose(); }}
              className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-left text-gray-700 hover:bg-indigo-100/70 transition"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-indigo-400 flex-shrink-0">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
              </svg>
              <span className="truncate">{session.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
