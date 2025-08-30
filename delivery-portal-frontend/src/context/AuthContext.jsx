import React, { createContext, useContext, useEffect, useState } from 'react';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(localStorage.getItem('token') || '');
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('user')||'null'));

  useEffect(()=> {
    if(token) {
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(user));
    } else {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
    }
  }, [token, user]);

  const login = async ({ token, user }) => {
    setToken(token);
    setUser(user);
  };

  const logout = () => {
    setToken('');
    setUser(null);
  };

  const authFetch = async (url, opts={}) => {
    const headers = opts.headers || {};
    if(token) headers['Authorization'] = 'Bearer ' + token;
    const res = await fetch('/api' + url, { ...opts, headers });
    if(res.status === 401) {
      logout();
      throw new Error('Unauthorized');
    }
    return res;
  };

  return (
    <AuthContext.Provider value={{ token, user, login, logout, authFetch }}>
      {children}
    </AuthContext.Provider>
  );
};
