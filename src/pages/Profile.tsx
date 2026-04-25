import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { logout } from '../firebase/auth';
import { useNavigate } from 'react-router-dom';
import './Profile.css';

const Profile: React.FC = () => {
  const { currentUser } = useAuth();
  const navigate = useNavigate();
  const [loggingOut, setLoggingOut] = useState(false);

  const handleLogout = async () => {
    setLoggingOut(true);
    try {
      await logout();
      navigate('/login');
    } catch (err) {
      console.error('Logout error:', err);
    } finally {
      setLoggingOut(false);
    }
  };

  const getInitials = (name: string | null) => {
    if (!name) return '?';
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <div className="profile-page">
      {/* Avatar */}
      <div className="profile-hero">
        {currentUser?.photoURL ? (
          <img
            src={currentUser.photoURL}
            alt="avatar"
            className="profile-avatar"
          />
        ) : (
          <div className="profile-avatar-initials">
            {getInitials(currentUser?.displayName || null)}
          </div>
        )}
        <h1 className="profile-name">
          {currentUser?.displayName || 'Usuario'}
        </h1>
        <p className="profile-email">{currentUser?.email}</p>
      </div>

      {/* Menu Items */}
      <div className="profile-section">
        <h2 className="profile-section-title">Mi cuenta</h2>
        <div className="profile-menu">
          <button className="profile-menu-item" onClick={() => navigate('/services')}>
            <span className="menu-icon">🔍</span>
            <span className="menu-label">Buscar servicios</span>
            <span className="menu-arrow">›</span>
          </button>
          <button className="profile-menu-item" onClick={() => navigate('/map')}>
            <span className="menu-icon">🗺️</span>
            <span className="menu-label">Ver mapa</span>
            <span className="menu-arrow">›</span>
          </button>
        </div>
      </div>

      {/* Emergency numbers */}
      <div className="profile-section">
        <h2 className="profile-section-title">Números de emergencia</h2>
        <div className="profile-menu">
          <a href="tel:123" className="profile-menu-item">
            <span className="menu-icon">🚔</span>
            <span className="menu-label">Policía Nacional</span>
            <span className="menu-number">123</span>
          </a>
          <a href="tel:119" className="profile-menu-item">
            <span className="menu-icon">🚒</span>
            <span className="menu-label">Bomberos</span>
            <span className="menu-number">119</span>
          </a>
          <a href="tel:132" className="profile-menu-item">
            <span className="menu-icon">🏥</span>
            <span className="menu-label">Cruz Roja</span>
            <span className="menu-number">132</span>
          </a>
          <a href="tel:767" className="profile-menu-item">
            <span className="menu-icon">🚑</span>
            <span className="menu-label">SIMIT / Tránsito</span>
            <span className="menu-number">767</span>
          </a>
        </div>
      </div>

      {/* App Info */}
      <div className="profile-section">
        <h2 className="profile-section-title">Acerca de</h2>
        <div className="profile-menu">
          <div className="profile-menu-item static">
            <span className="menu-icon">🚗</span>
            <span className="menu-label">FixingGo</span>
            <span className="menu-version">v1.0.0</span>
          </div>
          <div className="profile-menu-item static">
            <span className="menu-icon">📱</span>
            <span className="menu-label">Disponible en Web, Android e iOS</span>
          </div>
        </div>
      </div>

      {/* Logout */}
      <div className="profile-section">
        <button
          className="logout-btn"
          onClick={handleLogout}
          disabled={loggingOut}
        >
          {loggingOut ? 'Cerrando sesión...' : '🚪 Cerrar Sesión'}
        </button>
      </div>

      {/* Bottom padding */}
      <div style={{ height: '80px' }} />
    </div>
  );
};

export default Profile;
