import { useState, useEffect, useCallback } from 'react';

const testimonials = [
  {
    text: "Our family trip to Goa was absolutely magical! Shubh Holidays planned everything perfectly — from hotels to sightseeing. The best part was the price, which was unmatched. Highly recommended!",
    name: "Rajesh Patel",
    location: "Vadodara",
  },
  {
    text: "I booked the Kashmir tour through Shubh Holidays and it was the best decision ever. The houseboat experience on Dal Lake was unforgettable. Shailesh bhai took care of everything!",
    name: "Priya Sharma",
    location: "Ahmedabad",
  },
  {
    text: "We went on the Thailand package and had an amazing time. Everything was well-organized, the hotels were great, and the guided tours were very informative. Thank you Shubh Holidays!",
    name: "Amit Desai",
    location: "Vadodara",
  },
  {
    text: "Best travel agency in Vadodara! I've booked train tickets and holiday packages multiple times. Their service is prompt and prices are always the best. Very trustworthy!",
    name: "Meena Shah",
    location: "Baroda",
  },
];

export default function TestimonialSlider() {
  const [current, setCurrent] = useState(0);

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % testimonials.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [next]);

  const t = testimonials[current];

  return (
    <div className="testimonial-slider" id="testimonials">
      <div className="testimonial-slide" key={current}>
        <p className="testimonial-text">{t.text}</p>
        <div className="testimonial-author">
          <div className="testimonial-avatar">
            {t.name.charAt(0)}
          </div>
          <div className="testimonial-author-info">
            <h4>{t.name}</h4>
            <p>{t.location}</p>
          </div>
        </div>
      </div>

      <div className="testimonial-dots">
        {testimonials.map((_, i) => (
          <button
            key={i}
            className={`testimonial-dot ${i === current ? 'active' : ''}`}
            onClick={() => setCurrent(i)}
            aria-label={`Go to testimonial ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
