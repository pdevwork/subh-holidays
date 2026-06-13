import { useState } from 'react';
import { Phone, Mail, MapPin, Clock, Send } from 'lucide-react';
import api from '../utils/api';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await api.post('/inquiries', formData);
      setSuccess(true);
      setFormData({ name: '', email: '', phone: '', message: '' });
      setTimeout(() => setSuccess(false), 5000);
    } catch (err) {
      setError(err.message || 'Failed to send message');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="contact-page" id="contact-page">
      <div className="contact-hero">
        <div className="container">
          <h1>Contact Us</h1>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: 'var(--text-lg)' }}>
            Get in touch with us for any travel queries or booking requests
          </p>
        </div>
      </div>

      <div className="container">
        <div className="contact-grid">
          {/* Contact Info */}
          <div className="contact-info-cards">
            <div className="contact-info-card">
              <div className="contact-info-card-icon">
                <Phone size={22} />
              </div>
              <div>
                <h3>Call Us</h3>
                <p>
                  <a href="tel:9099802525">9099802525</a><br />
                  <a href="tel:9512702525">9512702525</a>
                </p>
              </div>
            </div>

            <div className="contact-info-card">
              <div className="contact-info-card-icon">
                <Mail size={22} />
              </div>
              <div>
                <h3>Email Us</h3>
                <p><a href="mailto:shubhholidaysbdq@gmail.com">shubhholidaysbdq@gmail.com</a></p>
              </div>
            </div>

            <div className="contact-info-card">
              <div className="contact-info-card-icon">
                <MapPin size={22} />
              </div>
              <div>
                <h3>Visit Us</h3>
                <p>FF-127, Infinity Arcade, Pratap Nagar Bridge, ONGC Road, Vadodara</p>
              </div>
            </div>

            <div className="contact-info-card">
              <div className="contact-info-card-icon">
                <Clock size={22} />
              </div>
              <div>
                <h3>Working Hours</h3>
                <p>Monday - Saturday: 10:00 AM - 8:00 PM<br />Sunday: By Appointment</p>
              </div>
            </div>

            {/* WhatsApp CTA */}
            <a
              href={`https://wa.me/919099802525?text=${encodeURIComponent('Hi! I want to inquire about holiday packages.')}`}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 'var(--space-3)',
                padding: 'var(--space-4)',
                background: '#25D366',
                color: 'white',
                borderRadius: 'var(--radius-xl)',
                fontWeight: 'var(--weight-semibold)',
                fontSize: 'var(--text-lg)',
                transition: 'all var(--transition-base)',
                boxShadow: '0 4px 15px rgba(37, 211, 102, 0.3)',
              }}
            >
              💬 Chat on WhatsApp
            </a>
          </div>

          {/* Contact Form */}
          <div className="contact-form-card">
            <h2>Send us a Message</h2>

            {success && (
              <div className="success-message">
                <span>✅</span>
                Message sent successfully! We'll get back to you soon.
              </div>
            )}

            {error && <div className="error-message">{error}</div>}

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label">Full Name *</label>
                <input
                  className="form-input"
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your full name"
                  required
                  id="contact-name"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Email *</label>
                <input
                  className="form-input"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="your@email.com"
                  required
                  id="contact-email"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Phone *</label>
                <input
                  className="form-input"
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Your phone number"
                  required
                  id="contact-phone"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Message</label>
                <textarea
                  className="form-textarea"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us about your travel plans..."
                  rows={5}
                  id="contact-message"
                />
              </div>

              <button
                type="submit"
                className="btn btn-primary btn-lg"
                style={{ width: '100%' }}
                disabled={loading}
                id="contact-submit"
              >
                {loading ? 'Sending...' : (
                  <>
                    <Send size={18} />
                    Send Message
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
