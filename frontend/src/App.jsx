import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/common/Navbar';
import TemplateGallery from './components/dashboard/TemplateGallery';
import EditorLayout from './components/editor/EditorLayout';
import Dashboard from './components/Dashboard';
import Login from './components/auth/Login';
import Signup from './components/auth/Signup';
import Profile from './components/auth/Profile';
import './index.css';
import { useAuth } from './context/AuthContext';

const Home = () => {
  const { user, loading } = useAuth();
  if (loading) return <div className="loading-screen">Loading...</div>;
  return user ? <TemplateGallery /> : <Navigate to="/login" replace />;
};

function App() {
  return (
    <Router>
      <div className="app-container">
        <Navbar />
        <main style={{ padding: 0, maxWidth: '100%' }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/editor/new" element={<EditorLayout />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/profile" element={<Profile />} />
            {/* Fallback for old routes */}
            <Route path="/create" element={<EditorLayout />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
