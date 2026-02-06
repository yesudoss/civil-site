import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

const About = () => {
  const values = [
    { title: 'Precision', desc: 'Every line matters. We deliver pixel-perfect plans and structurally sound designs.' },
    { title: 'Reliability', desc: 'Deadlines are sacred. We ensure timely delivery without compromising quality.' },
    { title: 'Innovation', desc: 'Embracing modern technology and sustainable practices for future-ready structures.' }
  ];

  return (
    <section id="about" className="section bg-light">
      <div className="container">
        <div className="grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="badge-text">Who We Are</span>
            <h2>Engineering Trust, <br /> Designing Dreams.</h2>
            <p className="lead-text">
              Led by <strong>Francis Xavier</strong>, PFX Constructions brings over 10 years of experience in civil engineering and architectural planning. We specialize in transforming abstract concepts into concrete realities.
            </p>
            <p className="body-text">
              At PFX Constructions, we believe that great engineering is transparent. It supports the vision of the architect and the needs of the client, ensuring safety, functionality, and beauty coexist in harmony.
            </p>
          </motion.div>

          <div className="values-list">
            {values.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                className="value-card"
              >
                <div className="icon-wrapper">
                  <CheckCircle2 color="var(--color-primary)" size={24} />
                </div>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .bg-light { background-color: var(--color-bg-alt); }
        
        .badge-text {
          color: var(--color-accent);
          font-weight: 600;
          text-transform: uppercase;
          font-size: 0.85rem;
          display: block;
          margin-bottom: 0.5rem;
        }

        .lead-text {
          font-size: 1.15rem;
          color: var(--color-text-main);
          margin-bottom: 1.5rem;
          line-height: 1.6;
        }

        .body-text {
          color: var(--color-text-muted);
          margin-bottom: 2rem;
        }

        .values-list {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .value-card {
          display: flex;
          gap: 1rem;
          background: white;
          padding: 1.5rem;
          border-radius: 8px;
          box-shadow: 0 4px 6px rgba(0,0,0,0.05);
          transition: transform 0.3s ease;
        }

        .value-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 20px rgba(0,0,0,0.08);
        }

        .icon-wrapper {
          min-width: 40px;
          height: 40px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(0, 51, 102, 0.05);
          border-radius: 50%;
        }

        @media (max-width: 768px) {
          .grid-cols-2 { grid-template-columns: 1fr; }
        }
      `}</style>
    </section>
  );
};

export default About;
