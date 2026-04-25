import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useLocation } from '../hooks/useLocation';
import { getAllServices } from '../firebase/firestore';
import type { ServiceProvider } from '../types';
import { CATEGORIES } from '../types';
import ServiceCard from '../components/ServiceCard';
import './Home.css';

const Home: React.FC = () => {
  const { currentUser } = useAuth();
  const { location, loading: locationLoading } = useLocation();
  const navigate = useNavigate();
  const [featuredServices, setFeaturedServices] = useState<ServiceProvider[]>([]);
  const [loadingServices, setLoadingServices] = useState(true);

  useEffect(() => {
    const fetchServices = async () => {
      setLoadingServices(true);
      try {
        const services = await getAllServices();
        setFeaturedServices(services.slice(0, 6));
      } catch (err) {
        console.error('Error fetching services:', err);
      } finally {
        setLoadingServices(false);
      }
    };
    fetchServices();
  }, []);

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Buenos días';
    if (hour < 18) return 'Buenas tardes';
    return 'Buenas noches';
  };

  const handleEmergency = () => {
    navigate('/map');
  };

  return (
    <div className="home-page">
      {/* Hero Section */}
      <div className="home-hero">
        <div className="hero-content">
          <p className="hero-greeting">
            {getGreeting()}, {currentUser?.displayName?.split(' ')[0] || 'conductor'} 👋
          </p>
          <h1 className="hero-title">¿Necesitas ayuda?</h1>
          {locationLoading ? (
            <p className="hero-location">📍 Detectando tu ubicación...</p>
          ) : location ? (
            <p className="hero-location">📍 {location.city}, {location.municipality}</p>
          ) : null}
        </div>
        <button className="emergency-btn" onClick={handleEmergency}>
          🆘 Emergencia Vial
        </button>
      </div>

      {/* Categories */}
      <div className="home-section">
        <h2 className="section-title">Servicios</h2>
        <div className="categories-grid">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              className="category-item"
              style={{ backgroundColor: cat.bgColor }}
              onClick={() => navigate(`/services?category=${cat.id}`)}
            >
              <span className="category-icon">{cat.icon}</span>
              <span className="category-label" style={{ color: cat.color }}>
                {cat.label}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="home-section">
        <h2 className="section-title">Acceso Rápido</h2>
        <div className="quick-actions">
          <button
            className="quick-action-btn"
            onClick={() => navigate('/map')}
          >
            <span className="quick-icon">🗺️</span>
            <span>Ver en Mapa</span>
          </button>
          <button
            className="quick-action-btn"
            onClick={() => navigate('/services')}
          >
            <span className="quick-icon">📋</span>
            <span>Todos los Servicios</span>
          </button>
          <a href="tel:123" className="quick-action-btn">
            <span className="quick-icon">🚔</span>
            <span>Emergencias 123</span>
          </a>
          <a href="tel:119" className="quick-action-btn">
            <span className="quick-icon">🚒</span>
            <span>Bomberos 119</span>
          </a>
        </div>
      </div>

      {/* Featured Services */}
      <div className="home-section">
        <div className="section-header">
          <h2 className="section-title">Servicios Destacados</h2>
          <button
            className="section-link"
            onClick={() => navigate('/services')}
          >
            Ver todos →
          </button>
        </div>
        {loadingServices ? (
          <div className="loading-grid">
            {[1, 2, 3].map((i) => (
              <div key={i} className="skeleton-card" />
            ))}
          </div>
        ) : featuredServices.length > 0 ? (
          <div className="services-list">
            {featuredServices.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <p>🔧 Aún no hay servicios registrados.</p>
            <p>Sé el primero en registrar tu negocio.</p>
          </div>
        )}
      </div>

      {/* Bottom padding for nav */}
      <div style={{ height: '80px' }} />
    </div>
  );
};

export default Home;
