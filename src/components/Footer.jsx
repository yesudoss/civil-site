import React from 'react';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-brand">
            <h3>PFX Constructions</h3>
            <p>Precise Plans. Solid Structures.</p>
          </div>
          <div className="footer-links">
            <a href="#hero">Home</a>
            <a href="#services">Services</a>
            <a href="#portfolio">Projects</a>
            <a href="#contact">Contact</a>
          </div>
          <div className="footer-copyright">
            &copy; {new Date().getFullYear()} PFX Constructions. All rights reserved.
          </div>
        </div>
      </div>

      <style>{`
        .footer {
          background: var(--color-primary);
          color: white;
          padding: 3rem 0;
          margin-top: 4rem;
        }

        .footer-content {
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1.5rem;
        }

        .footer-brand h3 {
          margin-bottom: 0.25rem;
        }

        .footer-brand p {
          color: rgba(255,255,255,0.7);
          font-size: 0.9rem;
        }

        .footer-links {
          display: flex;
          gap: 1.5rem;
        }

        .footer-links a {
          color: white;
          opacity: 0.8;
          transition: opacity 0.2s;
        }

        .footer-links a:hover {
          opacity: 1;
        }

        .footer-copyright {
          margin-top: 1.5rem;
          font-size: 0.8rem;
          color: rgba(255,255,255,0.5);
          border-top: 1px solid rgba(255,255,255,0.1);
          padding-top: 1.5rem;
          width: 100%;
          max-width: 600px;
        }
      `}</style>
    </footer>
  );
};

export default Footer;
