import React from 'react';

export default function ApplicationList({ list = [] }) {
  return (
    <table>
      <thead><tr><th>Applicant</th><th>Phone</th><th>Hub</th><th>Delivery Boy</th><th>Status</th><th>Attachments</th></tr></thead>
      <tbody>
        {list.map(item => (
          <tr key={item._id}>
            <td>{item.applicantName}</td>
            <td>{item.phone}</td>
            <td>{item.hub}</td>
            <td>{item.deliveryBoy}</td>
            <td>{item.status}</td>
            <td>{(item.attachments||[]).map(a => <div key={a}><a href={a} target="_blank">file</a></div>)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
