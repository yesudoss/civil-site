import React from 'react';
import { motion } from 'framer-motion';
import { PenTool, Home, Building2, TrainFront, HardHat, FileText } from 'lucide-react';

const Services = () => {
    const services = [
        { title: 'Architectural Planning', icon: <PenTool />, desc: 'Comprehensive 2D & 3D planning for residential and commercial spaces.' },
        { title: 'Elevation Design', icon: <Home />, desc: 'Stunning front, side, and isometric elevations that define your building\'s character.' },
        { title: 'Structural Design', icon: <HardHat />, desc: 'Safe, efficient, and code-compliant structural blueprints and analysis.' },
        { title: 'Commercial Projects', icon: <Building2 />, desc: 'Offices, shops, and institutional buildings designed for functionality and flow.' },
        { title: 'Infrastructure', icon: <TrainFront />, desc: 'Large-scale designs for metro stations, railways, and public transit hubs.' },
        { title: 'Construction Docs', icon: <FileText />, desc: 'Detailed working drawings, estimations, and project reports.' },
    ];

    return (
        <section id="services" className="section">
            <div className="container">
                <div className="text-center" style={{ marginBottom: '4rem' }}>
                    <span className="badge-text" style={{ color: 'var(--color-accent)', fontWeight: 600 }}>Our Expertise</span>
                    <h2>Comprehensive Design Services</h2>
                    <p style={{ maxWidth: '600px', margin: '0 auto', color: 'var(--color-text-muted)' }}>
                        From concept to construction, we provide end-to-end engineering solutions tailored to your specific needs.
                    </p>
                </div>

                <div className="services-grid">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="service-card"
                        >
                            <div className="service-icon">{service.icon}</div>
                            <h3>{service.title}</h3>
                            <p>{service.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </div>

            <style>{`
        .services-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 2rem;
        }

        .service-card {
          background: white;
          padding: 2.5rem;
          border: 1px solid var(--color-border);
          border-radius: 8px;
          text-align: center;
          transition: all 0.3s ease;
        }

        .service-card:hover {
          border-color: var(--color-primary);
          transform: translateY(-8px);
          box-shadow: 0 12px 24px rgba(0, 51, 102, 0.1);
        }

        .service-icon {
          width: 60px;
          height: 60px;
          margin: 0 auto 1.5rem;
          background: #f0f6ff;
          color: var(--color-primary);
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 12px;
        }

        .service-icon svg { width: 32px; height: 32px; }

        .service-card h3 {
          font-size: 1.25rem;
          margin-bottom: 0.75rem;
        }

        .service-card p {
          color: var(--color-text-muted);
          font-size: 0.95rem;
        }
      `}</style>
        </section>
    );
};

export default Services;
