import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Plus, Search } from 'lucide-react';
import { services, categories } from '../servicesData';
import { useAppContext } from '../AppContext';

function Services() {
  const {
    selectedCategory,
    setSelectedCategory,
    selectedServices,
    toggleService,
    isSelected,
    clearServices,
    totalCost,
  } = useAppContext();

  const [search, setSearch] = useState('');

  const filteredServices = services.filter((item) => {
    const matchesCategory =
      selectedCategory === 'All' || item.category === selectedCategory;
    const query = search.trim().toLowerCase();
    const matchesSearch =
      !query ||
      item.title.toLowerCase().includes(query) ||
      item.description.toLowerCase().includes(query);
    return matchesCategory && matchesSearch;
  });

  const resetFilters = () => {
    setSelectedCategory('All');
    setSearch('');
  };

  return (
    <div className="container">
      <div className="page-header">
        <h1>Our Services</h1>
        <p>
          Filter by category or search below. Any services you select stay saved
          across pages and attach automatically to the Contact form.
        </p>
      </div>

      {selectedServices.length > 0 && (
        <div className="selected-summary">
          <div>
            <strong>
              {selectedServices.length} service{selectedServices.length > 1 ? 's' : ''}{' '}
              selected
            </strong>{' '}
            - Estimated total: <strong>${totalCost}</strong>
          </div>
          <div className="selected-summary-actions">
            <button
              type="button"
              className="btn btn-outline btn-small"
              onClick={clearServices}
            >
              Clear
            </button>
            <Link to="/contact" className="btn btn-primary btn-small">
              Go to Contact
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      )}

      <div className="services-controls">
        <div className="filter-bar">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`filter-btn ${selectedCategory === cat ? 'active' : ''}`}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="search-box">
          <Search size={16} className="search-icon" />
          <input
            type="text"
            className="search-input"
            placeholder="Search services..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <section className="section" style={{ paddingTop: 0 }}>
        {filteredServices.length === 0 ? (
          <div className="card empty-state">
            <p>No services match "{search}".</p>
            <div>
              <button
                type="button"
                className="btn btn-outline btn-small"
                onClick={resetFilters}
              >
                Reset Filters
              </button>
            </div>
          </div>
        ) : (
          <div className="grid-3">
            {filteredServices.map((service) => {
              const added = isSelected(service.id);
              return (
                <div
                  key={service.id}
                  className={`card card-hover ${added ? 'card-selected' : ''}`}
                >
                  <div className="service-top">
                    <span className="category-tag">{service.category}</span>
                    <span className="timeline-text">{service.timeline}</span>
                  </div>

                  <h3>{service.title}</h3>
                  <p>{service.description}</p>

                  <ul className="feature-list">
                    {service.features.map((feat) => (
                      <li key={feat}>
                        <Check size={15} className="feature-check" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="service-footer">
                    <span className="price">${service.price}</span>
                    <button
                      type="button"
                      className={`btn btn-small ${added ? 'btn-selected' : 'btn-primary'}`}
                      onClick={() => toggleService(service)}
                    >
                      {added ? (
                        <>
                          <Check size={14} /> Selected
                        </>
                      ) : (
                        <>
                          <Plus size={14} /> Select
                        </>
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="section-header">
          <div>
            <h2>Common Questions</h2>
          </div>
        </div>
        <div className="faq-list">
          <details className="faq-item">
            <summary>How does the quote estimate work?</summary>
            <p>
              Select any combination of services above to see a ballpark total.
              Your selections stay saved as you browse and appear on the Contact
              page so you do not have to retype them.
            </p>
          </details>
          <details className="faq-item">
            <summary>Do you help with hosting and deployment?</summary>
            <p>
              Yes. Every React project is configured for clean deployment on
              Vercel or Netlify with proper client-side routing rewrites.
            </p>
          </details>
          <details className="faq-item">
            <summary>Can we start with just one small page?</summary>
            <p>
              Definitely. Many clients start with a single landing page and add
              more features later once they launch.
            </p>
          </details>
        </div>
      </section>
    </div>
  );
}

export default Services;
