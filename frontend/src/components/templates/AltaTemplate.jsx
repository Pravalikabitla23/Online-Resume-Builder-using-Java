import React from 'react';

const AltaTemplate = ({ data }) => {
    return (
        <div className="resume-paper alta-theme">
            <aside className="alta-sidebar">
                <div className="alta-contact">
                    <h3>Contact</h3>
                    <p>{data.email}</p>
                    <p>{data.phone}</p>
                </div>

                {data.skills && (
                    <div className="alta-skills">
                        <h3 className="alta-section-title">Skills</h3>
                        {data.skills.map((skill, i) => (
                            <div key={i} className="skill-badge">{skill}</div>
                        ))}
                    </div>
                )}

                {data.languages && (
                    <div className="alta-languages">
                        <h3 className="alta-section-title">Languages</h3>
                        {data.languages.map((lang, i) => (
                            <div key={i}>{lang.language} - {lang.proficiency}</div>
                        ))}
                    </div>
                )}
            </aside>

            <main className="alta-main">
                <header className="alta-header">
                    <h1>{data.fullName}</h1>
                    <h2>{data.experience[0]?.role || 'Professional'}</h2>
                </header>

                <section>
                    <h3 className="alta-section-title">Profile</h3>
                    <p>{data.summary}</p>
                </section>

                <section>
                    <h3 className="alta-section-title">Experience</h3>
                    {data.experience.map((exp, i) => (
                        <div key={i} className="mb-4">
                            <h4>{exp.role}</h4>
                            <div className="text-primary font-bold">{exp.company}</div>
                            <div className="text-sm text-gray-500">{exp.duration}</div>
                            <p className="text-sm mt-1">{exp.description}</p>
                        </div>
                    ))}
                </section>

                <section>
                    <h3 className="alta-section-title">Education</h3>
                    {data.education.map((edu, i) => (
                        <div key={i} className="mb-2">
                            <h4>{edu.degree}</h4>
                            <div>{edu.institution}, {edu.year}</div>
                        </div>
                    ))}
                </section>
            </main>
        </div>
    );
};

export default AltaTemplate;
