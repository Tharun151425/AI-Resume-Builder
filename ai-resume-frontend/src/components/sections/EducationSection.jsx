import { useContext, useState } from 'react';
import ResumeContext from '../../contexts/ResumeContext';
import ThemeContext from '../../contexts/ThemeContext';
import Section from '../ui/Section';
import { GraduationCap, Plus, X, Edit } from 'lucide-react';

const EducationSection = () => {
  const { resumeData, setResumeData } = useContext(ResumeContext);
  const { darkMode } = useContext(ThemeContext);
  
  const [isAdding, setIsAdding] = useState(false);
  const [isEditing, setIsEditing] = useState(null);
  const [formData, setFormData] = useState({
    school: '',
    degree: '',
    fieldOfStudy: '',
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

  const handleAddEducation = () => {
    if (!formData.school || !formData.degree) return;
    
    const newEducation = {
      id: Date.now(),
      ...formData
    };
    
    setResumeData({
      ...resumeData,
      education: [...resumeData.education, newEducation]
    });
    
    setFormData({
      school: '',
      degree: '',
      fieldOfStudy: '',
      startDate: '',
      endDate: '',
      description: ''
    });
    
    setIsAdding(false);
  };

  const handleEditEducation = (id) => {
    const education = resumeData.education.find(edu => edu.id === id);
    setFormData(education);
    setIsEditing(id);
  };

  const handleUpdateEducation = () => {
    const updatedEducation = resumeData.education.map(edu => 
      edu.id === isEditing ? { ...formData } : edu
    );
    
    setResumeData({
      ...resumeData,
      education: updatedEducation
    });
    
    setFormData({
      school: '',
      degree: '',
      fieldOfStudy: '',
      startDate: '',
      endDate: '',
      description: ''
    });
    
    setIsEditing(null);
  };

  const handleDeleteEducation = (id) => {
    const updatedEducation = resumeData.education.filter(edu => edu.id !== id);
    
    setResumeData({
      ...resumeData,
      education: updatedEducation
    });
  };

  return (
    <Section id="education" title="Education" icon={<GraduationCap size={20} />}>
      <div className="space-y-6">
        {resumeData.education.map(edu => (
          <div 
            key={edu.id} 
            className={`
              p-4 rounded-lg relative group
              ${darkMode ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-50 hover:bg-gray-100'}
              transition-colors
            `}
          >
            <div className="flex flex-col md:flex-row md:justify-between md:items-start">
              <div>
                <h3 className="font-bold text-lg">{edu.school}</h3>
                <p className="text-indigo-600 dark:text-indigo-400">{edu.degree}{edu.fieldOfStudy ? `, ${edu.fieldOfStudy}` : ''}</p>
              </div>
              <div className="text-sm text-gray-500 dark:text-gray-400 mt-1 md:mt-0">
                {edu.startDate} - {edu.endDate || 'Present'}
              </div>
            </div>
            {edu.description && (
              <p className="mt-2 text-gray-600 dark:text-gray-300">{edu.description}</p>
            )}
            
            <div className="absolute top-2 right-2 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
              <button 
                onClick={() => handleEditEducation(edu.id)}
                className="p-1 rounded-full bg-blue-100 text-blue-600 hover:bg-blue-200 dark:bg-blue-900 dark:text-blue-300 hover:dark:bg-blue-800 transition-colors"
              >
                <Edit size={16} />
              </button>
              <button 
                onClick={() => handleDeleteEducation(edu.id)}
                className="p-1 rounded-full bg-red-100 text-red-600 hover:bg-red-200 dark:bg-red-900 dark:text-red-300 hover:dark:bg-red-800 transition-colors"
              >
                <X size={16} />
              </button>
            </div>
          </div>
        ))}

        {(isAdding || isEditing) ? (
          <div className={`p-4 rounded-lg ${darkMode ? 'bg-gray-700' : 'bg-gray-50'}`}>
            <h3 className="font-bold mb-4">{isEditing ? 'Edit Education' : 'Add Education'}</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">School/University</label>
                <input
                  type="text"
                  name="school"
                  value={formData.school}
                  onChange={handleChange}
                  placeholder="University name"
                  className="w-full px-3 py-2 rounded-md border focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 dark:bg-gray-600 dark:border-gray-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Degree</label>
                <input
                  type="text"
                  name="degree"
                  value={formData.degree}
                  onChange={handleChange}
                  placeholder="Bachelor's, Master's, etc."
                  className="w-full px-3 py-2 rounded-md border focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 dark:bg-gray-600 dark:border-gray-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Field of Study</label>
                <input
                  type="text"
                  name="fieldOfStudy"
                  value={formData.fieldOfStudy}
                  onChange={handleChange}
                  placeholder="Computer Science, Business, etc."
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
                  placeholder="Relevant coursework, achievements, etc."
                  className="w-full px-3 py-2 rounded-md border focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 dark:bg-gray-600 dark:border-gray-500"
                  rows="3"
                />
              </div>
            </div>
            <div className="mt-4 flex gap-2 justify-center">
              <button
                onClick={() => {
                  setFormData({
                    school: '',
                    degree: '',
                    fieldOfStudy: '',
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
                onClick={isEditing ? handleUpdateEducation : handleAddEducation}
                className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition-colors"
              >
                {isEditing ? 'Update' : 'Add'} Education
              </button>
            </div>
          </div>
        ) : (
          <button
            onClick={() => setIsAdding(true)}
            className="w-full py-3 border-2 border-dashed rounded-lg flex items-center justify-center gap-2 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors border-gray-300 dark:border-gray-600"
          >
            <Plus size={20} />
            <span>Add Education</span>
          </button>
        )}
      </div>
    </Section>
  );
};

export default EducationSection;