import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';
import { getAllResumes, deleteResume, downloadPdf } from '../services/api'; // Assuming deleteResume exists or I'll implement it
import '../styles/Resume.css';

const Dashboard = () => {
    const [resumes, setResumes] = useState([]);
    const navigate = useNavigate();
    const { user, loading } = useAuth();

    useEffect(() => {
        if (!loading) {
            if (user) {
                fetchResumes(user.id);
            } else {
                navigate('/login');
            }
        }
    }, [user, loading, navigate]);

    const fetchResumes = async (userId) => {
        try {
            const response = await getAllResumes(userId);
            setResumes(response.data);
        } catch (error) {
            console.error('Error fetching resumes:', error);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this resume?')) {
            try {
                await deleteResume(id);
                setResumes(resumes.filter(r => r.id !== id));
            } catch (error) {
                console.error('Error deleting resume:', error);
                alert('Failed to delete resume');
            }
        }
    };

    const handleDownload = async (id, fileName) => {
        try {
            const response = await downloadPdf(id);
            const url = window.URL.createObjectURL(new Blob([response.data]));
            const link = document.createElement('a');
            link.href = url;
            link.setAttribute('download', `${fileName || 'resume'}.pdf`);
            document.body.appendChild(link);
            link.click();
            link.remove();
        } catch (error) {
            console.error('Error downloading PDF:', error);
            alert('Failed to download PDF');
        }
    };

    return (
        <div className="dashboard-container">
            <div className="dashboard-header">
                <div>
                    <h2>My Resumes</h2>
                    <p>Welcome back, {user?.fullName || 'User'}</p>
                </div>
                <div className="header-actions">
                    <Link to="/profile" className="settings-btn">Profile Settings</Link>
                    <Link to="/editor/new?template=academic" className="create-btn">Create New Resume</Link>
                </div>
            </div>

            <div className="resumes-grid">
                {resumes.length === 0 ? (
                    <div className="empty-state">
                        <p>No resumes found. Create your first one!</p>
                        <Link to="/" className="start-btn">Browse Templates</Link>
                    </div>
                ) : (
                    resumes.map((resume) => (
                        <div key={resume.id} className="resume-card">
                            <div className="card-preview">
                                {/* Placeholder for thumbnail */}
                                <div className="thumbnail-placeholder">
                                    <span>{resume.templateId || 'Modern'}</span>
                                </div>
                            </div>
                            <div className="card-content">
                                <h3>{resume.fullName || 'Untitled Resume'}</h3>
                                <p>Last updated: {new Date().toLocaleDateString()}</p>
                                <div className="card-actions">
                                    <Link to={`/editor/new?id=${resume.id}&template=${resume.templateId || 'modern'}`} className="action-btn edit">Edit</Link>
                                    <button onClick={() => handleDownload(resume.id, resume.fullName)} className="action-btn download">Download</button>
                                    <button onClick={() => handleDelete(resume.id)} className="action-btn delete">Delete</button>
                                </div>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default Dashboard;
