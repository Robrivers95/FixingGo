import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import './BottomNav.css';

const BottomNav: React.FC = () => {
  const location = useLocation();

  const navItems = [
    { path: '/', label: 'Inicio', icon: '🏠', exact: true },
    { path: '/map', label: 'Mapa', icon: '🗺️', exact: false },
    { path: '/services', label: 'Servicios', icon: '🔧', exact: false },
    { path: '/profile', label: 'Perfil', icon: '👤', exact: false },
  ];

  return (
    <nav className="bottom-nav">
      {navItems.map((item) => {
        const isActive = item.exact
          ? location.pathname === item.path
          : location.pathname.startsWith(item.path);

        return (
          <NavLink
            key={item.path}
            to={item.path}
            className={`nav-item ${isActive ? 'active' : ''}`}
          >
            <span className="nav-icon">{item.icon}</span>
            <span className="nav-label">{item.label}</span>
          </NavLink>
        );
      })}
    </nav>
  );
};

export default BottomNav;
