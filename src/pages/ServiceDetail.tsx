import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getServiceById, getReviewsByService, addReview } from '../firebase/firestore';
import type { ServiceProvider, Review } from '../types';
import { CATEGORIES } from '../types';
import { useAuth } from '../context/AuthContext';
import './ServiceDetail.css';

const ServiceDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { currentUser } = useAuth();
  const [service, setService] = useState<ServiceProvider | null>(null);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!id) return;
    const fetchData = async () => {
      setLoading(true);
      try {
        const [serviceData, reviewsData] = await Promise.all([
          getServiceById(id),
          getReviewsByService(id),
        ]);
        setService(serviceData);
        setReviews(reviewsData);
      } catch (err) {
        console.error('Error fetching service detail:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id]);

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser || !id) return;
    setSubmitting(true);
    try {
      await addReview({
        serviceId: id,
        userId: currentUser.uid,
        userName: currentUser.displayName || 'Usuario',
        rating: reviewRating,
        comment: reviewComment,
      });
      setReviewComment('');
      setReviewRating(5);
      setShowReviewForm(false);
      // Refresh reviews
      const updatedReviews = await getReviewsByService(id);
      setReviews(updatedReviews);
    } catch (err) {
      console.error('Error submitting review:', err);
    } finally {
      setSubmitting(false);
    }
  };

  const openMaps = () => {
    if (!service) return;
    const { lat, lng } = service.location;
    const url = `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;
    window.open(url, '_blank');
  };

  if (loading) {
    return (
      <div className="detail-loading">
        <div className="spinner" />
        <p>Cargando...</p>
      </div>
    );
  }

  if (!service) {
    return (
      <div className="detail-not-found">
        <p>Servicio no encontrado</p>
        <button onClick={() => navigate('/services')}>← Volver</button>
      </div>
    );
  }

  const category = CATEGORIES.find((c) => c.id === service.category);
  const renderStars = (rating: number, interactive = false) => {
    return [1, 2, 3, 4, 5].map((star) => (
      <button
        key={star}
        className={`star ${star <= rating ? 'filled' : ''} ${interactive ? 'interactive' : ''}`}
        onClick={() => interactive && setReviewRating(star)}
        disabled={!interactive}
      >
        ★
      </button>
    ));
  };

  return (
    <div className="detail-page">
      {/* Header */}
      <div
        className="detail-header"
        style={{ background: `linear-gradient(135deg, ${category?.color || '#1565C0'}, ${category?.color || '#1565C0'}CC)` }}
      >
        <button className="back-btn" onClick={() => navigate(-1)}>
          ← Volver
        </button>
        <div className="detail-hero-icon">{category?.icon || '🔧'}</div>
        <h1 className="detail-name">{service.name}</h1>
        <span className="detail-category">{category?.label}</span>
        <div className="detail-rating">
          <span className="stars-display">
            {'★'.repeat(Math.round(service.rating))}{'☆'.repeat(5 - Math.round(service.rating))}
          </span>
          <span className="detail-rating-text">
            {service.rating.toFixed(1)} ({service.reviewCount} reseñas)
          </span>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="detail-actions">
        <a href={`tel:${service.phone}`} className="action-btn call">
          📞 Llamar
        </a>
        {service.whatsapp && (
          <a
            href={`https://wa.me/${service.whatsapp.replace(/\D/g, '')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="action-btn whatsapp"
          >
            💬 WhatsApp
          </a>
        )}
        <button className="action-btn directions" onClick={openMaps}>
          🗺️ Cómo llegar
        </button>
      </div>

      {/* Info Cards */}
      <div className="detail-section">
        <div className="info-card">
          <div className="info-row">
            <span className="info-label">📍 Dirección</span>
            <span className="info-value">{service.address}, {service.city}</span>
          </div>
          <div className="info-row">
            <span className="info-label">🏙️ Municipio</span>
            <span className="info-value">{service.municipality}</span>
          </div>
          <div className="info-row">
            <span className="info-label">📞 Teléfono</span>
            <a href={`tel:${service.phone}`} className="info-value link">{service.phone}</a>
          </div>
          {service.email && (
            <div className="info-row">
              <span className="info-label">✉️ Email</span>
              <a href={`mailto:${service.email}`} className="info-value link">{service.email}</a>
            </div>
          )}
          <div className="info-row">
            <span className="info-label">🕐 Horario</span>
            <span className="info-value">
              {service.isOpen24h ? '24 horas' : 'Horario de negocio'}
            </span>
          </div>
          <div className="info-row">
            <span className="info-label">✅ Estado</span>
            <span className={`info-value ${service.isAvailable ? 'available' : 'unavailable'}`}>
              {service.isAvailable ? 'Disponible ahora' : 'No disponible'}
            </span>
          </div>
        </div>
      </div>

      {/* Description */}
      {service.description && (
        <div className="detail-section">
          <h2 className="section-heading">Descripción</h2>
          <p className="detail-description">{service.description}</p>
        </div>
      )}

      {/* Reviews */}
      <div className="detail-section">
        <div className="reviews-header">
          <h2 className="section-heading">Reseñas</h2>
          {currentUser && (
            <button
              className="add-review-btn"
              onClick={() => setShowReviewForm(!showReviewForm)}
            >
              + Dejar reseña
            </button>
          )}
        </div>

        {showReviewForm && (
          <form onSubmit={handleSubmitReview} className="review-form">
            <div className="star-rating">
              {renderStars(reviewRating, true)}
            </div>
            <textarea
              className="review-textarea"
              placeholder="Cuéntanos tu experiencia..."
              value={reviewComment}
              onChange={(e) => setReviewComment(e.target.value)}
              required
              rows={3}
            />
            <div className="review-form-actions">
              <button
                type="button"
                className="review-cancel"
                onClick={() => setShowReviewForm(false)}
              >
                Cancelar
              </button>
              <button type="submit" className="review-submit" disabled={submitting}>
                {submitting ? 'Enviando...' : 'Enviar Reseña'}
              </button>
            </div>
          </form>
        )}

        {reviews.length > 0 ? (
          <div className="reviews-list">
            {reviews.map((review) => (
              <div key={review.id} className="review-item">
                <div className="review-header">
                  <span className="reviewer-name">{review.userName}</span>
                  <span className="review-stars" style={{ color: '#F59E0B' }}>
                    {'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}
                  </span>
                </div>
                <p className="review-comment">{review.comment}</p>
                <span className="review-date">
                  {new Date(review.createdAt).toLocaleDateString('es-CO', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </span>
              </div>
            ))}
          </div>
        ) : (
          <p className="no-reviews">Sé el primero en dejar una reseña.</p>
        )}
      </div>

      {/* Bottom padding for nav */}
      <div style={{ height: '80px' }} />
    </div>
  );
};

export default ServiceDetail;
