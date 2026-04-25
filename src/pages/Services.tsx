import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { getAllServices } from '../firebase/firestore';
import type { ServiceProvider } from '../types';
import type { ServiceCategory } from '../types';
import { CATEGORIES } from '../types';
import ServiceCard from '../components/ServiceCard';
import './Services.css';

const Services: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryParam = searchParams.get('category') as ServiceCategory | null;
  const [services, setServices] = useState<ServiceProvider[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<ServiceCategory | undefined>(
    categoryParam || undefined
  );
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const fetchServices = async () => {
      setLoading(true);
      try {
        const data = await getAllServices(selectedCategory);
        setServices(data);
      } catch (err) {
        console.error('Error fetching services:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchServices();
  }, [selectedCategory]);

  const handleCategoryChange = (category: ServiceCategory | undefined) => {
    setSelectedCategory(category);
    if (category) {
      setSearchParams({ category });
    } else {
      setSearchParams({});
    }
  };

  const filteredServices = services.filter((s) => {
    if (!searchQuery) return true;
    const q = searchQuery.toLowerCase();
    return (
      s.name.toLowerCase().includes(q) ||
      s.city.toLowerCase().includes(q) ||
      s.municipality.toLowerCase().includes(q) ||
      s.address.toLowerCase().includes(q) ||
      s.description.toLowerCase().includes(q)
    );
  });

  return (
    <div className="services-page">
      {/* Search */}
      <div className="services-search-bar">
        <span className="search-icon">🔍</span>
        <input
          type="text"
          placeholder="Buscar taller, grúa, ciudad..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="search-input"
        />
        {searchQuery && (
          <button className="clear-search" onClick={() => setSearchQuery('')}>
            ✕
          </button>
        )}
      </div>

      {/* Category Filter */}
      <div className="category-filter">
        <button
          className={`filter-chip ${!selectedCategory ? 'active' : ''}`}
          onClick={() => handleCategoryChange(undefined)}
        >
          Todos
        </button>
        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            className={`filter-chip ${selectedCategory === cat.id ? 'active' : ''}`}
            style={selectedCategory === cat.id ? { backgroundColor: cat.bgColor, color: cat.color, borderColor: cat.color } : {}}
            onClick={() => handleCategoryChange(cat.id)}
          >
            {cat.icon} {cat.label}
          </button>
        ))}
      </div>

      {/* Results Header */}
      <div className="results-header">
        <span className="results-count">
          {loading ? 'Cargando...' : `${filteredServices.length} resultado${filteredServices.length !== 1 ? 's' : ''}`}
        </span>
      </div>

      {/* Services List */}
      <div className="services-content">
        {loading ? (
          <div className="loading-list">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="skeleton-card" />
            ))}
          </div>
        ) : filteredServices.length > 0 ? (
          <div className="services-list">
            {filteredServices.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        ) : (
          <div className="no-results">
            <div className="no-results-icon">🔍</div>
            <h3>Sin resultados</h3>
            <p>No encontramos servicios con esa búsqueda.</p>
            <button
              className="clear-filters-btn"
              onClick={() => {
                setSearchQuery('');
                handleCategoryChange(undefined);
              }}
            >
              Limpiar filtros
            </button>
          </div>
        )}
      </div>

      {/* Bottom padding for nav */}
      <div style={{ height: '80px' }} />
    </div>
  );
};

export default Services;
