import { useState } from 'react';
import { X, Send, Calendar, Users } from 'lucide-react';
import api from '../utils/api';

export default function QuoteModal({ isOpen, onClose, packageData }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    travelDate: '',
    numberOfTravelers: 1,
    message: '',
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await api.post('/inquiries', {
        ...formData,
        packageId: packageData?._id || null,
        packageTitle: packageData?.title || null,
      });
      setSuccess(true);
      setTimeout(() => {
        onClose();
        setSuccess(false);
        setFormData({ name: '', email: '', phone: '', travelDate: '', numberOfTravelers: 1, message: '' });
      }, 2500);
    } catch (err) {
      setError(err.message || 'Failed to submit inquiry');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Get a Quote {packageData && `— ${packageData.title}`}</h2>
          <button className="modal-close" onClick={onClose} aria-label="Close">
            <X size={20} />
          </button>
        </div>

        <div className="modal-body">
          {success ? (
            <div className="success-message">
              <span>🎉</span>
              <div>
                <strong>Quote Request Sent!</strong>
                <p>We'll contact you within 24 hours with the best deal.</p>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              {error && <div className="error-message">{error}</div>}

              <div className="form-group">
                <label className="form-label">Full Name *</label>
                <input
                  className="form-input"
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Email Address *</label>
                <input
                  className="form-input"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="your@email.com"
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Phone Number *</label>
                <input
                  className="form-input"
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Your phone number"
                  required
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="form-group">
                  <label className="form-label">
                    <Calendar size={14} style={{ display: 'inline', verticalAlign: 'middle', marginRight: '4px' }} />
                    Travel Date
                  </label>
                  <input
                    className="form-input"
                    type="date"
                    name="travelDate"
                    value={formData.travelDate}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">
                    <Users size={14} style={{ display: 'inline', verticalAlign: 'middle', marginRight: '4px' }} />
                    Travelers
                  </label>
                  <input
                    className="form-input"
                    type="number"
                    name="numberOfTravelers"
                    min="1"
                    max="50"
                    value={formData.numberOfTravelers}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Message</label>
                <textarea
                  className="form-textarea"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Any special requirements or questions..."
                  rows={3}
                />
              </div>

              <button
                type="submit"
                className="btn btn-warm btn-lg"
                style={{ width: '100%' }}
                disabled={loading}
              >
                {loading ? 'Sending...' : (
                  <>
                    <Send size={18} />
                    Send Quote Request
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
