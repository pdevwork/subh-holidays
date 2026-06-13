import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Package, MessageSquare, Eye, TrendingUp } from 'lucide-react';
import api from '../../utils/api';
import LoadingSpinner from '../../components/LoadingSpinner';

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [packageCount, setPackageCount] = useState(0);
  const [recentInquiries, setRecentInquiries] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [inquiryStats, packagesData, inquiriesData] = await Promise.all([
          api.get('/inquiries/stats'),
          api.get('/packages/admin/all'),
          api.get('/inquiries?limit=5'),
        ]);
        setStats(inquiryStats.data);
        setPackageCount(packagesData.data.length);
        setRecentInquiries(inquiriesData.data);
      } catch (err) {
        console.error('Dashboard fetch error:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <LoadingSpinner />;

  return (
    <div id="admin-dashboard">
      <div className="admin-header">
        <h1>Dashboard</h1>
        <Link to="/admin/packages/new" className="btn btn-primary">
          + Add Package
        </Link>
      </div>

      {/* Stats */}
      <div className="dashboard-stats">
        <div className="dashboard-stat-card">
          <div className="dashboard-stat-icon blue"><Package size={24} /></div>
          <div>
            <div className="dashboard-stat-value">{packageCount}</div>
            <div className="dashboard-stat-label">Total Packages</div>
          </div>
        </div>

        <div className="dashboard-stat-card">
          <div className="dashboard-stat-icon green"><MessageSquare size={24} /></div>
          <div>
            <div className="dashboard-stat-value">{stats?.total || 0}</div>
            <div className="dashboard-stat-label">Total Inquiries</div>
          </div>
        </div>

        <div className="dashboard-stat-card">
          <div className="dashboard-stat-icon orange"><Eye size={24} /></div>
          <div>
            <div className="dashboard-stat-value">{stats?.new || 0}</div>
            <div className="dashboard-stat-label">New Inquiries</div>
          </div>
        </div>

        <div className="dashboard-stat-card">
          <div className="dashboard-stat-icon red"><TrendingUp size={24} /></div>
          <div>
            <div className="dashboard-stat-value">{stats?.contacted || 0}</div>
            <div className="dashboard-stat-label">In Progress</div>
          </div>
        </div>
      </div>

      {/* Recent Inquiries */}
      <div className="admin-table-wrapper">
        <div className="admin-table-header">
          <h2>Recent Inquiries</h2>
          <Link to="/admin/inquiries" className="btn btn-outline btn-sm">View All</Link>
        </div>
        <table className="admin-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Package</th>
              <th>Status</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {recentInquiries.length === 0 ? (
              <tr>
                <td colSpan="6" style={{ textAlign: 'center', padding: 'var(--space-8)' }}>
                  No inquiries yet
                </td>
              </tr>
            ) : (
              recentInquiries.map((inq) => (
                <tr key={inq._id}>
                  <td style={{ fontWeight: 'var(--weight-medium)', color: 'var(--color-text-dark)' }}>{inq.name}</td>
                  <td>{inq.email}</td>
                  <td>{inq.phone}</td>
                  <td>{inq.packageTitle || inq.packageId?.title || '—'}</td>
                  <td>
                    <span className={`badge badge-${inq.status === 'new' ? 'new' : inq.status === 'contacted' ? 'gold' : 'success'}`}>
                      {inq.status}
                    </span>
                  </td>
                  <td>{new Date(inq.createdAt).toLocaleDateString('en-IN')}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
