import React from 'react';

const StudentTemplate = ({ data }) => {
    return (
        <div className="resume-paper student-theme">
            <header className="student-header">
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem', marginBottom: '1rem' }}>
                    {/* Placeholder for University Logo */}
                    <div style={{ width: '60px', height: '60px', borderRadius: '50%', border: '1px solid #ccc', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.8rem', color: '#666' }}>
                        Logo
                    </div>
                    <div style={{ textAlign: 'center' }}>
                        <h1 style={{ fontSize: '1.8rem', margin: 0, fontFamily: 'serif' }}>{data.fullName}</h1>
                        <div style={{ fontSize: '1rem', marginTop: '0.2rem' }}>Bachelor of Technology</div>
                        <div style={{ fontSize: '0.9rem', fontStyle: 'italic' }}>Computer Science Engineering</div>
                        <div style={{ fontSize: '0.9rem', fontWeight: 'bold' }}>University Name</div>
                    </div>
                </div>
            </header>

            <section>
                <h3 className="student-section-title">Education</h3>
                <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: '1rem', fontSize: '0.9rem' }}>
                    <thead>
                        <tr style={{ borderBottom: '1px solid black', borderTop: '1px solid black' }}>
                            <th style={{ textAlign: 'left', padding: '4px' }}>Year</th>
                            <th style={{ textAlign: 'left', padding: '4px' }}>Degree/Certificate</th>
                            <th style={{ textAlign: 'right', padding: '4px' }}>Institute/Board</th>
                            <th style={{ textAlign: 'right', padding: '4px' }}>CGPA/%</th>
                        </tr>
                    </thead>
                    <tbody>
                        {data.education.map((edu, i) => (
                            <tr key={i} style={{ borderBottom: '1px solid #eee' }}>
                                <td style={{ padding: '4px' }}>{edu.year}</td>
                                <td style={{ padding: '4px' }}>{edu.degree}</td>
                                <td style={{ textAlign: 'right', padding: '4px' }}>{edu.institution}</td>
                                <td style={{ textAlign: 'right', padding: '4px' }}>-</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </section>

            <section>
                <h3 className="student-section-title">Experience</h3>
                {data.experience.map((exp, i) => (
                    <div key={i} style={{ marginBottom: '1rem' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                            <h4 style={{ margin: 0, fontSize: '1rem' }}>• {exp.company}</h4>
                            <span style={{ fontSize: '0.85rem' }}>{exp.duration}</span>
                        </div>
                        <div style={{ fontStyle: 'italic', fontSize: '0.9rem', marginLeft: '1rem' }}>{exp.role}</div>
                        <ul style={{ marginTop: '0.25rem', paddingLeft: '2rem', fontSize: '0.9rem' }}>
                            <li>{exp.description}</li>
                        </ul>
                    </div>
                ))}
            </section>

            <section>
                <h3 className="student-section-title">Projects</h3>
                {data.projects && data.projects.map((proj, i) => (
                    <div key={i} style={{ marginBottom: '0.75rem' }}>
                        <div style={{ fontWeight: 'bold', fontSize: '0.95rem' }}>• {proj.name}</div>
                        <div style={{ fontStyle: 'italic', fontSize: '0.85rem', marginLeft: '1rem' }}>{proj.techStack}</div>
                        <ul style={{ marginTop: '0.2rem', paddingLeft: '2rem', fontSize: '0.9rem' }}>
                            <li>{proj.description}</li>
                        </ul>
                    </div>
                ))}
            </section>

            <section>
                <h3 className="student-section-title">Technical Skills</h3>
                <div style={{ fontSize: '0.9rem', lineHeight: '1.6' }}>
                    <div><strong>• Programming Languages:</strong> {data.skills.join(', ')}</div>
                    <div><strong>• Tools & Frameworks:</strong> React, Spring Boot, Git, VS Code</div>
                    <div><strong>• Operating Systems:</strong> Windows, Linux</div>
                </div>
            </section>

            <section>
                <h3 className="student-section-title">Key Courses Taken</h3>
                <div style={{ fontSize: '0.9rem' }}>
                    • Data Structures & Algorithms, Operating Systems, DBMS, Computer Networks
                </div>
            </section>
        </div>
    );
};

export default StudentTemplate;
