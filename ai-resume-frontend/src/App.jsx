import { useState, useEffect } from 'react';
import LandingPage from './components/LandingPage';
import ResumeBuilder from './components/ResumeBuilder';
import ThemeContext from './contexts/ThemeContext';
import ResumeContext from './contexts/ResumeContext';
import './App.css';

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [showLanding, setShowLanding] = useState(true);
  const [resumeData, setResumeData] = useState({
    personalInfo: {
      name: '',
      email: '',
      phone: '',
      location: '',
      summary: ''
    },
    education: [],
    experience: [],
    skills: [],
    projects: [],
    references: []
  });

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const startBuilding = () => setShowLanding(false);

  return (
    <ThemeContext.Provider value={{ darkMode, setDarkMode }}>
      <ResumeContext.Provider value={{ resumeData, setResumeData }}>
        <div className={`min-h-screen transition-colors duration-500 ${darkMode ? 'bg-gray-900 text-white' : 'bg-gradient-to-br from-blue-50 to-indigo-50 text-gray-800'}`}>
          {showLanding ? (
            <LandingPage onGetStarted={startBuilding} />
          ) : (
            <ResumeBuilder />
          )}
        </div>
      </ResumeContext.Provider>
    </ThemeContext.Provider>
  );
}

export default App;