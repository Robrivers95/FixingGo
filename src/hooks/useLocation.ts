import { useState, useEffect } from 'react';
import type { LocationState } from '../types';

const DEFAULT_LOCATION: LocationState = {
  lat: 4.6097,
  lng: -74.0817,
  city: 'Bogotá',
  municipality: 'Bogotá D.C.',
  accuracy: 0,
};

export const useLocation = () => {
  const [location, setLocation] = useState<LocationState | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const reverseGeocode = async (lat: number, lng: number): Promise<{ city: string; municipality: string }> => {
    try {
      const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;
      const response = await fetch(
        `https://maps.googleapis.com/maps/api/geocode/json?latlng=${lat},${lng}&key=${apiKey}&language=es`
      );
      const data = await response.json();

      if (data.results && data.results.length > 0) {
        const result = data.results[0];
        let city = '';
        let municipality = '';

        for (const component of result.address_components) {
          if (component.types.includes('locality')) {
            city = component.long_name;
          }
          if (component.types.includes('administrative_area_level_2')) {
            municipality = component.long_name;
          }
          if (component.types.includes('administrative_area_level_1') && !municipality) {
            municipality = component.long_name;
          }
        }

        return { city: city || municipality || 'Ciudad', municipality: municipality || city || 'Municipio' };
      }
    } catch {
      // ignore reverse geocoding errors
    }
    return { city: DEFAULT_LOCATION.city, municipality: DEFAULT_LOCATION.municipality };
  };

  const getLocation = () => {
    setLoading(true);
    setError(null);

    if (!navigator.geolocation) {
      setError('Geolocalización no disponible en este dispositivo');
      setLocation(DEFAULT_LOCATION);
      setLoading(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude, accuracy } = position.coords;
        const { city, municipality } = await reverseGeocode(latitude, longitude);
        setLocation({
          lat: latitude,
          lng: longitude,
          city,
          municipality,
          accuracy,
        });
        setLoading(false);
      },
      (err) => {
        console.warn('Geolocation error:', err.message);
        setError('No se pudo obtener la ubicación. Usando ubicación por defecto.');
        setLocation(DEFAULT_LOCATION);
        setLoading(false);
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 }
    );
  };

  useEffect(() => {
    getLocation();
  }, []);

  return { location, loading, error, refresh: getLocation };
};
