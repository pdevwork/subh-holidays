import { Link } from 'react-router-dom';
import {
  Plane, Hotel, Car, Train, Globe, FileText, Users, ArrowRight
} from 'lucide-react';
import ServiceCard from '../components/ServiceCard';

const services = [
  {
    icon: Plane,
    title: 'Holiday Packages',
    description: 'Explore our wide range of handcrafted domestic and international holiday packages. From beach getaways to mountain retreats, we have the perfect vacation planned for you at the most affordable prices.',
  },
  {
    icon: Hotel,
    title: 'Hotel Booking',
    description: 'Get the best rates on hotels and resorts across India and worldwide. Whether you need a budget-friendly stay or a luxury resort, we find the perfect accommodation for your needs.',
  },
  {
    icon: Plane,
    title: 'Air Ticket Booking',
    description: 'Book domestic and international flights at competitive prices. We compare fares across all major airlines to get you the best deal. Group booking discounts available.',
  },
  {
    icon: Train,
    title: 'Railway E-Ticket Booking',
    description: 'Hassle-free train ticket booking including Tatkal and premium Tatkal. We handle all the booking process so you can focus on enjoying your journey.',
  },
  {
    icon: Car,
    title: 'Car on Hire',
    description: 'Comfortable and well-maintained cars available for local sightseeing, airport transfers, and outstation trips. AC and non-AC options with experienced drivers.',
  },
  {
    icon: Users,
    title: 'Group Tours',
    description: 'Special group tour packages for families, friends, corporate teams, and educational institutions. Enjoy exclusive group discounts and customized itineraries.',
  },
  {
    icon: FileText,
    title: 'Passport & Visa Services',
    description: 'Complete end-to-end assistance for passport applications (fresh & renewal) and visa processing for all countries. Documentation support included.',
  },
];

export default function Services() {
  return (
    <div className="services-page" id="services-page">
      <div className="services-hero">
        <div className="container">
          <h1>Our Services</h1>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: 'var(--text-lg)' }}>
            Complete travel solutions for all your domestic & international needs
          </p>
        </div>
      </div>

      <div className="container">
        <div className="services-grid">
          {services.map((service, i) => (
            <div key={i} className="animate-fade-in-up" style={{ animationDelay: `${i * 80}ms` }}>
              <ServiceCard {...service} />
            </div>
          ))}
        </div>

        {/* CTA */}
        <div style={{
          textAlign: 'center',
          padding: 'var(--space-12) 0',
          borderTop: '1px solid var(--color-border-dark)',
          marginTop: 'var(--space-4)',
        }}>
          <h2 style={{ fontSize: 'var(--text-3xl)', marginBottom: 'var(--space-4)' }}>
            Need a Custom Service?
          </h2>
          <p style={{ color: 'var(--color-text-dark-muted)', marginBottom: 'var(--space-6)', maxWidth: '500px', margin: '0 auto var(--space-6)' }}>
            Can't find what you're looking for? Contact us and we'll create a custom solution for you.
          </p>
          <div style={{ display: 'flex', gap: 'var(--space-4)', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/contact" className="btn btn-primary btn-lg">
              Contact Us <ArrowRight size={18} />
            </Link>
            <a href="tel:9099802525" className="btn btn-outline btn-lg">
              Call: 9099802525
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
