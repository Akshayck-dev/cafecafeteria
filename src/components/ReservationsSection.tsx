import React, { useState } from 'react';

export const ReservationsSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    date: '',
    time: '',
    guests: '2',
    specialRequests: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API call
    setTimeout(() => setIsSubmitted(true), 500);
  };

  return (
    <section id="reservations" className="reservations-section">
      <div className="reservations-container">
        <div className="reservations-image">
          <img src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" alt="Restaurant Interior" loading="lazy" />
        </div>
        
        <div className="reservations-content">
          <div className="reservations-header">
            <h2>Reserve a Table</h2>
            <p>Join us for an unforgettable dining experience. Book your table ahead of time to secure your spot.</p>
          </div>

          {isSubmitted ? (
            <div className="success-message">
              <h3>Reservation Confirmed!</h3>
              <p>Thank you, {formData.name}. We look forward to hosting you on {formData.date} at {formData.time}.</p>
              <button className="btn btn-primary" onClick={() => setIsSubmitted(false)} style={{ marginTop: '2rem' }}>
                Make Another Booking
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="reservations-form">
              <div className="form-group">
                <label htmlFor="name">Full Name</label>
                <input type="text" id="name" name="name" required value={formData.name} onChange={handleChange} placeholder="John Doe" />
              </div>
              
              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input type="email" id="email" name="email" required value={formData.email} onChange={handleChange} placeholder="john@example.com" />
              </div>
              
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="date">Date</label>
                  <input type="date" id="date" name="date" required value={formData.date} onChange={handleChange} />
                </div>
                
                <div className="form-group">
                  <label htmlFor="time">Time</label>
                  <select id="time" name="time" required value={formData.time} onChange={handleChange}>
                    <option value="" disabled>Select time</option>
                    <option value="17:00">17:00</option>
                    <option value="17:30">17:30</option>
                    <option value="18:00">18:00</option>
                    <option value="18:30">18:30</option>
                    <option value="19:00">19:00</option>
                    <option value="19:30">19:30</option>
                    <option value="20:00">20:00</option>
                    <option value="20:30">20:30</option>
                    <option value="21:00">21:00</option>
                  </select>
                </div>
                
                <div className="form-group">
                  <label htmlFor="guests">Guests</label>
                  <select id="guests" name="guests" required value={formData.guests} onChange={handleChange}>
                    {[1, 2, 3, 4, 5, 6, 7, 8].map(num => (
                      <option key={num} value={num}>{num} {num === 1 ? 'Person' : 'People'}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="specialRequests">Special Requests (Optional)</label>
                <textarea id="specialRequests" name="specialRequests" rows={3} value={formData.specialRequests} onChange={handleChange} placeholder="Allergies, celebrations, etc."></textarea>
              </div>

              <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', marginTop: '1rem' }}>
                Confirm Reservation
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
