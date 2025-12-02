import React from 'react';

const CreativeTemplate = ({ data }) => {
    const { fullName, email, phone, summary, education, experience, skills, projects, languages } = data;

    return (
        <div className="resume-paper creative-theme">
            <header className="creative-header">
                <h1>{fullName || 'Your Name'}</h1>
                <div className="contact-info">
                    <span>{email}</span>
                    {phone && <span> | {phone}</span>}
                </div>
            </header>

            <div className="creative-content">
                {summary && (
                    <section>
                        <h2 className="creative-section-title">Profile</h2>
                        <p>{summary}</p>
                    </section>
                )}

                {skills && skills.length > 0 && (
                    <section>
                        <h2 className="creative-section-title">Skills</h2>
                        <div className="skills-list">
                            {skills.map((skill, index) => (
                                <span key={index} className="skill-pill">{skill}</span>
                            ))}
                        </div>
                    </section>
                )}

                {experience && experience.length > 0 && (
                    <section>
                        <h2 className="creative-section-title">Experience</h2>
                        {experience.map((exp, index) => (
                            <div key={index} className="mb-4">
                                <h3 style={{ fontWeight: 'bold' }}>{exp.role}</h3>
                                <div style={{ color: '#ff6b6b' }}>{exp.company} | {exp.duration}</div>
                                <p>{exp.description}</p>
                            </div>
                        ))}
                    </section>
                )}

                {projects && projects.length > 0 && (
                    <section>
                        <h2 className="creative-section-title">Projects</h2>
                        {projects.map((proj, index) => (
                            <div key={index} className="mb-4">
                                <h3 style={{ fontWeight: 'bold' }}>{proj.name}</h3>
                                <p>{proj.description}</p>
                            </div>
                        ))}
                    </section>
                )}

                {education && education.length > 0 && (
                    <section>
                        <h2 className="creative-section-title">Education</h2>
                        {education.map((edu, index) => (
                            <div key={index}>
                                <h3>{edu.institution}</h3>
                                <p>{edu.degree}, {edu.year}</p>
                            </div>
                        ))}
                    </section>
                )}
            </div>
        </div>
    );
};

export default CreativeTemplate;
