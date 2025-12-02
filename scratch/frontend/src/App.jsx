import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import ResumeForm from './components/ResumeForm';
import ResumePreview from './components/ResumePreview';
import './index.css';

import Dashboard from './components/Dashboard';

function App() {
  return (
    <Router>
      <div className="app-container">
        <nav className="navbar">
          <h1><Link to="/" style={{ textDecoration: 'none', color: 'inherit' }}>Online Resume Builder</Link></h1>
        </nav>
        <main>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/create" element={<ResumeForm />} />
            <Route path="/preview/:id" element={<ResumePreview />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
