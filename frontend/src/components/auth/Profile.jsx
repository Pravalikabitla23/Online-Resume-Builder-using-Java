import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import '../../styles/Auth.css'; // Reusing auth styles for simplicity

const Profile = () => {
    const { user: authUser, updateUser } = useAuth();
    const [user, setUser] = useState({ fullName: '', email: '' });

    useEffect(() => {
        if (authUser) {
            setUser(authUser);
        }
    }, [authUser]);

    const handleChange = (e) => {
        setUser({ ...user, [e.target.name]: e.target.value });
    };

    const handleSave = () => {
        updateUser(user);
        alert('Profile updated!');
    };

    return (
        <div className="auth-container">
            <div className="auth-card">
                <h2>Profile Settings</h2>
                <div className="auth-form">
                    <div className="form-group">
                        <label>Full Name</label>
                        <input
                            type="text"
                            name="fullName"
                            value={user.fullName}
                            onChange={handleChange}
                        />
                    </div>
                    <div className="form-group">
                        <label>Email</label>
                        <input
                            type="email"
                            name="email"
                            value={user.email}
                            onChange={handleChange}
                            disabled
                        />
                    </div>
                    <button onClick={handleSave} className="auth-btn">Save Changes</button>
                </div>
            </div>
        </div>
    );
};

export default Profile;
