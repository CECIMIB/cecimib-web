import React, { useRef, useEffect, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, MapPin, Building2 } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link, useLocation } from 'react-router-dom';
import CollaboratorsMap from './CollaboratorsMap';
import orcidLogo from '../assets/orcid_logo.svg';
import researchGateLogo from '../assets/research-gate-logo.svg';
import linkedinLogo from '../assets/linkedin-icon.svg';
import scholarLogo from '../assets/Google_Scholar_logo.svg';

const collaborators = [
  { id: 'fabriccio', flag: '🇵🇪', orcid: 'https://orcid.org/0000-0002-8056-2112' },
  { id: 'foday', flag: '🇸🇱 🇻🇪', orcid: 'https://orcid.org/0009-0002-1988-5462' },
  { id: 'johana', flag: '🇨🇴', orcid: 'https://orcid.org/0000-0003-2445-3680' },
  { id: 'kevin', flag: '🇨🇴', orcid: 'https://orcid.org/0000-0002-6212-7141' },
  { id: 'sulaiman', flag: '🇸🇱', orcid: 'https://orcid.org/0009-0004-4862-3474' },
  { id: 'juan', flag: '🇨🇴', orcid: 'https://orcid.org/0000-0002-2363-6058' },
  { id: 'wendy', flag: '🇪🇨', orcid: 'https://orcid.org/0000-0002-7167-3232' },
  { id: 'johan', flag: '🇨🇴', orcid: 'https://orcid.org/0009-0003-3429-7463' },
  { id: 'jhony', flag: '🇨🇴', orcid: 'https://orcid.org/0000-0002-0784-6688' },
  { id: 'yelson', flag: '🇪🇸', orcid: 'https://orcid.org/0000-0002-7498-5346' },
  { id: 'alexis', flag: '🇳🇮 🇺🇸', orcid: 'https://orcid.org/0000-0001-6987-5030' },
  { id: 'patricia', flag: '🇳🇮', orcid: 'https://orcid.org/0000-0002-7779-9995' },
  { id: 'luz', flag: '🇨🇴', orcid: 'https://orcid.org/0009-0002-0195-4108' },
  { id: 'martha', flag: '🇨🇴', orcid: 'https://orcid.org/0000-0002-0525-649X' }
];

const Researchers = () => {
  const { t } = useTranslation();
  const carouselRef = useRef(null);
  const location = useLocation();
  const [metrics, setMetrics] = useState(null);
  const [showCollaborators, setShowCollaborators] = useState(true);

  useEffect(() => {
    fetch(`${import.meta.env.BASE_URL}data/metrics.json`)
      .then(res => res.json())
      .then(data => setMetrics(data))
      .catch(err => console.error('Error fetching metrics:', err));
  }, []);

  const scrollCarousel = (direction) => {
    if (carouselRef.current) {
      const container = carouselRef.current;
      const card = container.querySelector('.collaborator-card');
      if (!card) return;

      const style = window.getComputedStyle(container);
      const gap = parseFloat(style.gap) || 24;
      const scrollAmount = card.offsetWidth + gap;

      if (direction === 'left') {
        container.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
      } else {
        container.scrollBy({ left: scrollAmount, behavior: 'smooth' });
      }
    }
  };

  // The collaborators section is now always visible
  useEffect(() => {
    const path = location.pathname.substring(1);
    if (path === 'collaborators') {
      const element = document.getElementById('collaborators');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, [location]);

  // Center carousel scroll initially when panel is opened
  useEffect(() => {
    if (carouselRef.current) {
      const container = carouselRef.current;
      const card = container.querySelector('.collaborator-card');
      if (card) {
        setTimeout(() => {
          const style = window.getComputedStyle(container);
          const gap = parseFloat(style.gap) || 24;
          const scrollAmount = card.offsetWidth + gap;
          
          // Disable smooth scroll temporarily so it jumps instantly
          container.style.scrollBehavior = 'auto';
          container.scrollLeft = scrollAmount * collaborators.length * 10;
          
          // Re-enable smooth scroll after jumping
          requestAnimationFrame(() => {
            // A small timeout ensures the jump finishes before restoring smooth scroll
            setTimeout(() => {
              container.style.scrollBehavior = '';
            }, 10);
          });
        }, 50);
      }
    }
  }, []);

  const extendedCollaborators = Array(20).fill(collaborators).flat();

  const researchers = [
    {
      id: 'david',
      name: "David A. Hernandez-Paez",
      email: "david@cecimib.com",
      photo: `${import.meta.env.BASE_URL}researchers/david-hernandez-paez.webp`,
      links: {
        linkedin: "https://www.linkedin.com/in/david-a-hernandez-paez-463a24273/",
        orcid: "https://orcid.org/0000-0002-6742-3185",
        scholar: "https://scholar.google.es/citations?user=KviJPbAAAAAJ&hl=es",
        researchgate: "https://www.researchgate.net/profile/David-Hernandez-Paez"
      }
    },
    {
      id: 'ivan',
      name: "Ivan David Lozada-Martinez",
      email: "ivan@cecimib.com",
      photo: `${import.meta.env.BASE_URL}researchers/ivan-lozada-martinez.webp`,
      links: {
        linkedin: "https://www.linkedin.com/in/ivan-david-lozada-martinez/?originalSubdomain=co",
        orcid: "https://orcid.org/0000-0002-1960-7334",
        scholar: "https://scholar.google.es/citations?user=fA3e4-8AAAAJ&hl=es&oi=ao",
        researchgate: "https://www.researchgate.net/profile/Ivan-David-Lozada-Martinez"
      }
    },
    {
      id: 'andy',
      name: "Andy A. Acosta-Monterrosa",
      email: "andy@cecimib.com",
      photo: `${import.meta.env.BASE_URL}researchers/andy-acosta-monterrosa.webp`,
      links: {
        linkedin: "https://www.linkedin.com/in/andy-a-acosta-monterrosa-08a7b2353/",
        orcid: "https://orcid.org/0000-0002-6860-1043",
        scholar: "https://scholar.google.es/citations?user=jccSioEAAAAJ&hl=es",
        researchgate: "https://www.researchgate.net/profile/Andy-A-Acosta-Monterrosa"
      }
    }
  ];

  const toggleCollaborators = () => {
    setShowCollaborators(prev => !prev);
  };

  return (
    <section id="researchers" className="section researchers">
      <div className="container">
        <div className="section-header">
          <h2>{t('researchers.title')}</h2>
          <div className="underline"></div>
        </div>

        <div className="researchers-grid">
          {researchers.map((researcher, index) => (
            <div key={index} className="researcher-card">
              <Link to={`/researcher/${researcher.id}`} className="image-wrapper" style={{ display: 'block' }}>
                <img src={researcher.photo} alt={researcher.name} loading="lazy" decoding="async" style={{ cursor: 'pointer' }} />
              </Link>
              <div className="researcher-info">
                <h3>{researcher.name}</h3>
                <span className="role">{t(`researchers.${researcher.id}.role`)}</span>
                {researcher.email && (
                  <a href={`mailto:${researcher.email}`} className="researcher-email">
                    {researcher.email}
                  </a>
                )}
                <p>{t(`researchers.${researcher.id}.bio`)}</p>

                <Link to={`/researcher/${researcher.id}`} className="view-more-link">
                  {t('researchers_details.view_more')} <ArrowRight size={16} />
                </Link>

                {metrics && metrics[researcher.id] && (
                  <div className="researcher-metrics-badges">
                    <div className="metric-badge">
                      <span className="badge-value">{metrics[researcher.id].works_count}</span>
                      <span className="badge-label">{t('researchers_details.works')}</span>
                    </div>
                    <div className="metric-badge">
                      <span className="badge-value">{metrics[researcher.id].h_index}</span>
                      <span className="badge-label">{t('researchers_details.h_index')}</span>
                    </div>
                    <div className="metric-badge">
                      <span className="badge-value">{metrics[researcher.id].cited_by_count}</span>
                      <span className="badge-label">{t('researchers_details.citations')}</span>
                    </div>
                  </div>
                )}

                <div className="social-links">
                  {researcher.links.linkedin && (
                    <a href={researcher.links.linkedin} target="_blank" rel="noopener noreferrer" title="LinkedIn">
                      <img src={linkedinLogo} alt="LinkedIn" width={20} height={20} />
                    </a>
                  )}
                  {researcher.links.orcid && (
                    <a href={researcher.links.orcid} target="_blank" rel="noopener noreferrer" title="ORCiD">
                      <img src={orcidLogo} alt="ORCiD" width={20} height={20} />
                    </a>
                  )}
                  {researcher.links.scholar && (
                    <a href={researcher.links.scholar} target="_blank" rel="noopener noreferrer" title="Google Scholar">
                      <img src={scholarLogo} alt="Google Scholar" width={20} height={20} />
                    </a>
                  )}
                  {researcher.links.researchgate && (
                    <a href={researcher.links.researchgate} target="_blank" rel="noopener noreferrer" title="ResearchGate">
                      <img src={researchGateLogo} alt="ResearchGate" width={20} height={20} />
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Collaborators Panel (Always Visible) */}
        <div id="collaborators" className="collaborators-panel expanded" style={{ maxHeight: 'none', opacity: 1, overflow: 'visible' }}>
          <div className="collaborators-panel-inner" style={{ transform: 'none' }}>
            <h3 className="collab-section-title">{t('collaborators.title')}</h3>
            <p className="collab-section-subtitle">{t('collaborators.subtitle')}</p>

            {/* Interactive World Map */}
            <CollaboratorsMap />

            <div className="collaborators-carousel-container">
              <button className="carousel-btn left" onClick={() => scrollCarousel('left')} aria-label="Anterior">
                <ChevronLeft size={24} />
              </button>
              <div className="collaborators-grid carousel-view" ref={carouselRef}>
                {extendedCollaborators.map((collab, index) => (
                <div key={`${collab.id}-${index}`} className="collaborator-card">
                  <div className="collab-avatar">
                    <span className="collab-initials">
                      {t(`collaborators.${collab.id}.name`).split(' ').map(w => w[0]).filter((_, i, arr) => i === 0 || i === arr.length - 1).join('')}
                    </span>
                  </div>
                  <div className="collab-info">
                    <h4 className="collab-name">{t(`collaborators.${collab.id}.name`)}</h4>
                    <div className="collab-affiliation">
                      <Building2 size={15} />
                      <span>{t(`collaborators.${collab.id}.affiliation`)}</span>
                    </div>
                    <div className="collab-country">
                      <MapPin size={15} />
                      <span>{t(`collaborators.${collab.id}.country`)}</span>
                      <span className="country-flag" style={{ letterSpacing: '2px' }}>{collab.flag}</span>
                    </div>
                    {collab.orcid && (
                      <div className="collab-orcid" style={{ marginTop: '0.6rem' }}>
                        <a 
                          href={collab.orcid} 
                          target="_blank" 
                          rel="noopener noreferrer" 
                          style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', color: 'var(--color-primary)', fontSize: '0.85rem', fontWeight: '500', textDecoration: 'none', transition: 'opacity 0.2s' }}
                          onMouseOver={(e) => e.currentTarget.style.opacity = 0.8}
                          onMouseOut={(e) => e.currentTarget.style.opacity = 1}
                        >
                          <img src={orcidLogo} alt="ORCiD" width={15} height={15} /> ORCiD
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              ))}
              </div>
              <button className="carousel-btn right" onClick={() => scrollCarousel('right')} aria-label="Siguiente">
                <ChevronRight size={24} />
              </button>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .researcher-metrics-badges {
          display: flex;
          justify-content: center;
          gap: 0.8rem;
          margin-top: 1rem;
          margin-bottom: 1.5rem;
        }
        
        .metric-badge {
          display: flex;
          flex-direction: column;
          align-items: center;
          background: #f8fafc;
          padding: 0.5rem 0.6rem;
          border-radius: 8px;
          border: 1px solid #e2e8f0;
          min-width: 65px;
          transition: transform 0.2s, box-shadow 0.2s;
        }

        .metric-badge:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);
        }
        
        .metric-badge .badge-value {
          font-size: 1.15rem;
          font-weight: 700;
          color: var(--color-primary);
          line-height: 1;
          margin-bottom: 0.25rem;
        }
        
        .metric-badge .badge-label {
          font-size: 0.6rem;
          color: var(--color-text-light);
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .researchers {
          background-color: var(--color-white);
          padding: 2rem 0;
        }

        .researchers-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 2.5rem;
          margin-top: 3rem;
        }

        .researcher-card {
          background: white;
          border-radius: 1rem;
          overflow: hidden;
          box-shadow: var(--shadow);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
          border: 1px solid rgba(0,0,0,0.05);
          display: flex;
          flex-direction: column;
        }

        .researcher-card:hover {
          transform: translateY(-5px);
          box-shadow: var(--shadow-lg);
        }

        .image-wrapper {
          width: 100%;
          height: 300px;
          overflow: hidden;
          background-color: #f3f4f6;
        }

        .image-wrapper img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.3s ease;
        }

        .researcher-card:hover .image-wrapper img {
          transform: scale(1.05);
        }

        .researcher-info {
          padding: 1.5rem;
          text-align: center;
          flex-grow: 1;
          display: flex;
          flex-direction: column;
        }

        .researcher-info h3 {
          font-size: 1.25rem;
          color: var(--color-primary-dark);
          margin-bottom: 0.25rem;
        }

        .role {
          display: block;
          color: var(--color-primary);
          font-weight: 600;
          font-size: 0.9rem;
          margin-bottom: 0.25rem;
        }

        .researcher-email {
          display: block;
          font-size: 0.85rem;
          color: var(--color-text-light);
          margin-bottom: 1rem;
          text-decoration: underline;
          transition: color 0.2s;
        }

        .researcher-email:hover {
          color: var(--color-primary);
        }

        .researcher-info p {
          color: var(--color-text-light);
          margin-bottom: 1.5rem;
          font-size: 0.95rem;
          flex-grow: 1;
        }

        .view-more-link {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          color: var(--color-primary);
          font-weight: 600;
          font-size: 0.95rem;
          margin-bottom: 1.5rem;
          align-self: center;
          transition: gap 0.2s;
        }

        .view-more-link:hover {
          gap: 0.8rem;
          text-decoration: underline;
        }

        .social-links {
          display: flex;
          justify-content: center;
          gap: 1rem;
          margin-top: auto;
        }

        .social-links a {
          color: var(--color-text-light);
          transition: color 0.2s, transform 0.2s;
        }

        .social-links a:hover {
          color: var(--color-primary);
          transform: translateY(-2px);
        }

        /* Collaborators Toggle Button */
        .collaborators-cta {
          text-align: center;
          margin-top: 2.5rem;
        }

        .collaborators-toggle-btn {
          font-size: 0.95rem;
          padding: 0.75rem 2rem;
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .collaborators-toggle-btn.active {
          background-color: var(--color-primary);
          color: white;
          border-color: var(--color-primary);
        }

        .toggle-chevron {
          transition: transform 0.3s ease;
        }

        .toggle-chevron.rotated {
          transform: rotate(180deg);
        }

        /* Collapsible Panel */
        .collaborators-panel {
          max-height: 0;
          overflow: hidden;
          transition: max-height 0.5s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .collaborators-panel.expanded {
          /* max-height set via inline style */
        }

        .collaborators-panel-inner {
          padding-top: 2.5rem;
          text-align: center;
        }

        .collab-section-title {
          font-size: 1.5rem;
          color: var(--color-primary-dark);
          margin-bottom: 0.5rem;
          font-weight: 700;
        }

        .collab-section-subtitle {
          color: var(--color-text-light);
          font-size: 0.95rem;
          margin-bottom: 2rem;
        }

        /* Collaborators Carousel & Cards */
        .collaborators-carousel-container {
          display: flex;
          align-items: center;
          position: relative;
          max-width: 1100px;
          margin: 0 auto;
          gap: 1rem;
        }

        .carousel-btn {
          background-color: var(--color-white);
          border: 1px solid rgba(0,0,0,0.1);
          border-radius: 50%;
          width: 45px;
          height: 45px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          color: var(--color-primary);
          box-shadow: var(--shadow-sm);
          transition: all 0.2s ease;
          flex-shrink: 0;
          z-index: 2;
        }

        .carousel-btn:hover {
          background-color: var(--color-primary);
          color: white;
          transform: scale(1.05);
        }

        .collaborators-grid.carousel-view {
          display: flex;
          overflow-x: auto;
          scroll-behavior: smooth;
          scroll-snap-type: x mandatory;
          gap: 1.5rem;
          padding: 1rem 0.5rem;
          /* Hide scrollbar */
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        
        .collaborators-grid.carousel-view::-webkit-scrollbar {
          display: none;
        }

        .collaborator-card {
          flex: 0 0 calc(33.333% - 1rem);
          scroll-snap-align: start;
          background: var(--color-bg-alt);
          border-radius: 1rem;
          padding: 1.75rem;
          box-shadow: var(--shadow-sm);
          border: 1px solid rgba(0,0,0,0.05);
          display: flex;
          align-items: center;
          gap: 1.25rem;
          text-align: left;
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }

        .collaborator-card:hover {
          transform: translateY(-3px);
          box-shadow: var(--shadow);
        }

        .collab-avatar {
          width: 56px;
          height: 56px;
          border-radius: 50%;
          background: linear-gradient(135deg, rgba(27, 90, 171, 0.12) 0%, rgba(27, 90, 171, 0.06) 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          border: 2px solid rgba(27, 90, 171, 0.15);
        }

        .collab-initials {
          font-family: var(--font-heading);
          font-size: 1.1rem;
          font-weight: 700;
          color: var(--color-primary);
          letter-spacing: 0.5px;
        }

        .collab-info {
          display: flex;
          flex-direction: column;
          gap: 0.35rem;
          min-width: 0;
        }

        .collab-name {
          font-size: 1.05rem;
          font-weight: 700;
          color: var(--color-primary-dark);
          line-height: 1.3;
        }

        .collab-affiliation {
          display: flex;
          align-items: flex-start;
          gap: 0.4rem;
          color: var(--color-text-light);
          font-size: 0.88rem;
          line-height: 1.4;
        }

        .collab-affiliation svg {
          flex-shrink: 0;
          margin-top: 2px;
        }

        .collab-country {
          display: flex;
          align-items: center;
          gap: 0.4rem;
          color: var(--color-text-light);
          font-size: 0.85rem;
          font-weight: 500;
          line-height: 1.2;
        }

        .collab-country svg {
          flex-shrink: 0;
        }

        .country-flag {
          font-size: 0.95rem;
          margin-left: 0.1rem;
        }

        @media (max-width: 992px) {
          .collaborator-card {
            flex: 0 0 calc(50% - 0.75rem);
          }
        }

        @media (max-width: 768px) {
          .collaborators-carousel-container {
            gap: 0.5rem;
          }
          
          .carousel-btn {
            display: none; /* Hide buttons on mobile, rely on touch swipe */
          }
          
          .collaborator-card {
            flex: 0 0 calc(85%);
            padding: 1.5rem;
          }
        }
      `}</style>
    </section>
  );
};

export default Researchers;
