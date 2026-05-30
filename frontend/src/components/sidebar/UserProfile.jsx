import { useAuth } from '../../context/AuthContext';

export default function UserProfile({ expanded }) {
  const { user, logout } = useAuth();
  const initial = user?.name?.charAt(0).toUpperCase() ?? 'U';

  return (
    <div className={`flex items-center gap-3 rounded-2xl bg-indigo-200/50 px-2 py-2.5 ${!expanded ? 'justify-center' : ''}`}>
      <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-indigo-400 text-white font-bold text-sm">
        {initial}
      </div>
      {expanded && (
        <>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-gray-800 truncate">{user?.name ?? 'User'}</p>
            <p className="text-xs text-gray-500 truncate">{user?.email ?? ''}</p>
          </div>
          <button
            onClick={logout}
            title="Sign out"
            className="text-indigo-400 hover:text-red-500 transition flex-shrink-0"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
              <polyline points="16 17 21 12 16 7" />
              <line x1="21" y1="12" x2="9" y2="12" />
            </svg>
          </button>
        </>
      )}
    </div>
  );
}
