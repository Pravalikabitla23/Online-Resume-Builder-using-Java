import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';

const Navbar = () => {
    const navigate = useNavigate();
    const { user, logout } = useAuth();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav className="navbar">
            <h1>
                <Link to="/">
                    <span style={{ fontSize: '1.5rem' }}>📄</span>
                    Resume Builder <span style={{ fontSize: '0.8rem', opacity: 0.8, marginLeft: '5px' }}>v2.0</span>
                </Link>
            </h1>
            <div className="nav-links">
                <Link to="/">Templates</Link>
                {user && <Link to="/dashboard">My Resumes</Link>}
                {user ? (
                    <button onClick={handleLogout} className="btn btn-outline" style={{ padding: '0.4rem 1rem', fontSize: '0.9rem', cursor: 'pointer' }}>Log Out</button>
                ) : (
                    <Link to="/login" className="btn btn-outline" style={{ padding: '0.4rem 1rem', fontSize: '0.9rem' }}>Log In</Link>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
