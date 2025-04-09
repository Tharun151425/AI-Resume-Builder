import { useState, useEffect, useContext } from 'react';
import ThemeContext from '../../contexts/ThemeContext';

const NavigationDots = ({ sections, scrollToSection }) => {
  const [activeSection, setActiveSection] = useState(sections[0].id);
  const { darkMode } = useContext(ThemeContext);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 100;
      
      // Find which section is currently in view
      for (let i = sections.length - 1; i >= 0; i--) {
        const section = document.getElementById(sections[i].id);
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(sections[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [sections]);

  return (
    <div className="fixed right-6 top-1/2 transform -translate-y-1/2 z-40 hidden lg:block">
      <div className={`p-2 rounded-full ${darkMode ? 'bg-gray-800' : 'bg-white'} shadow-lg`}>
        <div className="flex flex-col items-center gap-4">
          {sections.map((section) => (
            <button
              key={section.id}
              onClick={() => scrollToSection(section.id)}
              className="group relative flex items-center"
              aria-label={`Navigate to ${section.label} section`}
            >
              <span 
                className={`
                  w-3 h-3 rounded-full transition-all duration-300
                  ${activeSection === section.id 
                    ? 'bg-indigo-500 scale-125' 
                    : `${darkMode ? 'bg-gray-600' : 'bg-gray-300'} hover:bg-indigo-300`
                  }
                `}
              ></span>
              <span 
                className={`
                  absolute right-full mr-2 px-2 py-1 rounded text-sm whitespace-nowrap
                  transition-all duration-300 opacity-0 group-hover:opacity-100
                  ${darkMode ? 'bg-gray-700 text-white' : 'bg-white text-gray-800'} shadow-md
                `}
              >
                {section.label}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default NavigationDots;