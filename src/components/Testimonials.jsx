import React from 'react';

const Testimonials = () => {
    return (
        <section className="section">
            <div className="container">
                <div className="text-center" style={{ marginBottom: '3rem' }}>
                    <h2>Client Testimonials</h2>
                </div>
                <div className="grid-cols-2">
                    <div className="testimonial-card">
                        <p>"The architectural planning for our new home was flawless. The attention to detail in the elevation design was impressive."</p>
                        <div className="client-name">- Rajesh Kumar, Residential Project</div>
                    </div>
                    <div className="testimonial-card">
                        <p>"Professional and reliable. Delivered the structural drawings on time and they were approved without any issues."</p>
                        <div className="client-name">- Anita Desai, Commercial Complex</div>
                    </div>
                </div>
            </div>
            <style>{`
                .testimonial-card {
                    background: var(--color-bg-alt);
                    padding: 2rem;
                    border-left: 4px solid var(--color-primary);
                    border-radius: 4px;
                }
                .testimonial-card p {
                    font-style: italic;
                    color: var(--color-text-main);
                    margin-bottom: 1rem;
                }
                .client-name {
                    font-weight: 600;
                    color: var(--color-primary);
                }
            `}</style>
        </section>
    );
};

export default Testimonials;
