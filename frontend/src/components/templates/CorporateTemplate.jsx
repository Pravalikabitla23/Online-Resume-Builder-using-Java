import React from 'react';

const CorporateTemplate = ({ data }) => {
    const { fullName, email, phone, summary, education, experience, skills, certifications } = data;

    return (
        <div className="resume-paper corporate-theme">
            <header className="corporate-header">
                <div>
                    <h1>{fullName || 'Your Name'}</h1>
                    <p style={{ fontSize: '1.2rem', color: '#666' }}>{experience?.[0]?.role || 'Professional'}</p>
                </div>
                <div style={{ textAlign: 'right', fontSize: '0.9rem' }}>
                    <div>{email}</div>
                    <div>{phone}</div>
                </div>
            </header>

            <div className="corporate-content">
                {summary && (
                    <section>
                        <h2 className="corporate-section-title">Executive Summary</h2>
                        <p>{summary}</p>
                    </section>
                )}

                {experience && experience.length > 0 && (
                    <section>
                        <h2 className="corporate-section-title">Professional Experience</h2>
                        {experience.map((exp, index) => (
                            <div key={index} className="mb-4">
                                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                    <h3 style={{ fontWeight: 'bold', color: '#333' }}>{exp.company}</h3>
                                    <span>{exp.duration}</span>
                                </div>
                                <div style={{ fontStyle: 'italic', marginBottom: '0.5rem' }}>{exp.role}</div>
                                <p>{exp.description}</p>
                            </div>
                        ))}
                    </section>
                )}

                {education && education.length > 0 && (
                    <section>
                        <h2 className="corporate-section-title">Education</h2>
                        {education.map((edu, index) => (
                            <div key={index} className="mb-2">
                                <div style={{ fontWeight: 'bold' }}>{edu.institution}</div>
                                <div>{edu.degree} | {edu.year}</div>
                            </div>
                        ))}
                    </section>
                )}

                {skills && skills.length > 0 && (
                    <section>
                        <h2 className="corporate-section-title">Core Competencies</h2>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
                            {skills.map((skill, index) => (
                                <span key={index} style={{ background: '#e0e7ff', padding: '0.25rem 0.5rem', borderRadius: '4px' }}>{skill}</span>
                            ))}
                        </div>
                    </section>
                )}
            </div>
        </div>
    );
};

export default CorporateTemplate;
