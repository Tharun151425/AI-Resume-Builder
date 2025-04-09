import { useContext, useState } from 'react';
import ResumeContext from '../../contexts/ResumeContext';
import ThemeContext from '../../contexts/ThemeContext';
import Section from '../ui/Section';
import Toast from '../ui/Toast';
import { Users, Plus, X, Edit, Sparkles } from 'lucide-react';

const ReferencesSection = () => {
  const { resumeData, setResumeData } = useContext(ResumeContext);
  const { darkMode } = useContext(ThemeContext);
  
  const [isAdding, setIsAdding] = useState(false);
  const [isEditing, setIsEditing] = useState(null);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [toastType, setToastType] = useState('success');
  const [enhancingId, setEnhancingId] = useState(null);
  
  const [formData, setFormData] = useState({
    name: '',
    title: '',
    company: '',
    email: '',
    phone: '',
    relationship: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleAddReference = () => {
    if (!formData.name || !formData.title) return;
    
    const newReference = {
      id: Date.now(),
      ...formData
    };
    
    setResumeData({
      ...resumeData,
      references: [...resumeData.references, newReference]
    });
    
    setFormData({
      name: '',
      title: '',
      company: '',
      email: '',
      phone: '',
      relationship: ''
    });
    
    setIsAdding(false);
    setToastMessage('Reference added successfully!');
    setToastType('success');
    setShowToast(true);
  };

  const handleEditReference = (id) => {
    const reference = resumeData.references.find(ref => ref.id === id);
    setFormData(reference);
    setIsEditing(id);
  };

  const handleUpdateReference = () => {
    const updatedReferences = resumeData.references.map(ref => 
      ref.id === isEditing ? { ...formData } : ref
    );
    
    setResumeData({
      ...resumeData,
      references: updatedReferences
    });
    
    setFormData({
      name: '',
      title: '',
      company: '',
      email: '',
      phone: '',
      relationship: ''
    });
    
    setIsEditing(null);
    setToastMessage('Reference updated successfully!');
    setToastType('success');
    setShowToast(true);
  };

  const handleDeleteReference = (id) => {
    const updatedReferences = resumeData.references.filter(ref => ref.id !== id);
    
    setResumeData({
      ...resumeData,
      references: updatedReferences
    });
    
    setToastMessage('Reference deleted successfully!');
    setToastType('success');
    setShowToast(true);
  };

  const enhanceReference = async (id) => {
    setEnhancingId(id);
    
    try {
      setTimeout(() => {
        const updatedReferences = resumeData.references.map(ref => {
          if (ref.id === id) {
            const enhancedRelationship = ref.relationship
              ? ref.relationship.replace(
                  "Worked together",
                  "Collaborated closely on multiple high-impact projects, demonstrating exceptional teamwork and professional growth"
                )
              : "Worked together for 2+ years, collaborating on critical projects that delivered significant business value. Maintained strong professional relationship through effective communication and mutual respect.";
              
            return { ...ref, relationship: enhancedRelationship };
          }
          return ref;
        });
        
        setResumeData({
          ...resumeData,
          references: updatedReferences
        });
        
        setEnhancingId(null);
        setToastMessage('Reference enhanced with AI!');
        setToastType('success');
        setShowToast(true);
      }, 1500);
    } catch (error) {
      setToastMessage('Error enhancing reference');
      setToastType('error');
      setShowToast(true);
      setEnhancingId(null);
    }
  };

  return (
    <Section title="References" icon={<Users size={20} />}>
      <div className="space-y-6">
        {resumeData.references.map(reference => (
          <div 
            key={reference.id} 
            className={`
              p-4 rounded-lg relative group
              ${darkMode ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-50 hover:bg-gray-100'}
              transition-colors
            `}
          >
            <div className="flex flex-col md:flex-row md:justify-between md:items-start">
              <div>
                <h3 className="font-bold text-lg">{reference.name}</h3>
                <p className="text-indigo-600 dark:text-indigo-400">
                  {reference.title} at {reference.company}
                </p>
              </div>
              <div className="flex gap-2 mt-2 md:mt-0">
                <button
                  onClick={() => enhanceReference(reference.id)}
                  className="btn btn-ghost btn-sm"
                  disabled={enhancingId === reference.id}
                >
                  <Sparkles size={16} />
                  {enhancingId === reference.id ? 'Enhancing...' : 'Enhance'}
                </button>
                <button
                  onClick={() => handleEditReference(reference.id)}
                  className="btn btn-ghost btn-sm"
                >
                  <Edit size={16} />
                </button>
                <button
                  onClick={() => handleDeleteReference(reference.id)}
                  className="btn btn-ghost btn-sm text-error"
                >
                  <X size={16} />
                </button>
              </div>
            </div>
            <div className="mt-2 space-y-1">
              <p className="text-sm">{reference.email}</p>
              <p className="text-sm">{reference.phone}</p>
              {reference.relationship && (
                <p className="mt-2 text-gray-600 dark:text-gray-300">
                  {reference.relationship}
                </p>
              )}
            </div>
          </div>
        ))}

        {(isAdding || isEditing) && (
          <div className={`card ${darkMode ? 'bg-gray-700' : 'bg-gray-50'} shadow-xl p-6`}>
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-bold">
                {isEditing ? 'Edit Reference' : 'Add Reference'}
              </h3>
              <button
                onClick={() => {
                  setIsAdding(false);
                  setIsEditing(null);
                  setFormData({
                    name: '',
                    title: '',
                    company: '',
                    email: '',
                    phone: '',
                    relationship: ''
                  });
                }}
                className="btn btn-ghost btn-sm"
              >
                <X size={16} />
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Reference Name"
                className="input input-bordered w-full"
              />
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="Job Title"
                className="input input-bordered w-full"
              />
              <input
                type="text"
                name="company"
                value={formData.company}
                onChange={handleChange}
                placeholder="Company"
                className="input input-bordered w-full"
              />
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Email Address"
                className="input input-bordered w-full"
              />
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Phone Number"
                className="input input-bordered w-full"
              />
              <div className="md:col-span-2">
                <textarea
                  name="relationship"
                  value={formData.relationship}
                  onChange={handleChange}
                  placeholder="Describe your professional relationship..."
                  className="textarea textarea-bordered w-full"
                  rows="3"
                />
              </div>
            </div>
            <div className="mt-4 flex justify-end gap-2">
              <button
                onClick={isEditing ? handleUpdateReference : handleAddReference}
                className="btn btn-primary"
              >
                {isEditing ? 'Update' : 'Add'} Reference
              </button>
            </div>
          </div>
        )}

        {!isAdding && !isEditing && (
          <button
            onClick={() => setIsAdding(true)}
            className="w-full py-3 border-2 border-dashed rounded-lg flex items-center justify-center gap-2 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors border-gray-300 dark:border-gray-600"
          >
            <Plus size={20} />
            <span>Add Reference</span>
          </button>
        )}

        {showToast && (
          <Toast
            message={toastMessage}
            type={toastType}
            onClose={() => setShowToast(false)}
          />
        )}
      </div>
    </Section>
  );
};

export default ReferencesSection;