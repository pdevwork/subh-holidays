import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  Clock, MapPin, Check, X as XIcon, Star, ArrowLeft,
  Send, Phone, Calendar, Users, Sparkles
} from 'lucide-react';
import QuoteModal from '../components/QuoteModal';
import LoadingSpinner from '../components/LoadingSpinner';
import api from '../utils/api';

export default function PackageDetail() {
  const { identifier } = useParams();
  const [pkg, setPkg] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    const fetchPackage = async () => {
      setLoading(true);
      try {
        const data = await api.get(`/packages/${identifier}`);
        setPkg(data.data);
      } catch (err) {
        console.error('Failed to fetch package:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchPackage();
  }, [identifier]);

  if (loading) return <div style={{ paddingTop: '120px' }}><LoadingSpinner /></div>;

  if (!pkg) {
    return (
      <div className="package-detail" style={{ textAlign: 'center', padding: '200px 0' }}>
        <h2>Package not found</h2>
        <p style={{ color: 'var(--color-text-dark-muted)', margin: 'var(--space-4) 0' }}>
          This package may have been removed or doesn't exist.
        </p>
        <Link to="/packages" className="btn btn-primary">← Back to Packages</Link>
      </div>
    );
  }

  const discountPercent = pkg.discountPrice
    ? Math.round(((pkg.price - pkg.discountPrice) / pkg.price) * 100)
    : 0;
  const displayPrice = pkg.discountPrice || pkg.price;

  return (
    <div className="package-detail" id="package-detail-page">
      {/* Hero Image */}
      <div className="package-detail-hero">
        <img
          src={pkg.images?.[activeImage] || pkg.images?.[0] || 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1920'}
          alt={pkg.title}
        />
        <div className="package-detail-hero-overlay" />
        <div className="package-detail-hero-content container">
          <Link to="/packages" style={{ color: 'rgba(255,255,255,0.7)', display: 'inline-flex', alignItems: 'center', gap: '4px', marginBottom: 'var(--space-3)', fontSize: 'var(--text-sm)' }}>
            <ArrowLeft size={16} /> Back to Packages
          </Link>
          <div style={{ display: 'flex', gap: 'var(--space-3)', marginBottom: 'var(--space-3)' }}>
            <span className={`badge ${pkg.category === 'international' ? 'badge-gold' : 'badge-accent'}`}>
              {pkg.category}
            </span>
            {pkg.featured && <span className="badge badge-warm"><Star size={10} /> Featured</span>}
          </div>
          <h1 style={{ fontSize: 'var(--text-4xl)', fontWeight: 'var(--weight-extrabold)' }}>{pkg.title}</h1>
          <div style={{ display: 'flex', gap: 'var(--space-6)', marginTop: 'var(--space-3)', opacity: 0.9 }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><MapPin size={16} /> {pkg.destination}</span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Clock size={16} /> {pkg.duration}</span>
          </div>
        </div>
      </div>

      {/* Image thumbnails */}
      {pkg.images?.length > 1 && (
        <div className="container" style={{ display: 'flex', gap: 'var(--space-2)', marginTop: 'var(--space-4)', overflowX: 'auto', paddingBottom: 'var(--space-2)' }}>
          {pkg.images.map((img, i) => (
            <button
              key={i}
              onClick={() => setActiveImage(i)}
              style={{
                width: '80px',
                height: '60px',
                borderRadius: 'var(--radius-md)',
                overflow: 'hidden',
                border: i === activeImage ? '2px solid var(--color-accent)' : '2px solid transparent',
                cursor: 'pointer',
                flexShrink: 0,
                opacity: i === activeImage ? 1 : 0.6,
                transition: 'all var(--transition-fast)',
                background: 'none',
                padding: 0,
              }}
            >
              <img src={img} alt={`View ${i + 1}`} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </button>
          ))}
        </div>
      )}

      {/* Content */}
      <div className="container">
        <div className="package-detail-content">
          {/* Main Info */}
          <div>
            <div className="package-detail-section">
              <h2>About This Package</h2>
              <p style={{ color: 'var(--color-text-dark-secondary)', lineHeight: 'var(--leading-relaxed)' }}>
                {pkg.description}
              </p>
            </div>

            {/* Highlights */}
            {pkg.highlights?.length > 0 && (
              <div className="package-detail-section">
                <h2><Sparkles size={20} style={{ color: 'var(--color-gold)' }} /> Highlights</h2>
                <ul>
                  {pkg.highlights.map((h, i) => (
                    <li key={i} className="inclusion-item">
                      <Star size={18} style={{ color: 'var(--color-gold)' }} />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Inclusions */}
            {pkg.inclusions?.length > 0 && (
              <div className="package-detail-section">
                <h2><Check size={20} style={{ color: 'var(--color-success)' }} /> What's Included</h2>
                <ul>
                  {pkg.inclusions.map((item, i) => (
                    <li key={i} className="inclusion-item">
                      <Check size={18} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Exclusions */}
            {pkg.exclusions?.length > 0 && (
              <div className="package-detail-section">
                <h2><XIcon size={20} style={{ color: 'var(--color-error)' }} /> What's Not Included</h2>
                <ul>
                  {pkg.exclusions.map((item, i) => (
                    <li key={i} className="exclusion-item">
                      <XIcon size={18} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Sidebar — Price Card */}
          <div className="package-detail-sidebar">
            <div className="price-card">
              {discountPercent > 0 && (
                <div style={{ marginBottom: 'var(--space-4)' }}>
                  <span className="badge badge-warm" style={{ fontSize: 'var(--text-sm)', padding: '4px 12px' }}>
                    🔥 {discountPercent}% OFF — Limited Time!
                  </span>
                </div>
              )}

              <div style={{ marginBottom: 'var(--space-2)' }}>
                <span style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-dark-muted)' }}>Starting from</span>
              </div>

              <div className="price-display" style={{ marginBottom: 'var(--space-1)' }}>
                <span className="price-current" style={{ fontSize: 'var(--text-4xl)' }}>
                  ₹{displayPrice.toLocaleString('en-IN')}
                </span>
              </div>

              {pkg.discountPrice && (
                <div style={{ marginBottom: 'var(--space-4)' }}>
                  <span className="price-original" style={{ marginRight: 'var(--space-2)' }}>₹{pkg.price.toLocaleString('en-IN')}</span>
                  <span style={{ color: 'var(--color-success)', fontSize: 'var(--text-sm)', fontWeight: 'var(--weight-semibold)' }}>
                    You save ₹{(pkg.price - pkg.discountPrice).toLocaleString('en-IN')}!
                  </span>
                </div>
              )}

              <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-dark-muted)', marginBottom: 'var(--space-6)' }}>
                per person • {pkg.duration}
              </p>

              <button
                className="btn btn-warm btn-lg"
                style={{ width: '100%', marginBottom: 'var(--space-3)' }}
                onClick={() => setQuoteOpen(true)}
                id="get-quote-btn"
              >
                <Send size={18} />
                Get a Free Quote
              </button>

              <a
                href="tel:9099802525"
                className="btn btn-outline btn-lg"
                style={{ width: '100%', marginBottom: 'var(--space-3)' }}
              >
                <Phone size={18} />
                Call: 9099802525
              </a>

              <a
                href={`https://wa.me/919099802525?text=${encodeURIComponent(`Hi! I'm interested in the "${pkg.title}" package (₹${displayPrice.toLocaleString('en-IN')}/person). Please share more details.`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary btn-lg"
                style={{ width: '100%', background: '#25D366' }}
              >
                WhatsApp Us
              </a>

              <div style={{
                marginTop: 'var(--space-6)',
                padding: 'var(--space-4)',
                background: 'var(--color-bg-light-secondary)',
                borderRadius: 'var(--radius-lg)',
                fontSize: 'var(--text-sm)',
                color: 'var(--color-text-dark-muted)',
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', marginBottom: 'var(--space-2)' }}>
                  <Calendar size={14} />
                  <span>Flexible travel dates</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', marginBottom: 'var(--space-2)' }}>
                  <Users size={14} />
                  <span>Customizable for groups</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
                  <Check size={14} color="var(--color-success)" />
                  <span>Free cancellation policy</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quote Modal */}
      <QuoteModal
        isOpen={quoteOpen}
        onClose={() => setQuoteOpen(false)}
        packageData={pkg}
      />
    </div>
  );
}
