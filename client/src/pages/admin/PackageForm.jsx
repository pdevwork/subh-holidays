import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Save, ArrowLeft, Plus, X } from 'lucide-react';
import api from '../../utils/api';
import LoadingSpinner from '../../components/LoadingSpinner';

const emptyForm = {
  title: '',
  destination: '',
  description: '',
  duration: '',
  price: '',
  discountPrice: '',
  category: 'domestic',
  highlights: [''],
  inclusions: [''],
  exclusions: [''],
  images: [''],
  featured: false,
  isActive: true,
};

export default function PackageForm() {
  const { id } = useParams();
  const isEditing = !!id;
  const navigate = useNavigate();

  const [formData, setFormData] = useState(emptyForm);
  const [loading, setLoading] = useState(isEditing);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (isEditing) {
      const fetchPackage = async () => {
        try {
          // Fetch directly by ID from admin endpoint
          const data = await api.get('/packages/admin/all');
          const pkg = data.data.find(p => p._id === id);
          if (pkg) {
            setFormData({
              ...pkg,
              price: pkg.price.toString(),
              discountPrice: pkg.discountPrice ? pkg.discountPrice.toString() : '',
              highlights: pkg.highlights?.length ? pkg.highlights : [''],
              inclusions: pkg.inclusions?.length ? pkg.inclusions : [''],
              exclusions: pkg.exclusions?.length ? pkg.exclusions : [''],
              images: pkg.images?.length ? pkg.images : [''],
            });
          }
        } catch (err) {
          setError('Failed to load package');
        } finally {
          setLoading(false);
        }
      };
      fetchPackage();
    }
  }, [id, isEditing]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleListChange = (field, index, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: prev[field].map((item, i) => i === index ? value : item),
    }));
  };

  const addListItem = (field) => {
    setFormData(prev => ({
      ...prev,
      [field]: [...prev[field], ''],
    }));
  };

  const removeListItem = (field, index) => {
    setFormData(prev => ({
      ...prev,
      [field]: prev[field].filter((_, i) => i !== index),
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');

    try {
      const payload = {
        ...formData,
        price: parseFloat(formData.price),
        discountPrice: formData.discountPrice ? parseFloat(formData.discountPrice) : null,
        highlights: formData.highlights.filter(h => h.trim()),
        inclusions: formData.inclusions.filter(h => h.trim()),
        exclusions: formData.exclusions.filter(h => h.trim()),
        images: formData.images.filter(h => h.trim()),
      };

      if (isEditing) {
        await api.put(`/packages/${id}`, payload);
      } else {
        await api.post('/packages', payload);
      }

      navigate('/admin/packages');
    } catch (err) {
      setError(err.message || 'Failed to save package');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <LoadingSpinner />;

  const renderDynamicList = (field, label) => (
    <div className="form-group package-form-full">
      <label className="form-label">{label}</label>
      <div className="dynamic-list">
        {formData[field].map((item, i) => (
          <div key={i} className="dynamic-list-item">
            <input
              className="form-input"
              value={item}
              onChange={(e) => handleListChange(field, i, e.target.value)}
              placeholder={`${label} item ${i + 1}`}
            />
            {formData[field].length > 1 && (
              <button
                type="button"
                className="remove-btn"
                onClick={() => removeListItem(field, i)}
              >
                <X size={14} />
              </button>
            )}
          </div>
        ))}
        <button type="button" className="add-item-btn" onClick={() => addListItem(field)}>
          <Plus size={14} /> Add {label}
        </button>
      </div>
    </div>
  );

  return (
    <div className="package-form-page" id="package-form">
      <div className="admin-header">
        <h1>{isEditing ? 'Edit Package' : 'Add New Package'}</h1>
        <button className="btn btn-outline btn-sm" onClick={() => navigate('/admin/packages')}>
          <ArrowLeft size={16} /> Back
        </button>
      </div>

      {error && <div className="error-message">{error}</div>}

      <div className="admin-table-wrapper" style={{ padding: 'var(--space-6)' }}>
        <form onSubmit={handleSubmit}>
          <div className="package-form-grid">
            <div className="form-group package-form-full">
              <label className="form-label">Package Title *</label>
              <input className="form-input" name="title" value={formData.title} onChange={handleChange} placeholder="e.g., Magical Goa Beach Getaway" required />
            </div>

            <div className="form-group">
              <label className="form-label">Destination *</label>
              <input className="form-input" name="destination" value={formData.destination} onChange={handleChange} placeholder="e.g., Goa, India" required />
            </div>

            <div className="form-group">
              <label className="form-label">Duration *</label>
              <input className="form-input" name="duration" value={formData.duration} onChange={handleChange} placeholder="e.g., 5 Days / 4 Nights" required />
            </div>

            <div className="form-group">
              <label className="form-label">Price (₹) *</label>
              <input className="form-input" type="number" name="price" value={formData.price} onChange={handleChange} placeholder="e.g., 15000" required min="0" />
            </div>

            <div className="form-group">
              <label className="form-label">Discount Price (₹)</label>
              <input className="form-input" type="number" name="discountPrice" value={formData.discountPrice} onChange={handleChange} placeholder="Leave empty if no discount" min="0" />
            </div>

            <div className="form-group">
              <label className="form-label">Category *</label>
              <select className="form-select" name="category" value={formData.category} onChange={handleChange}>
                <option value="domestic">Domestic</option>
                <option value="international">International</option>
              </select>
            </div>

            <div className="form-group" style={{ display: 'flex', gap: 'var(--space-6)', alignItems: 'center', paddingTop: 'var(--space-6)' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', cursor: 'pointer' }}>
                <input type="checkbox" name="featured" checked={formData.featured} onChange={handleChange} />
                Featured
              </label>
              <label style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', cursor: 'pointer' }}>
                <input type="checkbox" name="isActive" checked={formData.isActive} onChange={handleChange} />
                Active
              </label>
            </div>

            <div className="form-group package-form-full">
              <label className="form-label">Description *</label>
              <textarea className="form-textarea" name="description" value={formData.description} onChange={handleChange} placeholder="Describe the holiday package..." required rows={4} />
            </div>

            {renderDynamicList('highlights', 'Highlights')}
            {renderDynamicList('inclusions', 'Inclusions')}
            {renderDynamicList('exclusions', 'Exclusions')}
            {renderDynamicList('images', 'Image URLs')}
          </div>

          <div style={{ marginTop: 'var(--space-6)', display: 'flex', gap: 'var(--space-3)' }}>
            <button type="submit" className="btn btn-primary btn-lg" disabled={saving}>
              {saving ? 'Saving...' : (
                <>
                  <Save size={18} />
                  {isEditing ? 'Update Package' : 'Create Package'}
                </>
              )}
            </button>
            <button type="button" className="btn btn-outline btn-lg" onClick={() => navigate('/admin/packages')}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
