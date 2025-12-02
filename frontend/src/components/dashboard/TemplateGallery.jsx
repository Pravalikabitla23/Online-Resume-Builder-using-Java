import React from 'react';
import { Link } from 'react-router-dom';
import '../../styles/Templates.css';

const templates = [
    {
        id: 'alta',
        name: 'AltaCV',
        description: 'A modern, sidebar-based layout popular for developers and professionals.',
        tag: 'Top Pick',
        color: '#4338ca'
    },
    {
        id: 'academic',
        name: 'Academic CV',
        description: 'Clean, serif-font layout focused on research, publications, and education.',
        tag: 'Professional',
        color: '#1f2937'
    },
    {
        id: 'tech',
        name: 'Data Science / Tech',
        description: 'Monospace accents and structured layout for technical roles.',
        tag: 'Modern',
        color: '#10b981'
    },
    {
        id: 'creative',
        name: 'CurVe CV',
        description: 'Bold headers and colorful accents for creative portfolios.',
        tag: 'Creative',
        color: '#ec4899'
    },
    {
        id: 'modern',
        name: 'HipsterCV',
        description: 'Stylish and trendy layout with unique typography and spacing.',
        tag: 'Popular',
        color: '#f59e0b'
    },
    {
        id: 'student',
        name: 'Entry Level CV',
        description: 'Simple, effective layout for students and fresh graduates.',
        tag: 'Simple',
        color: '#64748b'
    },
    {
        id: 'corporate',
        name: 'SixtySecondsCV',
        description: 'Concise and professional, designed for quick scanning.',
        tag: 'Minimal',
        color: '#1e3a8a'
    }
];

const TemplateGallery = () => {
    return (
        <div className="gallery-container">
            <div className="gallery-header">
                <h2>Resume Templates</h2>
                <p style={{ color: '#666', fontSize: '1.1rem' }}>Choose a professional template to get started.</p>
            </div>

            <div className="templates-grid">
                {templates.map(template => (
                    <div key={template.id} className="template-card">
                        <div className="template-preview" style={{ borderTop: `4px solid ${template.color}` }}>
                            {template.tag && <span className="template-tag">{template.tag}</span>}
                            <div className="preview-placeholder" style={{ color: template.color }}>
                                <span style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>{template.name}</span>
                                <div style={{ fontSize: '3rem', opacity: 0.2 }}>Aa</div>
                            </div>
                        </div>
                        <div className="template-info">
                            <h3>{template.name}</h3>
                            <p>{template.description}</p>
                            <Link to={`/editor/new?template=${template.id}`} className="use-btn">
                                Use Template
                            </Link>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default TemplateGallery;
