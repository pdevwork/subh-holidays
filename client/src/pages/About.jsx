import { Globe, Heart, Users, Shield, Award, MapPin } from 'lucide-react';

export default function About() {
  return (
    <div className="about-page" id="about-page">
      <div className="about-hero">
        <div className="container">
          <h1>About Shubh Holidays</h1>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: 'var(--text-lg)' }}>
            Your trusted travel partner for unforgettable journeys
          </p>
        </div>
      </div>

      <div className="container">
        {/* Story Section */}
        <div className="about-content">
          <div className="about-text animate-fade-in-left">
            <h2>Our Story</h2>
            <p>
              <strong>Shubh Holidays</strong> is an independent travel agency based in Vadodara, Gujarat,
              founded by <strong>Shailesh Machhi</strong> and <strong>Manisha Machhi</strong>. Our mission is simple:
              to make dream vacations accessible and affordable for everyone.
            </p>
            <p>
              We believe that travel is not just about visiting places — it's about creating memories,
              experiencing new cultures, and finding joy in exploration. That's why our tagline says,
              <em> "Let's let Music Fill The Air & Joy Fill Our Hearts."</em>
            </p>
            <p>
              From domestic getaways to international adventures, we handle everything — holiday packages,
              hotel bookings, air tickets, railway tickets, car rentals, and even passport & visa services.
              Our goal is to be your one-stop travel solution.
            </p>
          </div>

          <div className="about-image animate-fade-in-right">
            <img
              src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=600&h=500&fit=crop"
              alt="Travel adventure"
              style={{ width: '100%', height: '400px', objectFit: 'cover', borderRadius: 'var(--radius-2xl)' }}
            />
          </div>
        </div>

        {/* Values */}
        <div style={{ padding: 'var(--space-12) 0' }}>
          <div className="section-header">
            <h2>Our Values</h2>
          </div>

          <div className="about-values">
            {[
              { icon: Heart, title: 'Passion for Travel', description: 'We are passionate travelers ourselves. Every itinerary we create is infused with personal experience and local knowledge.' },
              { icon: Shield, title: 'Trust & Transparency', description: 'No hidden charges, no surprises. We believe in transparent pricing and honest communication with every customer.' },
              { icon: Award, title: 'Quality Service', description: 'From booking to return, we ensure premium quality at every step. Your comfort and satisfaction is our top priority.' },
              { icon: Users, title: 'Personal Touch', description: 'We are not a faceless corporation. We personally attend to every booking and customize trips to your preferences.' },
              { icon: Globe, title: 'Global Reach', description: 'With partnerships worldwide, we can take you anywhere — from the beaches of Goa to the streets of Paris.' },
              { icon: MapPin, title: 'Local Expertise', description: 'Based in Vadodara, we understand the needs of Indian travelers and design trips that resonate with our culture.' },
            ].map((v, i) => (
              <div key={i} className="about-value-card animate-fade-in-up" style={{ animationDelay: `${i * 100}ms` }}>
                <v.icon size={40} />
                <h3>{v.title}</h3>
                <p>{v.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Contact Info */}
        <div style={{
          background: 'var(--color-bg-primary)',
          borderRadius: 'var(--radius-2xl)',
          padding: 'var(--space-10)',
          color: 'white',
          textAlign: 'center',
          marginBottom: 'var(--space-12)',
        }}>
          <h2 style={{ fontSize: 'var(--text-3xl)', marginBottom: 'var(--space-3)' }}>Visit Our Office</h2>
          <p style={{ color: 'var(--color-text-secondary)', marginBottom: 'var(--space-6)', fontSize: 'var(--text-lg)' }}>
            We'd love to meet you in person and plan your next adventure!
          </p>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: 'var(--space-6)',
            maxWidth: '800px',
            margin: '0 auto',
          }}>
            <div>
              <div style={{ color: 'var(--color-accent)', fontWeight: 'var(--weight-semibold)', marginBottom: 'var(--space-2)' }}>📍 Address</div>
              <p style={{ color: 'var(--color-text-secondary)', fontSize: 'var(--text-sm)' }}>
                FF-127, Infinity Arcade,<br />
                Pratap Nagar Bridge, ONGC Road,<br />
                Vadodara, Gujarat
              </p>
            </div>
            <div>
              <div style={{ color: 'var(--color-accent)', fontWeight: 'var(--weight-semibold)', marginBottom: 'var(--space-2)' }}>📞 Phone</div>
              <p style={{ color: 'var(--color-text-secondary)', fontSize: 'var(--text-sm)' }}>
                <a href="tel:9099802525" style={{ color: 'white' }}>9099802525</a><br />
                <a href="tel:9512702525" style={{ color: 'white' }}>9512702525</a>
              </p>
            </div>
            <div>
              <div style={{ color: 'var(--color-accent)', fontWeight: 'var(--weight-semibold)', marginBottom: 'var(--space-2)' }}>📧 Email</div>
              <p style={{ color: 'var(--color-text-secondary)', fontSize: 'var(--text-sm)' }}>
                <a href="mailto:shubhholidaysbdq@gmail.com" style={{ color: 'white' }}>shubhholidaysbdq@gmail.com</a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
