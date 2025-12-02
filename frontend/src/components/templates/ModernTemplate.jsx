import React from 'react';

const ModernTemplate = ({ data }) => {
    const { fullName, email, phone, summary, education, experience, skills } = data;

    return (
        <div className="resume-paper modern-theme">
            <header className="modern-header">
                {data.profileImage && (
                    <img src={data.profileImage} alt="Profile" className="profile-photo" style={{ width: '80px', height: '80px', objectFit: 'cover', borderRadius: '50%', marginRight: '15px', float: 'left' }} />
                )}
                <h1>{fullName || 'Your Name'}</h1>
                <div className="contact-info">
                    <span>{email || 'email@example.com'}</span>
                    <span>•</span>
                    <span>{phone || '123-456-7890'}</span>
                </div>
            </header>

            <div className="modern-content">
                {summary && (
                    <section>
                        <h2 className="section-title">Professional Summary</h2>
                        <p>{summary}</p>
                    </section>
                )}

                {experience && experience.length > 0 && (
                    <section>
                        <h2 className="section-title">Experience</h2>
                        {experience.map((exp, index) => (
                            <div key={index} className="experience-item">
                                <div className="item-header">
                                    <h3>{exp.role}</h3>
                                    <span className="date">{exp.duration}</span>
                                </div>
                                <div className="company-name">{exp.company}</div>
                                <p>{exp.description}</p>
                            </div>
                        ))}
                    </section>
                )}

                {education && education.length > 0 && (
                    <section>
                        <h2 className="section-title">Education</h2>
                        {education.map((edu, index) => (
                            <div key={index} className="education-item">
                                <div className="item-header">
                                    <h3>{edu.institution}</h3>
                                    <span className="date">{edu.year}</span>
                                </div>
                                <p>{edu.degree}</p>
                            </div>
                        ))}
                    </section>
                )}

                {skills && skills.length > 0 && (
                    <section>
                        <h2 className="section-title">Skills</h2>
                        <div className="skills-grid">
                            {skills.map((skill, index) => (
                                <span key={index} className="skill-tag">{skill}</span>
                            ))}
                        </div>
                    </section>
                )}
            </div>
        </div>
    );
};

export default ModernTemplate;
