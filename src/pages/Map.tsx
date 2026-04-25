import React, { useEffect, useRef, useState } from 'react';
import { setOptions, importLibrary } from '@googlemaps/js-api-loader';
import { useLocation } from '../hooks/useLocation';
import { getAllServices } from '../firebase/firestore';
import type { ServiceProvider } from '../types';
import { type ServiceCategory, CATEGORIES } from '../types';
import { useNavigate } from 'react-router-dom';
import './Map.css';

const Map: React.FC = () => {
  const mapRef = useRef<HTMLDivElement>(null);
  const googleMapRef = useRef<google.maps.Map | null>(null);
  const markersRef = useRef<google.maps.Marker[]>([]);
  const { location, loading: locationLoading } = useLocation();
  const [services, setServices] = useState<ServiceProvider[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<ServiceCategory | undefined>();
  const [selectedService, setSelectedService] = useState<ServiceProvider | null>(null);
  const [mapLoaded, setMapLoaded] = useState(false);
  const [mapError, setMapError] = useState<string | null>(null);
  const navigate = useNavigate();

  // Load Google Maps
  useEffect(() => {
    const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;
    if (!apiKey) {
      setMapError('Google Maps API key no configurada. Configure VITE_GOOGLE_MAPS_API_KEY en .env');
      return;
    }

    setOptions({
      key: apiKey,
      v: 'weekly',
      libraries: ['maps', 'marker'],
      language: 'es',
      region: 'CO',
    });

    importLibrary('maps')
      .then(() => setMapLoaded(true))
      .catch((err: Error) => {
        console.error('Google Maps error:', err);
        setMapError('No se pudo cargar Google Maps. Verifica la clave API.');
      });
  }, []);

  // Initialize map when loaded and location available
  useEffect(() => {
    if (!mapLoaded || locationLoading || !location || !mapRef.current) return;

    const map = new google.maps.Map(mapRef.current, {
      center: { lat: location.lat, lng: location.lng },
      zoom: 14,
      mapTypeControl: false,
      streetViewControl: false,
      fullscreenControl: false,
      styles: [
        {
          featureType: 'poi',
          elementType: 'labels',
          stylers: [{ visibility: 'off' }],
        },
      ],
    });

    // User location marker
    new google.maps.Marker({
      position: { lat: location.lat, lng: location.lng },
      map,
      title: 'Tu ubicación',
      icon: {
        path: google.maps.SymbolPath.CIRCLE,
        scale: 10,
        fillColor: '#1565C0',
        fillOpacity: 1,
        strokeColor: 'white',
        strokeWeight: 3,
      },
    });

    googleMapRef.current = map;
  }, [mapLoaded, locationLoading, location]);

  // Fetch services
  useEffect(() => {
    const fetchServices = async () => {
      try {
        const data = await getAllServices(selectedCategory);
        setServices(data);
      } catch (err) {
        console.error('Error fetching services:', err);
      }
    };
    fetchServices();
  }, [selectedCategory]);

  // Update markers when services change
  useEffect(() => {
    if (!googleMapRef.current) return;

    // Clear old markers
    markersRef.current.forEach((m) => m.setMap(null));
    markersRef.current = [];

    // Add new markers
    services.forEach((service) => {
      const category = CATEGORIES.find((c) => c.id === service.category);
      const marker = new google.maps.Marker({
        position: { lat: service.location.lat, lng: service.location.lng },
        map: googleMapRef.current!,
        title: service.name,
        label: {
          text: category?.icon || '🔧',
          fontSize: '18px',
        },
        icon: {
          path: google.maps.SymbolPath.CIRCLE,
          scale: 20,
          fillColor: category?.color || '#1565C0',
          fillOpacity: 0.9,
          strokeColor: 'white',
          strokeWeight: 2,
        },
      });

      marker.addListener('click', () => {
        setSelectedService(service);
        googleMapRef.current?.panTo({ lat: service.location.lat, lng: service.location.lng });
      });

      markersRef.current.push(marker);
    });
  }, [services, mapLoaded]);

  const handleCenterOnUser = () => {
    if (!location || !googleMapRef.current) return;
    googleMapRef.current.panTo({ lat: location.lat, lng: location.lng });
    googleMapRef.current.setZoom(14);
  };

  return (
    <div className="map-page">
      {/* Category filter */}
      <div className="map-filter">
        <div className="category-filter-bar">
          <button
            className={`filter-chip ${!selectedCategory ? 'active' : ''}`}
            onClick={() => setSelectedCategory(undefined)}
          >
            Todos
          </button>
          {CATEGORIES.slice(0, 5).map((cat) => (
            <button
              key={cat.id}
              className={`filter-chip ${selectedCategory === cat.id ? 'active' : ''}`}
              style={selectedCategory === cat.id ? { backgroundColor: cat.bgColor, color: cat.color, borderColor: cat.color } : {}}
              onClick={() => setSelectedCategory(selectedCategory === cat.id ? undefined : cat.id)}
            >
              {cat.icon} {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Map Container */}
      <div className="map-container" ref={mapRef}>
        {(locationLoading || !mapLoaded) && !mapError && (
          <div className="map-loading">
            <div className="spinner" />
            <p>{locationLoading ? 'Detectando ubicación...' : 'Cargando mapa...'}</p>
          </div>
        )}
        {mapError && (
          <div className="map-error">
            <div className="map-error-icon">🗺️</div>
            <h3>Mapa no disponible</h3>
            <p>{mapError}</p>
          </div>
        )}
      </div>

      {/* Center on user button */}
      {mapLoaded && (
        <button className="center-btn" onClick={handleCenterOnUser}>
          📍
        </button>
      )}

      {/* Service count badge */}
      <div className="services-count-badge">
        {services.length} servicios en el mapa
      </div>

      {/* Selected service bottom sheet */}
      {selectedService && (
        <div className="service-bottom-sheet">
          <button
            className="close-sheet"
            onClick={() => setSelectedService(null)}
          >
            ✕
          </button>
          <div className="sheet-content">
            <div
              className="sheet-icon"
              style={{
                backgroundColor:
                  CATEGORIES.find((c) => c.id === selectedService.category)?.bgColor,
              }}
            >
              {CATEGORIES.find((c) => c.id === selectedService.category)?.icon}
            </div>
            <div className="sheet-info">
              <h3 className="sheet-name">{selectedService.name}</h3>
              <p className="sheet-address">📍 {selectedService.address}, {selectedService.city}</p>
              <p className="sheet-phone">📞 {selectedService.phone}</p>
            </div>
          </div>
          <div className="sheet-actions">
            <a href={`tel:${selectedService.phone}`} className="sheet-btn call">
              📞 Llamar
            </a>
            <button
              className="sheet-btn details"
              onClick={() => navigate(`/services/${selectedService.id}`)}
            >
              Ver detalles →
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Map;
