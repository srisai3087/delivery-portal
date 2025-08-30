import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import ApplicationForm from '../components/ApplicationForm.jsx';
import ApplicationList from '../components/ApplicationList.jsx';

export default function Profile(){
  const { authFetch, user } = useAuth();
  const [list, setList] = useState([]);

  const load = async ()=> {
    const res = await authFetch('/applications');
    if(res.ok) {
      const data = await res.json();
      setList(data);
    }
  };

  useEffect(()=> { load(); }, []);

  return (
    <div>
      <h2>My Profile</h2>
      <div className="small">Name: {user?.name} • Email: {user?.email}</div>
      <h3 style={{marginTop:12}}>Submit Application</h3>
      <ApplicationForm onSaved={()=>load()} />
      <h3 style={{marginTop:12}}>My Applications</h3>
      <ApplicationList list={list} />
    </div>
  );
}
