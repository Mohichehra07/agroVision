import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Header from './Header';
import './Layout.css';

const Layout = () => {
  return (
    <div className="layout-container">
      <Header />
      <div className="content-wrapper">
        <Sidebar />
        <div className="main-content">
          <main className="page-content animate-fade-in">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
};

export default Layout;
