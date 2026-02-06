import React from 'react';

const Tools = () => {
    const tools = [
        'AutoCAD', 'Revit Architecture', 'SketchUp', '3ds Max', 'Civil 3D', 'V-Ray', 'Lumion', 'STAAD.Pro'
    ];

    return (
        <section className="section bg-light">
            <div className="container text-center">
                <h3 style={{ marginBottom: '2rem', color: 'var(--color-text-muted)' }}>Tools & Software Proficiency</h3>
                <div className="tools-grid">
                    {tools.map((tool, index) => (
                        <div key={index} className="tool-item">
                            {tool}
                        </div>
                    ))}
                </div>
            </div>

            <style>{`
        .tools-grid {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 1.5rem;
        }

        .tool-item {
          background: white;
          padding: 1rem 2rem;
          border-radius: 50px;
          color: var(--color-primary);
          font-weight: 600;
          box-shadow: 0 2px 4px rgba(0,0,0,0.05);
          border: 1px solid transparent;
          transition: all 0.2s;
        }

        .tool-item:hover {
          border-color: var(--color-accent);
          transform: translateY(-2px);
        }
      `}</style>
        </section>
    );
};

export default Tools;
