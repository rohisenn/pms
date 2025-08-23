import React from 'react';
import { Link } from 'react-router-dom';

const Sidebar = () => (
  <aside className="pm-sidebar">
    <nav>
      <ul>
        <li><Link to="/dashboard">Dashboard</Link></li>
        <li><Link to="/products">Products</Link></li>
        <li><Link to="/inventory">Inventory</Link></li>
      </ul>
    </nav>
  </aside>
);

export default Sidebar;
