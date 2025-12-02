import React, { useState } from 'react';
import { saveResume } from '../services/api';
import { useNavigate } from 'react-router-dom';
import '../styles/Resume.css';

const ResumeForm = () => {
    const navigate = useNavigate();
    const [resume, setResume] = useState({
        fullName: '',
        email: '',
        phone: '',
        summary: '',
        education: [{ institution: '', degree: '', year: '' }],
        experience: [{ company: '', role: '', duration: '', description: '' }],
        skills: ['']
    });

    const handleChange = (e) => {
        setResume({ ...resume, [e.target.name]: e.target.value });
    };

    const handleEducationChange = (index, e) => {
        const newEducation = [...resume.education];
        newEducation[index][e.target.name] = e.target.value;
        setResume({ ...resume, education: newEducation });
    };

    const addEducation = () => {
        setResume({ ...resume, education: [...resume.education, { institution: '', degree: '', year: '' }] });
    };

    const handleExperienceChange = (index, e) => {
        const newExperience = [...resume.experience];
        newExperience[index][e.target.name] = e.target.value;
        setResume({ ...resume, experience: newExperience });
    };

    const addExperience = () => {
        setResume({ ...resume, experience: [...resume.experience, { company: '', role: '', duration: '', description: '' }] });
    };

    const handleSkillChange = (index, value) => {
        const newSkills = [...resume.skills];
        newSkills[index] = value;
        setResume({ ...resume, skills: newSkills });
    };

    const addSkill = () => {
        setResume({ ...resume, skills: [...resume.skills, ''] });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await saveResume(resume);
            navigate(`/preview/${response.data.id}`);
        } catch (error) {
            console.error('Error saving resume:', error);
            alert('Failed to save resume');
        }
    };

    return (
        <div className="resume-form-container">
            <h2>Create Your Resume</h2>
            <form onSubmit={handleSubmit}>
                <section>
                    <h3>Personal Information</h3>
                    <input type="text" name="fullName" placeholder="Full Name" value={resume.fullName} onChange={handleChange} required />
                    <input type="email" name="email" placeholder="Email" value={resume.email} onChange={handleChange} required />
                    <input type="text" name="phone" placeholder="Phone" value={resume.phone} onChange={handleChange} required />
                    <textarea name="summary" placeholder="Professional Summary" value={resume.summary} onChange={handleChange} />
                </section>

                <section>
                    <h3>Education</h3>
                    {resume.education.map((edu, index) => (
                        <div key={index} className="education-group">
                            <input type="text" name="institution" placeholder="Institution" value={edu.institution} onChange={(e) => handleEducationChange(index, e)} />
                            <input type="text" name="degree" placeholder="Degree" value={edu.degree} onChange={(e) => handleEducationChange(index, e)} />
                            <input type="text" name="year" placeholder="Year" value={edu.year} onChange={(e) => handleEducationChange(index, e)} />
                        </div>
                    ))}
                    <button type="button" onClick={addEducation} className="add-btn">+ Add Education</button>
                </section>

                <section>
                    <h3>Experience</h3>
                    {resume.experience.map((exp, index) => (
                        <div key={index} className="experience-group">
                            <input type="text" name="company" placeholder="Company" value={exp.company} onChange={(e) => handleExperienceChange(index, e)} />
                            <input type="text" name="role" placeholder="Role" value={exp.role} onChange={(e) => handleExperienceChange(index, e)} />
                            <input type="text" name="duration" placeholder="Duration" value={exp.duration} onChange={(e) => handleExperienceChange(index, e)} />
                            <textarea name="description" placeholder="Description" value={exp.description} onChange={(e) => handleExperienceChange(index, e)} />
                        </div>
                    ))}
                    <button type="button" onClick={addExperience} className="add-btn">+ Add Experience</button>
                </section>

                <section>
                    <h3>Skills</h3>
                    {resume.skills.map((skill, index) => (
                        <div key={index} className="skill-group">
                            <input type="text" placeholder="Skill" value={skill} onChange={(e) => handleSkillChange(index, e.target.value)} />
                        </div>
                    ))}
                    <button type="button" onClick={addSkill} className="add-btn">+ Add Skill</button>
                </section>

                <button type="submit" className="submit-btn">Save & Preview</button>
            </form>
        </div>
    );
};

export default ResumeForm;
