import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Plane, Hotel, Car, Train, Globe, FileText, Users,
  Shield, Clock, Award, Star, ArrowRight, Sparkles
} from 'lucide-react';
import HeroSection from '../components/HeroSection';
import PackageCard from '../components/PackageCard';
import ServiceCard from '../components/ServiceCard';
import TestimonialSlider from '../components/TestimonialSlider';
import LoadingSpinner from '../components/LoadingSpinner';
import api from '../utils/api';

const services = [
  { icon: Plane, title: 'Holiday Packages', description: 'Curated domestic & international tour packages at the best prices' },
  { icon: Hotel, title: 'Hotel Booking', description: 'Premium hotels and resorts at discounted rates worldwide' },
  { icon: Plane, title: 'Air Ticket Booking', description: 'Domestic and international flight bookings with best fares' },
  { icon: Train, title: 'Railway E-Ticket', description: 'Hassle-free train ticket booking and Tatkal services' },
  { icon: Car, title: 'Car on Hire', description: 'Comfortable and affordable car rental for local and outstation trips' },
  { icon: Users, title: 'Group Tours', description: 'Exciting group tour packages for families, friends, and corporates' },
  { icon: FileText, title: 'Passport & Visa', description: 'Complete assistance for passport applications and visa processing' },
];

const whyChooseUs = [
  { icon: Award, title: 'Best Prices', description: 'We guarantee the most competitive prices in the market' },
  { icon: Shield, title: 'Trusted Agency', description: 'Years of experience with thousands of happy travelers' },
  { icon: Clock, title: '24/7 Support', description: 'Round the clock customer support for your peace of mind' },
  { icon: Star, title: 'Curated Trips', description: 'Every itinerary is handcrafted for the best experience' },
];

export default function Home() {
  const [packages, setPackages] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const data = await api.get('/packages?featured=true&limit=6');
        setPackages(data.data);
      } catch (err) {
        console.error('Failed to fetch packages:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchFeatured();
  }, []);

  return (
    <div id="home-page">
      {/* Hero */}
      <HeroSection />

      {/* Featured Packages */}
      <section className="section" id="featured-packages">
        <div className="container">
          <div className="section-header">
            <h2>
              <Sparkles size={28} style={{ display: 'inline', verticalAlign: 'middle', marginRight: '8px', color: 'var(--color-gold)' }} />
              Featured Packages
            </h2>
            <p>Handpicked holiday deals with exclusive discounts just for you</p>
          </div>

          {loading ? (
            <LoadingSpinner />
          ) : packages.length > 0 ? (
            <div className="packages-grid">
              {packages.map((pkg, i) => (
                <div key={pkg._id} className="animate-fade-in-up" style={{ animationDelay: `${i * 100}ms` }}>
                  <PackageCard pkg={pkg} />
                </div>
              ))}
            </div>
          ) : (
            <p style={{ textAlign: 'center', color: 'var(--color-text-dark-muted)' }}>
              No packages available yet. Check back soon!
            </p>
          )}

          <div style={{ textAlign: 'center', marginTop: 'var(--space-8)' }}>
            <Link to="/packages" className="btn btn-outline btn-lg">
              View All Packages
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="section section-alt" id="services-preview">
        <div className="container">
          <div className="section-header">
            <h2>Our Services</h2>
            <p>Complete travel solutions for all your needs — domestic & international</p>
          </div>

          <div className="services-grid">
            {services.map((service, i) => (
              <div key={i} className="animate-fade-in-up" style={{ animationDelay: `${i * 80}ms` }}>
                <ServiceCard {...service} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section" id="why-choose-us">
        <div className="container">
          <div className="section-header">
            <h2>Why Choose Shubh Holidays?</h2>
            <p>We're not just a travel agency — we're your vacation partners</p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
            gap: 'var(--space-6)',
          }}>
            {whyChooseUs.map((item, i) => (
              <div key={i} className="card animate-fade-in-up" style={{
                padding: 'var(--space-8)',
                textAlign: 'center',
                animationDelay: `${i * 120}ms`,
              }}>
                <div style={{
                  width: '64px',
                  height: '64px',
                  margin: '0 auto var(--space-4)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: 'linear-gradient(135deg, rgba(32, 178, 170, 0.1), rgba(11, 79, 108, 0.1))',
                  borderRadius: 'var(--radius-xl)',
                  color: 'var(--color-accent)',
                }}>
                  <item.icon size={28} />
                </div>
                <h3 style={{ fontSize: 'var(--text-lg)', marginBottom: 'var(--space-2)' }}>{item.title}</h3>
                <p style={{ color: 'var(--color-text-dark-muted)', fontSize: 'var(--text-sm)' }}>{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section section-alt" id="testimonials-section">
        <div className="container">
          <div className="section-header">
            <h2>What Our Travelers Say</h2>
            <p>Real stories from real travelers who chose Shubh Holidays</p>
          </div>
          <TestimonialSlider />
        </div>
      </section>

      {/* CTA Banner */}
      <section className="cta-banner" id="cta-banner">
        <div className="container">
          <h2>Ready to Plan Your Dream Holiday?</h2>
          <p>Get in touch with us today for a free personalized quote</p>
          <div style={{ display: 'flex', gap: 'var(--space-4)', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/contact" className="btn btn-warm btn-lg">
              Get Free Quote
            </Link>
            <a href="tel:9099802525" className="btn btn-outline-white btn-lg">
              Call: 9099802525
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
