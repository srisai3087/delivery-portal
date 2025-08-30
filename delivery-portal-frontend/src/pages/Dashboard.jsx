import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import ApplicationList from '../components/ApplicationList.jsx';

export default function Dashboard(){
  const { authFetch } = useAuth();
  const [list, setList] = useState([]);

  useEffect(()=> {
    const load = async ()=> {
      const res = await authFetch('/applications');
      if(res.ok) {
        const data = await res.json();
        setList(data);
      } else {
        console.error('Failed to load');
      }
    };
    load();
  }, []);

  return (
    <div>
      <h2>All Applications (Managers)</h2>
      <ApplicationList list={list} />
    </div>
  );
}
