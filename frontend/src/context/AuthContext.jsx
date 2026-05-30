import { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem('auth');
    return stored ? JSON.parse(stored) : null;
  });

  function login(data) {
    localStorage.setItem('auth', JSON.stringify(data));
    setUser(data);
    // force a clean re-render so the full app loads immediately after auth
    window.location.href = '/';
  }

  function logout() {
    localStorage.removeItem('auth');
    window.location.href = '/';
  }

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
