import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';

export default function ApplicationForm({ onSaved }) {
  const { authFetch } = useAuth();
  const [form, setForm] = useState({ applicantName:'', phone:'', address:'', hub:'', deliveryBoy:'' });
  const [fileB64, setFileB64] = useState('');

  const handleFile = (e) => {
    const f = e.target.files[0];
    if(!f) return;
    const reader = new FileReader();
    reader.onload = ()=> setFileB64(reader.result);
    reader.readAsDataURL(f);
  };

  const submit = async (e) => {
    e.preventDefault();
    const body = { ...form, attachments: fileB64 ? [fileB64] : [] };
    const res = await authFetch('/applications', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    });
    if(res.ok) {
      const data = await res.json();
      onSaved && onSaved(data);
      setForm({ applicantName:'', phone:'', address:'', hub:'', deliveryBoy:'' });
      setFileB64('');
    } else {
      alert('Error submitting');
    }
  };

  return (
    <form onSubmit={submit} style={{display:'grid',gap:8}}>
      <input placeholder="Applicant name" value={form.applicantName} onChange={e=>setForm({...form,applicantName:e.target.value})} required />
      <input placeholder="Phone" value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} required />
      <input placeholder="Address" value={form.address} onChange={e=>setForm({...form,address:e.target.value})} />
      <input placeholder="Hub" value={form.hub} onChange={e=>setForm({...form,hub:e.target.value})} />
      <input placeholder="Delivery Boy" value={form.deliveryBoy} onChange={e=>setForm({...form,deliveryBoy:e.target.value})} />
      <input type="file" onChange={handleFile} />
      <div style={{display:'flex',gap:8}}>
        <button type="submit">Submit</button>
      </div>
    </form>
  );
}
