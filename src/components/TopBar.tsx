import React from 'react';
import { useLocation } from 'react-router-dom';
import './TopBar.css';

const pageTitles: Record<string, string> = {
  '/': 'FixingGo',
  '/map': 'Mapa de servicios',
  '/services': 'Servicios',
  '/profile': 'Mi perfil',
};

const TopBar: React.FC = () => {
  const location = useLocation();

  const title = pageTitles[location.pathname] ||
    (location.pathname.startsWith('/services/') ? 'Detalle del servicio' : 'FixingGo');

  // Don't show on auth pages
  if (['/login', '/register', '/forgot-password'].includes(location.pathname)) {
    return null;
  }

  return (
    <header className="topbar">
      <div className="topbar-logo">🚗</div>
      <h1 className="topbar-title">{title}</h1>
      <div className="topbar-spacer" />
    </header>
  );
};

export default TopBar;
