import React from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export const ContactSection: React.FC = () => {
  return (
    <section id="contact" className="contact-section">
      <div className="contact-container">
        <div className="contact-header">
          <h2>Get In Touch</h2>
          <p>We would love to hear from you. Visit us, give us a call, or send a message.</p>
        </div>

        <div className="contact-grid">
          <div className="contact-info-wrapper">
            <div className="contact-info-item">
              <div className="contact-icon">
                <MapPin size={24} color="var(--accent)" />
              </div>
              <div className="contact-text">
                <h3>Location</h3>
                <p>123 Italian Avenue<br />Rome, RM 00100<br />Italy</p>
              </div>
            </div>

            <div className="contact-info-item">
              <div className="contact-icon">
                <Phone size={24} color="var(--accent)" />
              </div>
              <div className="contact-text">
                <h3>Phone</h3>
                <p>+39 06 1234 5678</p>
                <p>+39 06 8765 4321</p>
              </div>
            </div>

            <div className="contact-info-item">
              <div className="contact-icon">
                <Mail size={24} color="var(--accent)" />
              </div>
              <div className="contact-text">
                <h3>Email</h3>
                <p>hello@cafeitalia.com</p>
                <p>reservations@cafeitalia.com</p>
              </div>
            </div>

            <div className="contact-info-item">
              <div className="contact-icon">
                <Clock size={24} color="var(--accent)" />
              </div>
              <div className="contact-text">
                <h3>Hours</h3>
                <p><strong>Tue - Sun:</strong> 17:00 - 23:00</p>
                <p><strong>Monday:</strong> Closed</p>
              </div>
            </div>
          </div>

          <div className="contact-map">
            <div className="map-placeholder">
              {/* Note: In a real app, integrate Google Maps or Mapbox here */}
              <div className="map-content">
                <MapPin size={48} color="var(--accent)" />
                <p>Interactive Map</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
