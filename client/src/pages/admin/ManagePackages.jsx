import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Edit, Trash2, Eye, EyeOff, Plus } from 'lucide-react';
import api from '../../utils/api';
import LoadingSpinner from '../../components/LoadingSpinner';

export default function ManagePackages() {
  const [packages, setPackages] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchPackages = async () => {
    try {
      const data = await api.get('/packages/admin/all');
      setPackages(data.data);
    } catch (err) {
      console.error('Fetch packages error:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchPackages(); }, []);

  const handleToggle = async (id) => {
    try {
      await api.patch(`/packages/${id}/toggle`);
      fetchPackages();
    } catch (err) {
      alert('Failed to toggle package: ' + err.message);
    }
  };

  const handleDelete = async (id, title) => {
    if (!window.confirm(`Are you sure you want to delete "${title}"?`)) return;
    try {
      await api.delete(`/packages/${id}`);
      fetchPackages();
    } catch (err) {
      alert('Failed to delete package: ' + err.message);
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div id="manage-packages">
      <div className="admin-header">
        <h1>Manage Packages</h1>
        <Link to="/admin/packages/new" className="btn btn-primary">
          <Plus size={18} /> Add Package
        </Link>
      </div>

      <div className="admin-table-wrapper">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Package</th>
              <th>Destination</th>
              <th>Category</th>
              <th>Price</th>
              <th>Status</th>
              <th>Featured</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {packages.length === 0 ? (
              <tr>
                <td colSpan="7" style={{ textAlign: 'center', padding: 'var(--space-8)' }}>
                  No packages yet. Click "Add Package" to create one.
                </td>
              </tr>
            ) : (
              packages.map((pkg) => (
                <tr key={pkg._id}>
                  <td style={{ fontWeight: 'var(--weight-medium)', color: 'var(--color-text-dark)', maxWidth: '200px' }}>
                    {pkg.title}
                  </td>
                  <td>{pkg.destination}</td>
                  <td>
                    <span className={`badge ${pkg.category === 'international' ? 'badge-gold' : 'badge-accent'}`}>
                      {pkg.category}
                    </span>
                  </td>
                  <td>
                    <strong>₹{(pkg.discountPrice || pkg.price).toLocaleString('en-IN')}</strong>
                    {pkg.discountPrice && (
                      <span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-dark-muted)', marginLeft: '4px', textDecoration: 'line-through' }}>
                        ₹{pkg.price.toLocaleString('en-IN')}
                      </span>
                    )}
                  </td>
                  <td>
                    <span className={`badge ${pkg.isActive ? 'badge-success' : 'badge-warm'}`}>
                      {pkg.isActive ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                  <td>{pkg.featured ? '⭐' : '—'}</td>
                  <td>
                    <div className="actions">
                      <Link to={`/admin/packages/edit/${pkg._id}`} className="action-btn" title="Edit">
                        <Edit size={14} />
                      </Link>
                      <button
                        className="action-btn"
                        onClick={() => handleToggle(pkg._id)}
                        title={pkg.isActive ? 'Deactivate' : 'Activate'}
                      >
                        {pkg.isActive ? <EyeOff size={14} /> : <Eye size={14} />}
                      </button>
                      <button
                        className="action-btn delete"
                        onClick={() => handleDelete(pkg._id, pkg.title)}
                        title="Delete"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
