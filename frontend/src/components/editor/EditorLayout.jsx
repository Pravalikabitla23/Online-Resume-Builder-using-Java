import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useSearchParams, useNavigate } from 'react-router-dom';
import ModernTemplate from '../templates/ModernTemplate';
import MinimalTemplate from '../templates/MinimalTemplate';
import AltaTemplate from '../templates/AltaTemplate';
import AcademicTemplate from '../templates/AcademicTemplate';
import StudentTemplate from '../templates/StudentTemplate';
import TechTemplate from '../templates/TechTemplate';
import CreativeTemplate from '../templates/CreativeTemplate';
import CorporateTemplate from '../templates/CorporateTemplate';
import { saveResume, getResume } from '../../services/api';
import html2pdf from 'html2pdf.js';
import '../../styles/Editor.css';
import '../../styles/TemplateStyles.css';

import { validateResume } from '../../utils/validation';

const templateConfig = {
    modern: { fields: ['email', 'phone', 'summary', 'skills', 'experience', 'education', 'projects', 'image'] },
    minimal: { fields: ['email', 'phone', 'skills', 'experience', 'education'] },
    alta: { fields: ['email', 'phone', 'summary', 'skills', 'experience', 'education', 'projects', 'languages', 'achievements', 'image'] },
    academic: { fields: ['email', 'phone', 'summary', 'skills', 'experience', 'education', 'publications', 'cgpa'] },
    tech: { fields: ['email', 'phone', 'summary', 'skills', 'experience', 'education', 'projects', 'github'] },
    student: { fields: ['email', 'phone', 'summary', 'skills', 'education', 'projects', 'cgpa', 'image'] },
    creative: { fields: ['email', 'phone', 'summary', 'skills', 'experience', 'education', 'projects', 'portfolio', 'image'] },
    corporate: { fields: ['email', 'phone', 'summary', 'skills', 'experience', 'education', 'image'] }
};

const EditorLayout = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const navigate = useNavigate();
    const templateId = searchParams.get('template') || 'modern';
    const resumeId = searchParams.get('id');
    const { user } = useAuth();

    const [resumeData, setResumeData] = useState({
        fullName: 'John Doe',
        email: 'john@example.com',
        phone: '(555) 123-4567',
        summary: 'Experienced professional with a passion for building great products.',
        profileImage: '',
        education: [
            { institution: 'University of Technology', degree: 'B.Sc. Computer Science', year: '2020', cgpa: '' }
        ],
        experience: [
            { company: 'Tech Corp', role: 'Software Engineer', duration: '2020 - Present', description: 'Developed web applications using React and Spring Boot.' }
        ],
        skills: ['Java', 'React', 'Spring Boot', 'MongoDB'],
        languages: [{ language: 'English', proficiency: 'Native' }],
        publications: [],
        projects: [],
        certifications: [],
        achievements: []
    });

    const [errors, setErrors] = useState({});

    useEffect(() => {
        if (resumeId) {
            getResume(resumeId).then(response => {
                setResumeData(response.data);
            }).catch(err => console.error("Failed to fetch resume", err));
        }
    }, [resumeId]);

    const activeFields = templateConfig[templateId]?.fields || templateConfig['modern'].fields;

    const handleChange = (e) => {
        setResumeData({ ...resumeData, [e.target.name]: e.target.value });
        if (errors[e.target.name]) setErrors({ ...errors, [e.target.name]: null });
    };

    const handleImageUpload = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setResumeData({ ...resumeData, profileImage: reader.result });
            };
            reader.readAsDataURL(file);
        }
    };

    const handleNestedChange = (section, index, field, value) => {
        const newSection = [...resumeData[section]];
        newSection[index][field] = value;
        setResumeData({ ...resumeData, [section]: newSection });

        // Clear error for this nested field
        const errorKey = `${section}_${index}_${field}`;
        if (errors[errorKey]) setErrors({ ...errors, [errorKey]: null });
    };

    const addNestedItem = (section, item) => {
        setResumeData({ ...resumeData, [section]: [...resumeData[section], item] });
    };

    const removeNestedItem = (section, index) => {
        const newSection = [...resumeData[section]];
        newSection.splice(index, 1);
        setResumeData({ ...resumeData, [section]: newSection });
    };

    const handleSkillsChange = (e) => {
        const skillsArray = e.target.value.split(',').map(s => s.trim());
        setResumeData({ ...resumeData, skills: skillsArray });
        if (errors.skills) setErrors({ ...errors, skills: null });
    };

    const handleSave = async () => {
        if (!user || !user.id) {
            alert('Please login to save resumes');
            navigate('/login');
            return;
        }

        const validationErrors = validateResume(resumeData);
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            alert('Please fix the errors in the form before saving.');
            return;
        }

        try {
            // Include resumeId if it exists to update instead of create
            await saveResume({ ...resumeData, id: resumeId || resumeData.id, userId: user.id, templateId });
            alert('Resume saved successfully!');
            navigate('/dashboard');
        } catch (error) {
            console.error('Error saving:', error);
            alert('Failed to save.');
        }
    };

    const handleDownloadPdf = () => {
        const element = document.querySelector('.preview-canvas');
        const opt = {
            margin: 0,
            filename: `${resumeData.fullName || 'resume'}.pdf`,
            image: { type: 'jpeg', quality: 0.98 },
            html2canvas: { scale: 2, useCORS: true },
            jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' }
        };
        html2pdf().set(opt).from(element).save();
    };

    const switchTemplate = (e) => {
        setSearchParams({ template: e.target.value, id: resumeId || '' });
    };

    const renderTemplate = () => {
        switch (templateId) {
            case 'minimal': return <MinimalTemplate data={resumeData} />;
            case 'alta': return <AltaTemplate data={resumeData} />;
            case 'academic': return <AcademicTemplate data={resumeData} />;
            case 'tech': return <TechTemplate data={resumeData} />;
            case 'student': return <StudentTemplate data={resumeData} />;
            case 'creative': return <CreativeTemplate data={resumeData} />;
            case 'corporate': return <CorporateTemplate data={resumeData} />;
            case 'modern':
            default: return <ModernTemplate data={resumeData} />;
        }
    };

    return (
        <div className="editor-container">
            <div className="editor-sidebar">
                <div className="sidebar-header">
                    <h3>Editor</h3>
                    <div className="actions">
                        <select value={templateId} onChange={switchTemplate} className="template-switcher">
                            <option value="modern">Modern</option>
                            <option value="alta">AltaCV</option>
                            <option value="academic">Academic</option>
                            <option value="tech">Tech / Data</option>
                            <option value="creative">Creative</option>
                            <option value="corporate">Corporate</option>
                            <option value="student">Student</option>
                            <option value="minimal">Minimal</option>
                        </select>
                        <div className="btn-group">
                            <button onClick={handleSave} className="save-btn">Save</button>
                            <button onClick={handleDownloadPdf} className="download-btn" style={{ marginLeft: '5px', backgroundColor: '#6366f1', color: 'white', border: 'none', padding: '8px 12px', borderRadius: '4px', cursor: 'pointer' }}>PDF</button>
                        </div>
                    </div>
                </div>

                <div className="form-sections">
                    <section className="form-group">
                        <h4>Personal Info</h4>
                        <input type="text" name="fullName" value={resumeData.fullName} onChange={handleChange} placeholder="Full Name" className={errors.fullName ? 'error-input' : ''} />
                        {errors.fullName && <span className="error-text">{errors.fullName}</span>}

                        {(activeFields.includes('email') || true) && (
                            <>
                                <input type="email" name="email" value={resumeData.email} onChange={handleChange} placeholder="Email" className={errors.email ? 'error-input' : ''} />
                                {errors.email && <span className="error-text">{errors.email}</span>}
                            </>
                        )}

                        {activeFields.includes('phone') && (
                            <>
                                <input type="text" name="phone" value={resumeData.phone} onChange={handleChange} placeholder="Phone" className={errors.phone ? 'error-input' : ''} />
                                {errors.phone && <span className="error-text">{errors.phone}</span>}
                            </>
                        )}

                        {activeFields.includes('image') && (
                            <div className="image-upload">
                                <label style={{ display: 'block', marginBottom: '5px', fontSize: '0.9rem' }}>Profile Photo</label>
                                <input type="file" accept="image/*" onChange={handleImageUpload} />
                                {resumeData.profileImage && <img src={resumeData.profileImage} alt="Preview" style={{ width: '50px', height: '50px', objectFit: 'cover', marginTop: '5px', borderRadius: '50%' }} />}
                            </div>
                        )}

                        {activeFields.includes('summary') && (
                            <>
                                <textarea name="summary" value={resumeData.summary} onChange={handleChange} placeholder="Professional Summary" rows="4" className={errors.summary ? 'error-input' : ''} />
                                {errors.summary && <span className="error-text">{errors.summary}</span>}
                            </>
                        )}
                    </section>

                    {activeFields.includes('skills') && (
                        <section className="form-group">
                            <h4>Skills</h4>
                            <textarea
                                value={resumeData.skills.join(', ')}
                                onChange={handleSkillsChange}
                                placeholder="Comma separated skills (e.g. Java, React, Python)"
                                rows="3"
                                className={errors.skills ? 'error-input' : ''}
                            />
                            {errors.skills && <span className="error-text">{errors.skills}</span>}
                        </section>
                    )}

                    {activeFields.includes('experience') && (
                        <section className="form-group">
                            <div className="section-header">
                                <h4>Experience</h4>
                                <button onClick={() => addNestedItem('experience', { company: '', role: '', duration: '', description: '' })} className="add-btn">+</button>
                            </div>
                            {resumeData.experience.map((exp, index) => (
                                <div key={index} className="nested-form">
                                    <input type="text" value={exp.company} onChange={(e) => handleNestedChange('experience', index, 'company', e.target.value)} placeholder="Company" className={errors[`experience_${index}_company`] ? 'error-input' : ''} />
                                    {errors[`experience_${index}_company`] && <span className="error-text">{errors[`experience_${index}_company`]}</span>}

                                    <input type="text" value={exp.role} onChange={(e) => handleNestedChange('experience', index, 'role', e.target.value)} placeholder="Role" className={errors[`experience_${index}_role`] ? 'error-input' : ''} />
                                    {errors[`experience_${index}_role`] && <span className="error-text">{errors[`experience_${index}_role`]}</span>}

                                    <input type="text" value={exp.duration} onChange={(e) => handleNestedChange('experience', index, 'duration', e.target.value)} placeholder="Duration" className={errors[`experience_${index}_duration`] ? 'error-input' : ''} />
                                    {errors[`experience_${index}_duration`] && <span className="error-text">{errors[`experience_${index}_duration`]}</span>}

                                    <textarea value={exp.description} onChange={(e) => handleNestedChange('experience', index, 'description', e.target.value)} placeholder="Description" className={errors[`experience_${index}_description`] ? 'error-input' : ''} />
                                    {errors[`experience_${index}_description`] && <span className="error-text">{errors[`experience_${index}_description`]}</span>}

                                    <button onClick={() => removeNestedItem('experience', index)} className="remove-btn">Remove</button>
                                </div>
                            ))}
                        </section>
                    )}

                    {activeFields.includes('education') && (
                        <section className="form-group">
                            <div className="section-header">
                                <h4>Education</h4>
                                <button onClick={() => addNestedItem('education', { institution: '', degree: '', year: '', cgpa: '' })} className="add-btn">+</button>
                            </div>
                            {errors.education && <span className="error-text" style={{ display: 'block', marginBottom: '10px' }}>{errors.education}</span>}
                            {resumeData.education.map((edu, index) => (
                                <div key={index} className="nested-form">
                                    <input type="text" value={edu.institution} onChange={(e) => handleNestedChange('education', index, 'institution', e.target.value)} placeholder="Institution" className={errors[`education_${index}_institution`] ? 'error-input' : ''} />
                                    {errors[`education_${index}_institution`] && <span className="error-text">{errors[`education_${index}_institution`]}</span>}

                                    <input type="text" value={edu.degree} onChange={(e) => handleNestedChange('education', index, 'degree', e.target.value)} placeholder="Degree" className={errors[`education_${index}_degree`] ? 'error-input' : ''} />
                                    {errors[`education_${index}_degree`] && <span className="error-text">{errors[`education_${index}_degree`]}</span>}

                                    <input type="text" value={edu.year} onChange={(e) => handleNestedChange('education', index, 'year', e.target.value)} placeholder="Year" className={errors[`education_${index}_year`] ? 'error-input' : ''} />
                                    {errors[`education_${index}_year`] && <span className="error-text">{errors[`education_${index}_year`]}</span>}

                                    {activeFields.includes('cgpa') && (
                                        <input type="text" value={edu.cgpa || ''} onChange={(e) => handleNestedChange('education', index, 'cgpa', e.target.value)} placeholder="CGPA / Grade" />
                                    )}

                                    <button onClick={() => removeNestedItem('education', index)} className="remove-btn">Remove</button>
                                </div>
                            ))}
                        </section>
                    )}

                    {activeFields.includes('projects') && (
                        <section className="form-group">
                            <div className="section-header">
                                <h4>Projects</h4>
                                <button onClick={() => addNestedItem('projects', { name: '', description: '', techStack: '' })} className="add-btn">+</button>
                            </div>
                            {resumeData.projects.map((proj, index) => (
                                <div key={index} className="nested-form">
                                    <input type="text" value={proj.name} onChange={(e) => handleNestedChange('projects', index, 'name', e.target.value)} placeholder="Project Name" />
                                    <textarea value={proj.description} onChange={(e) => handleNestedChange('projects', index, 'description', e.target.value)} placeholder="Description" />
                                    <button onClick={() => removeNestedItem('projects', index)} className="remove-btn">Remove</button>
                                </div>
                            ))}
                        </section>
                    )}
                </div>
            </div>

            <div className="editor-preview">
                <div className="preview-toolbar">
                    <span>Live Preview: {templateId.charAt(0).toUpperCase() + templateId.slice(1)} Template</span>
                </div>
                <div className="preview-canvas">
                    {renderTemplate()}
                </div>
            </div>
        </div>
    );
};

export default EditorLayout;
