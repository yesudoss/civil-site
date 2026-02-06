import React from 'react';
import { motion } from 'framer-motion';

const Process = () => {
    const steps = [
        { num: '01', title: 'Consultation', desc: 'We discuss your requirements, site constraints, and vision.' },
        { num: '02', title: 'Design & Draft', desc: 'Creation of initial 2D plans, 3D models, and design iterations.' },
        { num: '03', title: 'Review', desc: 'Refining the designs based on your feedback and technical analysis.' },
        { num: '04', title: 'Delivery', desc: 'Final handover of blueprints, structural drawings, and documents.' },
    ];

    return (
        <section id="process" className="section">
            <div className="container">
                <div className="text-center" style={{ marginBottom: '4rem' }}>
                    <span className="badge-text" style={{ color: 'var(--color-accent)', fontWeight: 600 }}>Workflow</span>
                    <h2>How We Work</h2>
                </div>

                <div className="process-steps">
                    {steps.map((step, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.2 }}
                            className="step-item"
                        >
                            <div className="step-number">{step.num}</div>
                            <h3>{step.title}</h3>
                            <p>{step.desc}</p>
                        </motion.div>
                    ))}
                    <div className="connector-line"></div>
                </div>
            </div>

            <style>{`
        .process-steps {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 2rem;
          position: relative;
        }

        .step-item {
          text-align: center;
          position: relative;
          z-index: 2;
          background: white; /* To cover line if needed, but here we want line behind */
          padding: 1rem;
        }

        .step-number {
          font-size: 3rem;
          font-weight: 700;
          color: rgba(0, 51, 102, 0.1);
          margin-bottom: 0.5rem;
          line-height: 1;
        }

        .step-item h3 {
          font-size: 1.25rem;
          margin-bottom: 0.5rem;
          color: var(--color-primary);
        }

        .step-item p {
          color: var(--color-text-muted);
          font-size: 0.9rem;
        }

        .connector-line {
          position: absolute;
          top: 40px; /* Align with number center approx */
          left: 0;
          width: 100%;
          height: 2px;
          background: linear-gradient(90deg, transparent, var(--color-border) 20%, var(--color-border) 80%, transparent);
          z-index: 1;
          display: none; /* Hidden by default, tough to align responsibly */
        }

        @media (min-width: 992px) {
          .connector-line { display: block; }
        }

        @media (max-width: 991px) {
          .process-steps {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 576px) {
          .process-steps {
            grid-template-columns: 1fr;
            text-align: left;
          }
          .step-item { text-align: left; display: flex; gap: 1rem; align-items: flex-start; }
          .step-number { font-size: 2.5rem; margin-bottom: 0; min-width: 60px; }
        }
      `}</style>
        </section>
    );
};

export default Process;
