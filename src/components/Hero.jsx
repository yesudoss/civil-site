import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronDown } from 'lucide-react';
import heroBg from '../assets/images/hero-bg.png';
import wireframe from '../assets/images/wireframe.png';

const Hero = () => {
    return (
        <section id="hero" className="hero-section">
            <div className="hero-bg" style={{ backgroundImage: `url(${heroBg})` }}>
                <div className="overlay"></div>
            </div>

            <div className="container hero-content">
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-content"
                >
                    <span className="badge">Civil Engineering & Architecture</span>
                    <h1>Precision Design <br /> <span className="text-outline">Solid Structures</span></h1>
                    <p className="subtitle">
                        Specialized in 2D Planning, 3D Elevations, and Structural Design for Residential, Commercial, and Metro Infrastructure.
                    </p>

                    <div className="cta-group">
                        <a href="#portfolio" className="btn btn-primary">View Portfolio</a>
                        <a href="#contact" className="btn btn-outline">Contact Us <ArrowRight size={18} /></a>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="visual-content"
                >
                    <img src={wireframe} alt="Architectural Wireframe" className="wireframe-img floating" />
                </motion.div>
            </div>

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5, duration: 1 }}
                className="scroll-indicator"
            >
                <ChevronDown size={32} />
            </motion.div>

            <style>{`
        .hero-section {
          position: relative;
          height: 100vh;
          min-height: 700px;
          display: flex;
          align-items: center;
          overflow: hidden;
          padding-top: 80px; /* Navbar support */
        }

        .hero-bg {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background-size: cover;
          background-position: center;
          z-index: -2;
          opacity: 0.1; /* Subtle background */
        }

        .overlay {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: linear-gradient(135deg, rgba(255,255,255,0.9) 0%, rgba(240,244,248,0.8) 100%);
          z-index: -1;
        }

        .hero-content {
          display: grid;
          grid-template-columns: 1.2fr 0.8fr;
          align-items: center;
          gap: 4rem;
          position: relative;
          z-index: 1;
        }

        .badge {
          display: inline-block;
          padding: 0.5rem 1rem;
          background: rgba(0, 51, 102, 0.1);
          color: var(--color-primary);
          font-weight: 600;
          font-size: 0.85rem;
          border-radius: 50px;
          margin-bottom: 1.5rem;
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        h1 {
          font-size: 4.5rem;
          line-height: 1.1;
          color: var(--color-primary);
          margin-bottom: 1.5rem;
        }

        .text-outline {
          color: transparent;
          -webkit-text-stroke: 2px var(--color-primary);
          opacity: 0.8;
        }

        .subtitle {
          font-size: 1.25rem;
          color: var(--color-text-muted);
          margin-bottom: 2.5rem;
          max-width: 600px;
        }

        .cta-group {
          display: flex;
          gap: 1rem;
        }

        .btn-outline {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.75rem 2rem;
          border: 2px solid var(--color-primary);
          color: var(--color-primary);
          font-weight: 600;
          border-radius: 4px;
          transition: all 0.3s ease;
        }

        .btn-outline:hover {
          background: var(--color-primary);
          color: white;
        }

        .wireframe-img {
          width: 100%;
          max-width: 600px;
          filter: drop-shadow(0 20px 40px rgba(0,0,0,0.1));
        }

        .floating {
          animation: float 6s ease-in-out infinite;
        }

        @keyframes float {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
          100% { transform: translateY(0px); }
        }

        .scroll-indicator {
          position: absolute;
          bottom: 2rem;
          left: 50%;
          transform: translateX(-50%);
          color: var(--color-text-muted);
          animation: bounce 2s infinite;
        }

        @keyframes bounce {
          0%, 20%, 50%, 80%, 100% {transform: translateY(0) translateX(-50%);}
          40% {transform: translateY(-10px) translateX(-50%);}
          60% {transform: translateY(-5px) translateX(-50%);}
        }

        @media (max-width: 968px) {
          .hero-content {
            grid-template-columns: 1fr;
            text-align: center;
            gap: 2rem;
          }

          .text-content {
            display: flex;
            flex-direction: column;
            align-items: center;
          }

          h1 { font-size: 3rem; }
          .subtitle { font-size: 1.1rem; }
          
          .visual-content {
            display: none; /* Hide 3D graphic on small screens to save space or adjust */
          }
        }
      `}</style>
        </section>
    );
};

export default Hero;
