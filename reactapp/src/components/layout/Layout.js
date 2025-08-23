import React from 'react';
import Header from './Header';
import Sidebar from './Sidebar';

const Layout = ({ children }) => (
  <div className="pm-layout">
    <Header />
    <div className="pm-main">
      <Sidebar />
      <div className="pm-content">{children}</div>
    </div>
  </div>
);

export default Layout;
