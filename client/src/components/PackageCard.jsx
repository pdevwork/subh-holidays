import { Link } from 'react-router-dom';
import { Clock, MapPin, Check } from 'lucide-react';

export default function PackageCard({ pkg }) {
  const discountPercent = pkg.discountPrice
    ? Math.round(((pkg.price - pkg.discountPrice) / pkg.price) * 100)
    : 0;

  const displayPrice = pkg.discountPrice || pkg.price;

  return (
    <div className="package-card" id={`package-${pkg._id || pkg.slug}`}>
      <Link to={`/packages/${pkg.slug || pkg._id}`}>
        <div className="package-card-image">
          <img
            src={pkg.images?.[0] || 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800'}
            alt={pkg.title}
            loading="lazy"
          />
          <div className="package-card-overlay" />

          <div className="package-card-badges">
            <span className={`badge ${pkg.category === 'international' ? 'badge-gold' : 'badge-accent'}`}>
              {pkg.category}
            </span>
            {pkg.featured && <span className="badge badge-warm">⭐ Featured</span>}
          </div>

          {discountPercent > 0 && (
            <div className="package-card-discount">{discountPercent}% OFF</div>
          )}

          <div className="package-card-duration">
            <Clock size={14} />
            {pkg.duration}
          </div>
        </div>
      </Link>

      <div className="package-card-body">
        <div className="package-card-destination">
          <MapPin size={12} style={{ display: 'inline', verticalAlign: 'middle', marginRight: '4px' }} />
          {pkg.destination}
        </div>

        <Link to={`/packages/${pkg.slug || pkg._id}`}>
          <h3 className="package-card-title">{pkg.title}</h3>
        </Link>

        <div className="package-card-highlights">
          {pkg.highlights?.slice(0, 3).map((h, i) => (
            <span key={i} className="package-card-highlight">
              <Check size={12} />
              {h}
            </span>
          ))}
        </div>

        <div className="package-card-footer">
          <div className="package-card-price">
            <span className="package-card-price-current">
              ₹{displayPrice.toLocaleString('en-IN')}
              <span className="package-card-price-per"> /person</span>
            </span>
            {pkg.discountPrice && (
              <span className="package-card-price-original">₹{pkg.price.toLocaleString('en-IN')}</span>
            )}
          </div>

          <Link to={`/packages/${pkg.slug || pkg._id}`} className="btn btn-primary btn-sm">
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
}
