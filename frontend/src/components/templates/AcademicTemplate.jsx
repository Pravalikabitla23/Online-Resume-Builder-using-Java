import React from 'react';

const AcademicTemplate = ({ data }) => {
    return (
        <div className="resume-paper academic-theme">
            <header className="academic-header">
                {data.profileImage && (
                    <img src={data.profileImage} alt="Profile" className="profile-photo" style={{ width: '100px', height: '100px', objectFit: 'cover', borderRadius: '50%', marginBottom: '10px' }} />
                )}
                <h1>{data.fullName}</h1>
                <p>
                    {data.phone} | <a href={`mailto:${data.email}`}>{data.email}</a>
                    {data.linkedin && <span> | <a href={data.linkedin}>LinkedIn</a></span>}
                    {data.github && <span> | <a href={data.github}>Github</a></span>}
                </p>
            </header>

            {data.education && data.education.length > 0 && (
                <section>
                    <h3 className="academic-section-title">Education</h3>
                    {data.education.map((edu, i) => (
                        <div key={i} className="academic-item">
                            <div className="academic-row">
                                <span className="academic-bold">{edu.institution}</span>
                                <span>{edu.year}</span>
                            </div>
                            <div className="academic-row">
                                <span className="academic-italic">{edu.degree}</span>
                                {edu.score && <span>{edu.score}</span>}
                            </div>
                        </div>
                    ))}
                </section>
            )}

            {data.skills && data.skills.length > 0 && (
                <section>
                    <h3 className="academic-section-title">Technical Skills</h3>
                    <div className="academic-item">
                        <p>{data.skills.join(', ')}</p>
                    </div>
                </section>
            )}

            {data.experience && data.experience.length > 0 && (
                <section>
                    <h3 className="academic-section-title">Experience</h3>
                    {data.experience.map((exp, i) => (
                        <div key={i} className="academic-item">
                            <div className="academic-row">
                                <span className="academic-bold">{exp.role}</span>
                                <span>{exp.duration}</span>
                            </div>
                            <div className="academic-italic">{exp.company}</div>
                            <ul className="academic-list">
                                {exp.description.split('\n').map((line, idx) => (
                                    line.trim() && <li key={idx}>{line}</li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </section>
            )}

            {data.projects && data.projects.length > 0 && (
                <section>
                    <h3 className="academic-section-title">Projects</h3>
                    {data.projects.map((proj, i) => (
                        <div key={i} className="academic-item">
                            <div className="academic-row">
                                <span className="academic-bold">{proj.name}</span>
                                {/* Add date if available in project data */}
                            </div>
                            <ul className="academic-list">
                                {proj.description.split('\n').map((line, idx) => (
                                    line.trim() && <li key={idx}>{line}</li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </section>
            )}

            {data.certifications && data.certifications.length > 0 && (
                <section>
                    <h3 className="academic-section-title">Certifications</h3>
                    <ul className="academic-list">
                        {data.certifications.map((cert, i) => (
                            <li key={i}>
                                <span className="academic-bold">{cert.name}</span> - {cert.issuer} ({cert.date})
                            </li>
                        ))}
                    </ul>
                </section>
            )}
        </div>
    );
};

export default AcademicTemplate;
