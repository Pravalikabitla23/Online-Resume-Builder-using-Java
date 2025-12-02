import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getResume, downloadPdf } from '../services/api';
import '../styles/Resume.css';

const ResumePreview = () => {
    const { id } = useParams();
    const [resume, setResume] = useState(null);

    useEffect(() => {
        const fetchResume = async () => {
            try {
                const response = await getResume(id);
                setResume(response.data);
            } catch (error) {
                console.error('Error fetching resume:', error);
            }
        };
        fetchResume();
    }, [id]);

    const handleDownload = async () => {
        try {
            const response = await downloadPdf(id);
            const url = window.URL.createObjectURL(new Blob([response.data]));
            const link = document.createElement('a');
            link.href = url;
            link.setAttribute('download', `${resume.fullName.replace(' ', '_')}_Resume.pdf`);
            document.body.appendChild(link);
            link.click();
        } catch (error) {
            console.error('Error downloading PDF:', error);
        }
    };

    if (!resume) return <div>Loading...</div>;

    return (
        <div className="resume-preview-container">
            <div className="actions">
                <button onClick={handleDownload} className="download-btn">Download PDF</button>
            </div>

            <div className="resume-paper">
                <header className="resume-header">
                    <h1>{resume.fullName}</h1>
                    <p>{resume.email} | {resume.phone}</p>
                </header>

                {resume.summary && (
                    <section className="resume-section">
                        <h2>Professional Summary</h2>
                        <p>{resume.summary}</p>
                    </section>
                )}

                {resume.experience && resume.experience.length > 0 && (
                    <section className="resume-section">
                        <h2>Experience</h2>
                        {resume.experience.map((exp, index) => (
                            <div key={index} className="resume-item">
                                <h3>{exp.role} <span>@ {exp.company}</span></h3>
                                <span className="date">{exp.duration}</span>
                                <p>{exp.description}</p>
                            </div>
                        ))}
                    </section>
                )}

                {resume.education && resume.education.length > 0 && (
                    <section className="resume-section">
                        <h2>Education</h2>
                        {resume.education.map((edu, index) => (
                            <div key={index} className="resume-item">
                                <h3>{edu.degree}</h3>
                                <p>{edu.institution} - {edu.year}</p>
                            </div>
                        ))}
                    </section>
                )}

                {resume.skills && resume.skills.length > 0 && (
                    <section className="resume-section">
                        <h2>Skills</h2>
                        <ul className="skills-list">
                            {resume.skills.map((skill, index) => (
                                <li key={index}>{skill}</li>
                            ))}
                        </ul>
                    </section>
                )}
            </div>
        </div>
    );
};

export default ResumePreview;
