import { useContext, useState } from 'react';
import ResumeContext from '../../contexts/ResumeContext';
import ThemeContext from '../../contexts/ThemeContext';
import Section from '../ui/Section';
import Toast from '../ui/Toast';
import { Briefcase, Plus, X, Edit, Sparkles } from 'lucide-react';

const ExperienceSection = () => {
  const { resumeData, setResumeData } = useContext(ResumeContext);
  const { darkMode } = useContext(ThemeContext);
  
  const [isAdding, setIsAdding] = useState(false);
  const [isEditing, setIsEditing] = useState(null);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [toastType, setToastType] = useState('success');
  const [enhancingId, setEnhancingId] = useState(null);
  
  const [formData, setFormData] = useState({
    company: '',
    title: '',
    location: '',
    startDate: '',
    endDate: '',
    description: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleAddExperience = () => {
    if (!formData.company || !formData.title) return;
    
    const newExperience = {
      id: Date.now(),
      ...formData
    };
    
    setResumeData({
      ...resumeData,
      experience: [...resumeData.experience, newExperience]
    });
    
    setFormData({
      company: '',
      title: '',
      location: '',
      startDate: '',
      endDate: '',
      description: ''
    });
    
    setIsAdding(false);
    
    // Show success toast
    setToastMessage('Experience added successfully!');
    setToastType('success');
    setShowToast(true);
  };

  const handleEditExperience = (id) => {
    const experience = resumeData.experience.find(exp => exp.id === id);
    setFormData(experience);
    setIsEditing(id);
  };

  const handleUpdateExperience = () => {
    const updatedExperience = resumeData.experience.map(exp => 
      exp.id === isEditing ? { ...formData } : exp
    );
    
    setResumeData({
      ...resumeData,
      experience: updatedExperience
    });
    
    setFormData({
      company: '',
      title: '',
      location: '',
      startDate: '',
      endDate: '',
      description: ''
    });
    
    setIsEditing(null);
    
    // Show success toast
    setToastMessage('Experience updated successfully!');
    setToastType('success');
    setShowToast(true);
  };

  const handleDeleteExperience = (id) => {
    const updatedExperience = resumeData.experience.filter(exp => exp.id !== id);
    
    setResumeData({
      ...resumeData,
      experience: updatedExperience
    });
    
    // Show success toast
    setToastMessage('Experience deleted successfully!');
    setToastType('success');
    setShowToast(true);
  };

  const enhanceDescription = async (id) => {
    setEnhancingId(id);
    // This is where we'd call the Gemini API
    // For now, let's simulate a response delay
    
    try {
      setTimeout(() => {
        const updatedExperience = resumeData.experience.map(exp => {
          if (exp.id === id) {
            const originalDesc = exp.description;
            const enhancedDesc = originalDesc 
              ? originalDesc.replace(
                  "Developed web applications",
                  "Architected and implemented responsive web applications that improved user engagement by 27% and reduced bounce rates by 15%"
                )
              : "Led cross-functional team of 5 developers to deliver mission-critical features on time and under budget. Implemented CI/CD pipeline that reduced deployment time by 40% and improved code quality through automated testing.";
              
            return { ...exp, description: enhancedDesc };
          }
          return exp;
        });
        
        setResumeData({
          ...resumeData,
          experience: updatedExperience
        });
        
        setEnhancingId(null);
        
        // Show success toast
        setToastMessage('Experience enhanced with AI!');
        setToastType('success');
        setShowToast(true);
      }, 1500);
    } catch (error) {
      setEnhancingId(null);
      setToastMessage('Failed to enhance description. Please try again.');
      setToastType('error');
      setShowToast(true);
    }
  };

  return (
    <Section id="experience" title="Work Experience" icon={<Briefcase size={20} />}>
      <div className="space-y-6">
        {resumeData.experience.map(exp => (
          <div 
            key={exp.id} 
            className={`
              p-4 rounded-lg relative group
              ${darkMode ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-50 hover:bg-gray-100'}
              transition-colors
            `}
          >
            <div className="flex flex-col md:flex-row md:justify-between md:items-start">
              <div>
                <h3 className="font-bold text-lg">{exp.title}</h3>
                <p className="text-indigo-600 dark:text-indigo-400">{exp.company}{exp.location ? ` • ${exp.location}` : ''}</p>
              </div>
              <div className="text-sm text-gray-500 dark:text-gray-400 mt-1 md:mt-0">
                {exp.startDate} - {exp.endDate || 'Present'}
              </div>
            </div>
            {exp.description && (
              <p className="mt-2 text-gray-600 dark:text-gray-300">{exp.description}</p>
            )}
            
            <div className="absolute top-2 right-2 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
              <button 
                onClick={() => enhanceDescription(exp.id)}
                disabled={enhancingId === exp.id}
                className={`
                  p-1 rounded-full transition-colors
                  ${enhancingId === exp.id 
                    ? 'bg-indigo-200 text-indigo-600 dark:bg-indigo-800 dark:text-indigo-300 cursor-wait' 
                    : 'bg-indigo-100 text-indigo-600 hover:bg-indigo-200 dark:bg-indigo-900 dark:text-indigo-300 hover:dark:bg-indigo-800'}
                `}
              >
                {enhancingId === exp.id ? (
                  <div className="animate-spin h-4 w-4 border-2 border-indigo-600 border-t-transparent rounded-full"></div>
                ) : (
                  <Sparkles size={16} />
                )}
              </button>
              <button 
                onClick={() => handleEditExperience(exp.id)}
                className="p-1 rounded-full bg-blue-100 text-blue-600 hover:bg-blue-200 dark:bg-blue-900 dark:text-blue-300 hover:dark:bg-blue-800 transition-colors"
              >
                <Edit size={16} />
              </button>
              <button 
                onClick={() => handleDeleteExperience(exp.id)}
                className="p-1 rounded-full bg-red-100 text-red-600 hover:bg-red-200 dark:bg-red-900 dark:text-red-300 hover:dark:bg-red-800 transition-colors"
              >
                <X size={16} />
              </button>
            </div>
          </div>
        ))}

        {(isAdding || isEditing) ? (
          <div className={`p-4 rounded-lg ${darkMode ? 'bg-gray-700' : 'bg-gray-50'}`}>
            <h3 className="font-bold mb-4">{isEditing ? 'Edit Experience' : 'Add Experience'}</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Job Title</label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  placeholder="Software Engineer, Project Manager, etc."
                  className="w-full px-3 py-2 rounded-md border focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 dark:bg-gray-600 dark:border-gray-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Company</label>
                <input
                  type="text"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  placeholder="Company name"
                  className="w-full px-3 py-2 rounded-md border focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 dark:bg-gray-600 dark:border-gray-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Location</label>
                <input
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  placeholder="City, Country or Remote"
                  className="w-full px-3 py-2 rounded-md border focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 dark:bg-gray-600 dark:border-gray-500"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-sm font-medium mb-1">Start Date</label>
                  <input
                    type="text"
                    name="startDate"
                    value={formData.startDate}
                    onChange={handleChange}
                    placeholder="MM/YYYY"
                    className="w-full px-3 py-2 rounded-md border focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 dark:bg-gray-600 dark:border-gray-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">End Date</label>
                  <input
                    type="text"
                    name="endDate"
                    value={formData.endDate}
                    onChange={handleChange}
                    placeholder="MM/YYYY or Present"
                    className="w-full px-3 py-2 rounded-md border focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 dark:bg-gray-600 dark:border-gray-500"
                  />
                </div>
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium mb-1">Description</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Describe your key responsibilities, achievements, and technologies used..."
                  className="w-full px-3 py-2 rounded-md border focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 dark:bg-gray-600 dark:border-gray-500"
                  rows="4"
                />
              </div>
            </div>
            <div className="mt-4 flex gap-2 justify-center">
              <button
                onClick={() => {
                  setFormData({
                    company: '',
                    title: '',
                    location: '',
                    startDate: '',
                    endDate: '',
                    description: ''
                  });
                  setIsAdding(false);
                  setIsEditing(null);
                }}
                className="px-4 py-2 bg-gray-300 text-gray-800 rounded-md hover:bg-gray-400 dark:bg-gray-600 dark:text-gray-200 dark:hover:bg-gray-500 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={isEditing ? handleUpdateExperience : handleAddExperience}
                className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition-colors"
              >
                {isEditing ? 'Update' : 'Add'} Experience
              </button>
            </div>
          </div>
        ) : (
          <button
            onClick={() => setIsAdding(true)}
            className="w-full py-3 border-2 border-dashed rounded-lg flex items-center justify-center gap-2 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors border-gray-300 dark:border-gray-600"
          >
            <Plus size={20} />
            <span>Add Experience</span>
          </button>
        )}
      </div>
      
      {showToast && (
        <Toast 
          message={toastMessage} 
          type={toastType} 
          onClose={() => setShowToast(false)}
        />
      )}
    </Section>
  );
};

export default ExperienceSection;