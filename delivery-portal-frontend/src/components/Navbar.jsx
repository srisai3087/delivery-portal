import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function Navbar(){
  const { user, logout } = useAuth();
  const nav = useNavigate();
  return (
    <nav>
      <div style={{display:'flex',alignItems:'center',gap:12}}>
        <Link to="/dashboard">Delivery Portal</Link>
        {user && <Link to="/profile">Profile</Link>}
      </div>
      <div style={{marginLeft:'auto', display:'flex', gap:12, alignItems:'center'}}>
        {user ? (
          <>
            <div className="small">Hi, {user.name} ({user.role})</div>
            <button onClick={()=>{ logout(); nav('/login'); }}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/signup">Signup</Link>
          </>
        )}
      </div>
    </nav>
  );
}
