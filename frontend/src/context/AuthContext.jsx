import { createContext, useContext, useEffect, useState } from 'react';
import api from '../services/api';

const AuthContext = createContext();
export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(!!localStorage.getItem('token'));

  useEffect(() => {
    if (!localStorage.getItem('token')) return;
    api.get('/auth/me').then(res => setUser(res.data)).catch(() => {}).finally(() => setLoading(false));
  }, []);

  const enter = async (url, body) => {
    const { data } = await api.post(url, body);
    localStorage.setItem('token', data.token);
    setUser(data.user);
  };
  const login = body => enter('/auth/login', body);
  const signup = body => enter('/auth/register', body);
  const logout = () => { localStorage.removeItem('token'); setUser(null); };

  return <AuthContext.Provider value={{ user, loading, login, signup, logout }}>{children}</AuthContext.Provider>;
}
