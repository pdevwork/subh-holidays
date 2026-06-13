import { useState, useEffect } from 'react';
import { Search, PackageOpen } from 'lucide-react';
import PackageCard from '../components/PackageCard';
import LoadingSpinner from '../components/LoadingSpinner';
import api from '../utils/api';

export default function Packages() {
  const [packages, setPackages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState('all');
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('newest');

  useEffect(() => {
    const fetchPackages = async () => {
      setLoading(true);
      try {
        let url = '/packages?limit=50';
        if (category !== 'all') url += `&category=${category}`;
        if (search) url += `&search=${encodeURIComponent(search)}`;
        url += `&sort=${sort}`;
        const data = await api.get(url);
        setPackages(data.data);
      } catch (err) {
        console.error('Failed to fetch packages:', err);
      } finally {
        setLoading(false);
      }
    };

    const debounce = setTimeout(fetchPackages, search ? 400 : 0);
    return () => clearTimeout(debounce);
  }, [category, search, sort]);

  return (
    <div className="packages-page" id="packages-page">
      {/* Hero */}
      <div className="packages-hero">
        <div className="container">
          <h1>Holiday Packages</h1>
          <p>Explore our curated collection of domestic and international tour packages</p>
        </div>
      </div>

      <div className="container">
        {/* Search */}
        <div className="packages-search" style={{ marginTop: 'var(--space-8)' }}>
          <Search />
          <input
            type="text"
            placeholder="Search by destination or package name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            id="package-search"
          />
        </div>

        {/* Filters */}
        <div className="packages-filters">
          {['all', 'domestic', 'international'].map((cat) => (
            <button
              key={cat}
              className={`filter-btn ${category === cat ? 'active' : ''}`}
              onClick={() => setCategory(cat)}
            >
              {cat === 'all' ? '🌍 All' : cat === 'domestic' ? '🇮🇳 Domestic' : '✈️ International'}
            </button>
          ))}

          <select
            className="filter-btn"
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            style={{ cursor: 'pointer' }}
          >
            <option value="newest">Newest First</option>
            <option value="price_asc">Price: Low to High</option>
            <option value="price_desc">Price: High to Low</option>
          </select>
        </div>

        {/* Grid */}
        {loading ? (
          <LoadingSpinner />
        ) : packages.length > 0 ? (
          <div className="packages-grid">
            {packages.map((pkg, i) => (
              <div key={pkg._id} className="animate-fade-in-up" style={{ animationDelay: `${i * 60}ms` }}>
                <PackageCard pkg={pkg} />
              </div>
            ))}
          </div>
        ) : (
          <div className="packages-empty">
            <PackageOpen size={64} />
            <h3>No packages found</h3>
            <p>Try adjusting your search or filters</p>
          </div>
        )}
      </div>
    </div>
  );
}
