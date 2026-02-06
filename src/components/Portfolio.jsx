import React from 'react';
import { motion } from 'framer-motion';
import projectRes from '../assets/images/project-residential.png';
import projectCom from '../assets/images/project-commercial.png';
import projectMetro from '../assets/images/project-metro.png';

const Portfolio = () => {
    const projects = [
        {
            id: 1,
            title: 'Modernist Residence',
            category: 'Residential',
            image: projectRes,
            desc: 'Complete architectural planning and elevation design for a 5000 sq.ft luxury villa.'
        },
        {
            id: 2,
            title: 'Urban Nexus Tower',
            category: 'Commercial',
            image: projectCom,
            desc: 'Structural design and 3D visualization for a G+12 corporate office complex.'
        },
        {
            id: 3,
            title: 'Metro Hub Central',
            category: 'Infrastructure',
            image: projectMetro,
            desc: 'Comprehensive civil engineering planning for a major transit station.'
        }
    ];

    return (
        <section id="portfolio" className="section bg-light">
            <div className="container">
                <div className="text-center" style={{ marginBottom: '4rem' }}>
                    <span className="badge-text" style={{ color: 'var(--color-accent)', fontWeight: 600 }}>Our Work</span>
                    <h2>Featured Projects</h2>
                    <p style={{ maxWidth: '600px', margin: '0 auto', color: 'var(--color-text-muted)' }}>
                        A showcase of precision, aesthetics, and engineering excellence.
                    </p>
                </div>

                <div className="projects-grid">
                    {projects.map((project, index) => (
                        <motion.div
                            key={project.id}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5 }}
                            className="project-card"
                        >
                            <div className="card-image">
                                <img src={project.image} alt={project.title} />
                                <div className="card-overlay">
                                    <div className="overlay-content">
                                        <span className="category">{project.category}</span>
                                        <h3>{project.title}</h3>
                                        <p>{project.desc}</p>
                                        <button className="btn-link">View Details</button>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            <style>{`
        .projects-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
          gap: 2.5rem;
        }

        .project-card {
          border-radius: 8px;
          overflow: hidden;
          background: white;
          box-shadow: 0 4px 10px rgba(0,0,0,0.05);
        }

        .card-image {
          position: relative;
          height: 300px;
          overflow: hidden;
        }

        .card-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.5s ease;
        }

        .project-card:hover .card-image img {
          transform: scale(1.1);
        }

        .card-overlay {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: rgba(0, 51, 102, 0.9);
          display: flex;
          align-items: center;
          justify-content: center;
          opacity: 0;
          transition: opacity 0.3s ease;
          padding: 2rem;
          text-align: center;
        }

        .project-card:hover .card-overlay {
          opacity: 1;
        }

        .overlay-content {
          color: white;
          transform: translateY(20px);
          transition: transform 0.3s ease;
        }

        .project-card:hover .overlay-content {
          transform: translateY(0);
        }

        .category {
          display: block;
          font-size: 0.8rem;
          text-transform: uppercase;
          letter-spacing: 1px;
          margin-bottom: 0.5rem;
          color: var(--color-accent);
          background: rgba(255,255,255,0.1);
          display: inline-block;
          padding: 0.25rem 0.75rem;
          border-radius: 50px;
        }

        .overlay-content h3 {
          font-size: 1.5rem;
          margin-bottom: 1rem;
        }

        .overlay-content p {
          font-size: 0.9rem;
          color: #e0e0e0;
          margin-bottom: 1.5rem;
          line-height: 1.4;
        }

        .btn-link {
          background: transparent;
          border: 1px solid white;
          color: white;
          padding: 0.5rem 1.5rem;
          font-family: var(--font-heading);
          font-weight: 500;
          cursor: pointer;
          transition: all 0.2s;
        }

        .btn-link:hover {
          background: white;
          color: var(--color-primary);
        }
      `}</style>
        </section>
    );
};

export default Portfolio;
