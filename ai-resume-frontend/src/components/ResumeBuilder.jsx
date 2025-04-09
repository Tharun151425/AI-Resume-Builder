import { useContext, useRef } from 'react';
import ThemeContext from '../contexts/ThemeContext';
import ResumeContext from '../contexts/ResumeContext';
import PersonalInfoSection from './sections/PersonalInfoSection';
import EducationSection from './sections/EducationSection';
import ExperienceSection from './sections/ExperienceSection';
import SkillsSection from './sections/SkillsSection';
import ProjectsSection from './sections/ProjectsSection';
import ReferencesSection from './sections/ReferencesSection';
import PreviewSection from './sections/PreviewSection';
import NavigationDots from './ui/NavigationDots';
import { Moon, Sun } from 'lucide-react';

const ResumeBuilder = () => {
  const { darkMode, setDarkMode } = useContext(ThemeContext);
  const { resumeData } = useContext(ResumeContext);
  
  const sectionRefs = {
    personalInfo: useRef(null),
    education: useRef(null),
    experience: useRef(null),
    skills: useRef(null),
    projects: useRef(null),
    references: useRef(null),
    preview: useRef(null)
  };

  const scrollToSection = (section) => {
    sectionRefs[section].current.scrollIntoView({ 
      behavior: 'smooth',
      block: 'start'
    });
  };

  const sections = [
    { id: 'personalInfo', label: 'Personal Info' },
    { id: 'education', label: 'Education' },
    { id: 'experience', label: 'Experience' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'references', label: 'References' },
    { id: 'preview', label: 'Preview' }
  ];

  return (
    <div className="min-h-screen relative">
      {/* Header */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-opacity-90 dark:bg-opacity-90 bg-white dark:bg-gray-800 shadow-sm">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-indigo-500 to-purple-600 bg-clip-text text-transparent">
            AI Resume Builder
          </h1>
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setDarkMode(!darkMode)} 
              className={`p-2 rounded-full ${darkMode ? 'bg-gray-700 text-yellow-300' : 'bg-blue-100 text-indigo-700'} transition-colors`}
            >
              {darkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
          </div>
        </div>
      </header>

      {/* Navigation Dots */}
      <NavigationDots sections={sections} scrollToSection={scrollToSection} />

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8 max-w-5xl">
        <div ref={sectionRefs.personalInfo}>
          <PersonalInfoSection />
        </div>
        
        <div ref={sectionRefs.education}>
          <EducationSection />
        </div>
        
        <div ref={sectionRefs.experience}>
          <ExperienceSection />
        </div>
        
        <div ref={sectionRefs.skills}>
          <SkillsSection />
        </div>
        
        <div ref={sectionRefs.projects}>
          <ProjectsSection />
        </div>
        
        <div ref={sectionRefs.references}>
          <ReferencesSection />
        </div>
        
        <div ref={sectionRefs.preview}>
          <PreviewSection />
        </div>
      </main>
    </div>
  );
};

export default ResumeBuilder;