import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Header from './Header';

function Layout() {
  return (
    <div className="app">
      <div className="app__sidebar">
        <Sidebar />
      </div>
      <div className="app__main">
        <div className="app__header">
          <Header />
        </div>
        <main className="app__content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default Layout;
