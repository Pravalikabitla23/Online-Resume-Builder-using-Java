import React from 'react';

const TechTemplate = ({ data }) => {
    return (
        <div className="resume-paper tech-theme">
            <header className="tech-header">
                <h1>{data.fullName}</h1>
                <p>{`{ email: "${data.email}", phone: "${data.phone}" }`}</p>
            </header>

            <section>
                <h3 className="tech-section-title">const skills = [ ]</h3>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                    {data.skills.map((skill, i) => (
                        <span key={i} style={{ background: '#e5e7eb', padding: '0.2rem 0.5rem', borderRadius: '4px', fontFamily: 'monospace' }}>
                            "{skill}"
                        </span>
                    ))}
                </div>
            </section>

            <section style={{ marginTop: '1.5rem' }}>
                <h3 className="tech-section-title">function experience()</h3>
                {data.experience.map((exp, i) => (
                    <div key={i} style={{ marginBottom: '1.5rem', paddingLeft: '1rem', borderLeft: '2px solid #e5e7eb' }}>
                        <div style={{ fontWeight: 'bold', color: '#059669' }}>// {exp.duration}</div>
                        <div style={{ fontSize: '1.1rem', fontWeight: 'bold' }}>{exp.role} @ {exp.company}</div>
                        <p style={{ marginTop: '0.5rem' }}>{exp.description}</p>
                    </div>
                ))}
            </section>
        </div>
    );
};

export default TechTemplate;
