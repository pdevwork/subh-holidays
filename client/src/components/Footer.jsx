import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="footer" id="site-footer">
      <div className="footer-grid">
        {/* Brand */}
        <div className="footer-brand">
          <div className="footer-logo">
            <img src="/logo-1.jpeg" alt="Shubh Holidays" />
            <span>Shubh Holidays</span>
          </div>
          <p>
            Let's let Music Fill The Air & Joy Fill Our Hearts. Your trusted travel partner
            for domestic and international holidays since years. We make your dream vacations
            a reality with the best prices and curated experiences.
          </p>
          <div className="footer-social">
            <a href="#" aria-label="Facebook">📘</a>
            <a href="#" aria-label="Instagram">📸</a>
            <a href="#" aria-label="Twitter">🐦</a>
            <a href="#" aria-label="Youtube">🎬</a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="footer-col">
          <h4>Quick Links</h4>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/packages">Packages</Link></li>
            <li><Link to="/services">Services</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        {/* Services */}
        <div className="footer-col">
          <h4>Our Services</h4>
          <ul>
            <li><Link to="/services">Holiday Packages</Link></li>
            <li><Link to="/services">Hotel Booking</Link></li>
            <li><Link to="/services">Air Ticket Booking</Link></li>
            <li><Link to="/services">Railway E-Ticket</Link></li>
            <li><Link to="/services">Car on Hire</Link></li>
            <li><Link to="/services">Passport & Visa</Link></li>
          </ul>
        </div>

        {/* Contact */}
        <div className="footer-col">
          <h4>Contact Us</h4>
          <ul>
            <li>
              <div className="footer-contact-item">
                <Phone size={16} />
                <div>
                  <a href="tel:9099802525">9099802525</a><br />
                  <a href="tel:9512702525">9512702525</a>
                </div>
              </div>
            </li>
            <li>
              <div className="footer-contact-item">
                <Mail size={16} />
                <a href="mailto:shubhholidaysbdq@gmail.com">shubhholidaysbdq@gmail.com</a>
              </div>
            </li>
            <li>
              <div className="footer-contact-item">
                <MapPin size={16} />
                <span>FF-127, Infinity Arcade, Pratap Nagar Bridge, ONGC Road, Vadodara</span>
              </div>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="footer-bottom-inner">
          <p>&copy; {new Date().getFullYear()} Shubh Holidays. All rights reserved.</p>
          <p>Owned by Shailesh Machhi & Manisha Machhi</p>
        </div>
      </div>
    </footer>
  );
}
