// src/components/layout/CrmLayout.jsx
import React from 'react';
import { Link, Outlet } from 'react-router-dom';

const CrmLayout = () => {
  return (
    <div style={{ backgroundColor: '#f0f8ff' }}>
      <nav>
        <strong>CRM Panel</strong> | 
        <Link to="/crm">Dashboard</Link> | 
        <Link to="/crm/add-post">Add New Post</Link> | 
        <Link to="/" style={{ color: 'green' }}>Go to Public Site</Link>
      </nav>
      <main>
        <Outlet /> {/* CRM পেজগুলো এখানে রেন্ডার হবে */}
      </main>
    </div>
  );
};

export default CrmLayout;