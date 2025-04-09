import { useContext, useState } from 'react';
import ResumeContext from '../../contexts/ResumeContext';
import ThemeContext from '../../contexts/ThemeContext';
import Section from '../ui/Section';
import { Code, Plus, X, Sparkles } from 'lucide-react';

const SkillsSection = () => {
  const { resumeData, setResumeData } = useContext(ResumeContext);
  const { darkMode } = useContext(ThemeContext);
  
  const [newSkill, setNewSkill] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  
  const handleAddSkill = () => {
    if (!newSkill.trim()) return;
    
    if (!resumeData.skills.includes(newSkill)) {
      setResumeData({
        ...resumeData,
        skills: [...resumeData.skills, newSkill]
      });
    }
    
    setNewSkill('');
  };
  
  const handleRemoveSkill = (skill) => {
    setResumeData({
      ...resumeData,
      skills: resumeData.skills.filter(s => s !== skill)
    });
  };
  
  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleAddSkill();
    }
  };
  
  const generateSkillSuggestions = async () => {
    setIsGenerating(true);
    
    // This would call the Gemini API in a real implementation
    // Let's simulate a delay and response
    setTimeout(() => {
      const suggestedSkills = [
        'React', 'Next.js', 'TypeScript', 'Tailwind CSS', 
        'Node.js', 'GraphQL', 'Docker', 'CI/CD', 'Jest'
      ].filter(skill => !resumeData.skills.includes(skill));
      
      // Add a few random skills from the suggestions
      const numToAdd = Math.min(3, suggestedSkills.length);
      const skillsToAdd = [];
      
      for (let i = 0; i < numToAdd; i++) {
        const randomIndex = Math.floor(Math.random() * suggestedSkills.length);
        skillsToAdd.push(suggestedSkills[randomIndex]);
        suggestedSkills.splice(randomIndex, 1);
      }
      
      setResumeData({
        ...resumeData,
        skills: [...resumeData.skills, ...skillsToAdd]
      });
      
      setIsGenerating(false);
    }, 1500);
  };

  return (
    <Section id="skills" title="Skills" icon={<Code size={20} />}>
      <div className="space-y-6">
        <div className="flex flex-wrap gap-2">
          {resumeData.skills.map((skill, index) => (
            <div 
              key={index}
              className={`
                px-3 py-1 rounded-full flex items-center gap-1 group
                ${darkMode 
                  ? 'bg-gray-700 text-gray-200' 
                  : 'bg-gray-100 text-gray-800'}
              `}
            >
              <span>{skill}</span>
              <button
                onClick={() => handleRemoveSkill(skill)}
                className={`
                  p-1 rounded-full opacity-50 hover:opacity-100 transition-opacity
                  ${darkMode 
                    ? 'hover:bg-gray-600 text-gray-400 hover:text-white' 
                    : 'hover:bg-gray-200 text-gray-500 hover:text-red-500'}
                `}
              >
                <X size={12} />
              </button>
            </div>
          ))}
        </div>
        
        <div className="flex items-center gap-2">
          <div className="flex-1">
            <input
              type="text"
              value={newSkill}
              onChange={(e) => setNewSkill(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Add a skill (e.g. React, Project Management)"
              className={`
                w-full px-4 py-2 rounded-lg border transition-all
                focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500
                ${darkMode 
                  ? 'bg-gray-700 border-gray-600 text-white' 
                  : 'bg-white border-gray-300 text-gray-800'}
              `}
            />
          </div>
          <button
            onClick={handleAddSkill}
            className={`
              p-2 rounded-lg transition-colors flex items-center justify-center
              ${darkMode 
                ? 'bg-gray-700 hover:bg-gray-600 text-white' 
                : 'bg-gray-100 hover:bg-gray-200 text-gray-800'}
            `}
          >
            <Plus size={20} />
          </button>
          <button
            onClick={generateSkillSuggestions}
            disabled={isGenerating}
            className={`
              px-3 py-2 rounded-lg transition-colors flex items-center gap-2
              ${isGenerating
                ? 'bg-gray-400 text-gray-700 cursor-wait dark:bg-gray-700 dark:text-gray-400'
                : darkMode 
                  ? 'bg-indigo-700 hover:bg-indigo-600 text-white' 
                  : 'bg-indigo-100 hover:bg-indigo-200 text-indigo-700'}
            `}
          >
            {isGenerating ? (
              <>
                <div className="animate-spin h-4 w-4 border-2 border-current border-t-transparent rounded-full"></div>
                <span>Generating...</span>
              </>
            ) : (
              <>
                <Sparkles size={16} />
                <span>Suggest Skills</span>
              </>
            )}
          </button>
        </div>
        
        <div className={`text-sm mt-2 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
          Press Enter to add a skill or click the plus button
        </div>
      </div>
    </Section>
  );
};

export default SkillsSection;