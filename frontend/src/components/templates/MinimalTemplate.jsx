import React from 'react';

const MinimalTemplate = ({ data }) => {
    const { fullName, email, phone, summary, education, experience, skills } = data;

    return (
        <div className="resume-paper minimal-theme">
            <header className="minimal-header">
                <h1>{fullName || 'Your Name'}</h1>
                <p>{email || 'email@example.com'} | {phone || '123-456-7890'}</p>
            </header>

            <div className="minimal-content">
                {summary && (
                    <section>
                        <h3>Summary</h3>
                        <hr />
                        <p>{summary}</p>
                    </section>
                )}

                {experience && experience.length > 0 && (
                    <section>
                        <h3>Experience</h3>
                        <hr />
                        {experience.map((exp, index) => (
                            <div key={index} className="minimal-item">
                                <div className="minimal-row">
                                    <h4>{exp.company}</h4>
                                    <span className="date">{exp.duration}</span>
                                </div>
                                <div className="role-title">{exp.role}</div>
                                <p>{exp.description}</p>
                            </div>
                        ))}
                    </section>
                )}

                {education && education.length > 0 && (
                    <section>
                        <h3>Education</h3>
                        <hr />
                        {education.map((edu, index) => (
                            <div key={index} className="minimal-item">
                                <div className="minimal-row">
                                    <h4>{edu.institution}</h4>
                                    <span className="date">{edu.year}</span>
                                </div>
                                <p>{edu.degree}</p>
                            </div>
                        ))}
                    </section>
                )}

                {skills && skills.length > 0 && (
                    <section>
                        <h3>Skills</h3>
                        <hr />
                        <p>{skills.join(' • ')}</p>
                    </section>
                )}
            </div>
        </div>
    );
};

export default MinimalTemplate;
