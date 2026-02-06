import React from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="grid-cols-2">
          <div className="contact-info">
            <span className="badge-text" style={{ color: 'var(--color-accent)' }}>Get in Touch</span>
            <h2>Let's Build Something <br /> Great Together</h2>
            <p className="body-text">
              Ready to start your project? Contact us for a consultation or quote. We are here to help you bring your vision to life.
            </p>

            <div className="info-items">
              <div className="info-item">
                <Phone size={20} className="text-accent" />
                <span>+91 95664 62553</span>
              </div>
              <div className="info-item">
                <Mail size={20} className="text-accent" />
                <span>contact@pfxconstructions.com</span>
              </div>
              <div className="info-item">
                <MapPin size={20} className="text-accent" />
                <span>Saveriyar Palayam, Kallakurichi District, Tamilnadu 605702, India</span>
              </div>
            </div>
          </div>

          <div className="contact-form-wrapper">
            <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
              <div className="form-group">
                <label>Name</label>
                <input type="text" placeholder="Your Name" />
              </div>
              <div className="form-group">
                <label>Email</label>
                <input type="email" placeholder="Your Email" />
              </div>
              <div className="form-group">
                <label>Project Type</label>
                <select>
                  <option>Residential Planning</option>
                  <option>Commercial Design</option>
                  <option>Structural Analysis</option>
                  <option>Consultation</option>
                </select>
              </div>
              <div className="form-group">
                <label>Message</label>
                <textarea rows="4" placeholder="Tell us about your project"></textarea>
              </div>
              <button type="submit" className="btn btn-primary full-width">Send Message</button>
            </form>
          </div>
        </div>
      </div>

      <style>{`
        .contact-info {
          padding-right: 2rem;
        }

        .info-items {
          display: flex;
          flex-direction: column;
          gap: 1rem;
          margin-top: 2rem;
        }

        .info-item {
          display: flex;
          align-items: center;
          gap: 1rem;
          font-size: 1.1rem;
          color: var(--color-text-main);
        }

        .text-accent { color: var(--color-accent); }

        .contact-form-wrapper {
          background: white;
          padding: 2.5rem;
          border-radius: 8px;
          box-shadow: 0 10px 30px rgba(0,0,0,0.05);
          border: 1px solid var(--color-border);
        }

        .form-group {
          margin-bottom: 1.5rem;
        }

        .form-group label {
          display: block;
          margin-bottom: 0.5rem;
          font-weight: 500;
          color: var(--color-text-main);
        }

        .form-group input, 
        .form-group select, 
        .form-group textarea {
          width: 100%;
          padding: 0.75rem;
          border: 1px solid var(--color-border);
          border-radius: 4px;
          font-family: var(--font-body);
          transition: border-color 0.2s;
        }

        .form-group input:focus, 
        .form-group select:focus, 
        .form-group textarea:focus {
          outline: none;
          border-color: var(--color-primary);
        }

        .full-width { width: 100%; }

        @media (max-width: 768px) {
          .contact-info { padding-right: 0; margin-bottom: 2rem; }
        }
      `}</style>
    </section>
  );
};

export default Contact;
