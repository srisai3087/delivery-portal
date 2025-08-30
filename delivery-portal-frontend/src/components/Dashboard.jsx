// src/components/Dashboard.jsx
import React, { useEffect, useState } from "react";
import api from "../api";

export default function Dashboard() {
  const [applications, setApplications] = useState([]);

  useEffect(() => {
    const fetchApplications = async () => {
      try {
        const res = await api.get("/applications");
        setApplications(res.data);
      } catch (err) {
        console.error(err);
        alert("Failed to fetch applications ❌");
      }
    };
    fetchApplications();
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Applications</h1>
      <ul className="space-y-2">
        {applications.map((app) => (
          <li
            key={app._id}
            className="border p-3 rounded shadow-sm bg-white"
          >
            <p><strong>ID:</strong> {app._id}</p>
            <p><strong>Name:</strong> {app.name}</p>
            <p><strong>Status:</strong> {app.status}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
