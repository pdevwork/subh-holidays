import { useState, useEffect } from 'react';
import { Trash2, Phone, Mail } from 'lucide-react';
import api from '../../utils/api';
import LoadingSpinner from '../../components/LoadingSpinner';

export default function Inquiries() {
  const [inquiries, setInquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  const fetchInquiries = async () => {
    try {
      let url = '/inquiries?limit=100';
      if (filter !== 'all') url += `&status=${filter}`;
      const data = await api.get(url);
      setInquiries(data.data);
    } catch (err) {
      console.error('Fetch inquiries error:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setLoading(true);
    fetchInquiries();
  }, [filter]);

  const handleStatusChange = async (id, status) => {
    try {
      await api.patch(`/inquiries/${id}/status`, { status });
      fetchInquiries();
    } catch (err) {
      alert('Failed to update status: ' + err.message);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this inquiry?')) return;
    try {
      await api.delete(`/inquiries/${id}`);
      fetchInquiries();
    } catch (err) {
      alert('Failed to delete: ' + err.message);
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div id="admin-inquiries">
      <div className="admin-header">
        <h1>Customer Inquiries</h1>
        <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
          {['all', 'new', 'contacted', 'closed'].map((s) => (
            <button
              key={s}
              className={`filter-btn ${filter === s ? 'active' : ''}`}
              onClick={() => setFilter(s)}
            >
              {s === 'all' ? 'All' : s.charAt(0).toUpperCase() + s.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div className="admin-table-wrapper">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Contact</th>
              <th>Package</th>
              <th>Travel Date</th>
              <th>Travelers</th>
              <th>Message</th>
              <th>Status</th>
              <th>Date</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {inquiries.length === 0 ? (
              <tr>
                <td colSpan="9" style={{ textAlign: 'center', padding: 'var(--space-8)' }}>
                  No inquiries found
                </td>
              </tr>
            ) : (
              inquiries.map((inq) => (
                <tr key={inq._id}>
                  <td style={{ fontWeight: 'var(--weight-medium)', color: 'var(--color-text-dark)' }}>
                    {inq.name}
                  </td>
                  <td>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '2px', fontSize: 'var(--text-xs)' }}>
                      <a href={`mailto:${inq.email}`} style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--color-accent)' }}>
                        <Mail size={10} /> {inq.email}
                      </a>
                      <a href={`tel:${inq.phone}`} style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--color-accent)' }}>
                        <Phone size={10} /> {inq.phone}
                      </a>
                    </div>
                  </td>
                  <td style={{ maxWidth: '150px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {inq.packageTitle || inq.packageId?.title || '—'}
                  </td>
                  <td>{inq.travelDate ? new Date(inq.travelDate).toLocaleDateString('en-IN') : '—'}</td>
                  <td>{inq.numberOfTravelers}</td>
                  <td style={{ maxWidth: '180px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {inq.message || '—'}
                  </td>
                  <td>
                    <select
                      value={inq.status}
                      onChange={(e) => handleStatusChange(inq._id, e.target.value)}
                      style={{
                        padding: '4px 8px',
                        borderRadius: 'var(--radius-md)',
                        border: '1px solid var(--color-border-dark)',
                        fontSize: 'var(--text-xs)',
                        fontWeight: 'var(--weight-semibold)',
                        background: inq.status === 'new' ? 'rgba(52, 152, 219, 0.1)' :
                          inq.status === 'contacted' ? 'rgba(255, 179, 71, 0.1)' : 'rgba(46, 204, 113, 0.1)',
                        cursor: 'pointer',
                      }}
                    >
                      <option value="new">New</option>
                      <option value="contacted">Contacted</option>
                      <option value="closed">Closed</option>
                    </select>
                  </td>
                  <td style={{ whiteSpace: 'nowrap' }}>
                    {new Date(inq.createdAt).toLocaleDateString('en-IN')}
                  </td>
                  <td>
                    <div className="actions">
                      <a
                        href={`https://wa.me/91${inq.phone.replace(/\D/g, '')}?text=${encodeURIComponent(`Hi ${inq.name}! Thank you for your inquiry about ${inq.packageTitle || 'our packages'} with Shubh Holidays. Let me share the details with you.`)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="action-btn"
                        title="WhatsApp"
                        style={{ color: '#25D366' }}
                      >
                        💬
                      </a>
                      <button
                        className="action-btn delete"
                        onClick={() => handleDelete(inq._id)}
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
