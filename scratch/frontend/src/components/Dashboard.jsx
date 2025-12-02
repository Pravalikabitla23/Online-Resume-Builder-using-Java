import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getAllResumes } from '../services/api';
import '../styles/Resume.css';

const Dashboard = () => {
    const [resumes, setResumes] = useState([]);

    useEffect(() => {
        const fetchResumes = async () => {
            try {
                const response = await getAllResumes();
                setResumes(response.data);
            } catch (error) {
                console.error('Error fetching resumes:', error);
            }
        };
        fetchResumes();
    }, []);

    return (
        <div className="dashboard-container">
            <div className="dashboard-header">
                <h2>My Resumes</h2>
                <Link to="/create" className="create-btn">Create New Resume</Link>
            </div>

            <div className="resumes-grid">
                {resumes.length === 0 ? (
                    <p>No resumes found. Create your first one!</p>
                ) : (
                    resumes.map((resume) => (
                        <div key={resume.id} className="resume-card">
                            <h3>{resume.fullName}</h3>
                            <p>{resume.email}</p>
                            <div className="card-actions">
                                <Link to={`/preview/${resume.id}`} className="view-btn">View / Download</Link>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default Dashboard;
