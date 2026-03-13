import React, { useEffect } from 'react';
import { Provider, useSelector } from 'react-redux';
import store from './store/store';
import './styles/global.css';

import Header      from './components/Header';
import Sidebar     from './components/Sidebar';
import MainContent from './components/MainContent';

// Inner app reads from Redux for theme
function AppShell() {
  const { theme, sidebarOpen } = useSelector(st => st.ui);

  // Sync theme attribute to <html>
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  return (
    <div
      className="app-root"
      style={{
        gridTemplateColumns: sidebarOpen ? 'var(--sidebar-w) 1fr' : '1fr',
      }}
    >
      <Header />
      {sidebarOpen && <Sidebar />}
      <MainContent />
    </div>
  );
}

export default function App() {
  return (
    <Provider store={store}>
      <AppShell />
    </Provider>
  );
}
