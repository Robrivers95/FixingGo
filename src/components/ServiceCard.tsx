import React from 'react';
import { useNavigate } from 'react-router-dom';
import type { ServiceProvider } from '../types';
import { CATEGORIES } from '../types';
import './ServiceCard.css';

interface ServiceCardProps {
  service: ServiceProvider;
  compact?: boolean;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ service, compact = false }) => {
  const navigate = useNavigate();
  const category = CATEGORIES.find((c) => c.id === service.category);

  const renderStars = (rating: number) => {
    return '★'.repeat(Math.round(rating)) + '☆'.repeat(5 - Math.round(rating));
  };

  return (
    <div
      className={`service-card ${compact ? 'compact' : ''}`}
      onClick={() => navigate(`/services/${service.id}`)}
    >
      <div
        className="service-card-icon"
        style={{ backgroundColor: category?.bgColor || '#F5F5F5' }}
      >
        <span>{category?.icon || '🔧'}</span>
      </div>
      <div className="service-card-info">
        <div className="service-card-header">
          <h3 className="service-card-name">{service.name}</h3>
          <span
            className="service-badge"
            style={{
              backgroundColor: category?.bgColor,
              color: category?.color,
            }}
          >
            {category?.label}
          </span>
        </div>
        <p className="service-card-address">📍 {service.address}, {service.city}</p>
        <div className="service-card-footer">
          <div className="service-rating">
            <span className="stars" style={{ color: '#F59E0B' }}>
              {renderStars(service.rating)}
            </span>
            <span className="rating-count">({service.reviewCount})</span>
          </div>
          <div className="service-status">
            {service.isOpen24h && (
              <span className="badge-24h">24h</span>
            )}
            <span
              className={`badge-status ${service.isAvailable ? 'available' : 'unavailable'}`}
            >
              {service.isAvailable ? '● Disponible' : '● No disponible'}
            </span>
          </div>
        </div>
        {!compact && service.phone && (
          <a
            href={`tel:${service.phone}`}
            className="service-call-btn"
            onClick={(e) => e.stopPropagation()}
          >
            📞 {service.phone}
          </a>
        )}
      </div>
    </div>
  );
};

export default ServiceCard;
