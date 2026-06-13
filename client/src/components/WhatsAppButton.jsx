import { MessageCircle } from 'lucide-react';

export default function WhatsAppButton() {
  const phoneNumber = '919099802525'; // India country code + number
  const message = encodeURIComponent('Hi! I\'m interested in booking a holiday package with Shubh Holidays. Can you help me?');
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-float"
      aria-label="Chat on WhatsApp"
      id="whatsapp-btn"
    >
      <MessageCircle size={28} />
    </a>
  );
}
