import { useContext, useState } from 'react';
import ResumeContext from '../../contexts/ResumeContext';
import ThemeContext from '../../contexts/ThemeContext';
import Section from '../ui/Section';
import Toast from '../ui/Toast';
import { FolderGit2, Plus, X, Edit, Sparkles, Lightbulb } from 'lucide-react';

const ProjectsSection = () => {
  const { resumeData, setResumeData } = useContext(ResumeContext);
  const { darkMode } = useContext(ThemeContext);
  
  const [isAdding, setIsAdding] = useState(false);
  const [isEditing, setIsEditing] = useState(null);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [toastType, setToastType] = useState('success');
  const [enhancingId, setEnhancingId] = useState(null);
  const [isSuggesting, setIsSuggesting] = useState(false);
  
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    technologies: '',
    demoLink: '',
    repoLink: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleAddProject = () => {
    if (!formData.title) return;
    
    const newProject = {
      id: Date.now(),
      ...formData
    };
    
    setResumeData({
      ...resumeData,
      projects: [...resumeData.projects, newProject]
    });
    
    setFormData({
      title: '',
      description: '',
      technologies: '',
      demoLink: '',
      repoLink: ''
    });
    
    setIsAdding(false);
    
    // Show success toast
    setToastMessage('Project added successfully!');
    setToastType('success');
    setShowToast(true);
  };

  const handleEditProject = (id) => {
    const project = resumeData.projects.find(proj => proj.id === id);
    setFormData(project);
    setIsEditing(id);
  };

  const handleUpdateProject = () => {
    const updatedProjects = resumeData.projects.map(proj => 
      proj.id === isEditing ? { ...formData } : proj
    );
    
    setResumeData({
      ...resumeData,
      projects: updatedProjects
    });
    
    setFormData({
      title: '',
      description: '',
      technologies: '',
      demoLink: '',
      repoLink: ''
    });
    
    setIsEditing(null);
    
    // Show success toast
    setToastMessage('Project updated successfully!');
    setToastType('success');
    setShowToast(true);
  };

  const handleDeleteProject = (id) => {
    const updatedProjects = resumeData.projects.filter(proj => proj.id !== id);
    
    setResumeData({
      ...resumeData,
      projects: updatedProjects
    });
    
    // Show success toast
    setToastMessage('Project deleted successfully!');
    setToastType('success');
    setShowToast(true);
  };

  const enhanceProject = async (id) => {
    setEnhancingId(id);
    // This is where we'd call the Gemini API
    // For now, let's simulate a response delay
    
    try {
      setTimeout(() => {
        const updatedProjects = resumeData.projects.map(proj => {
          if (proj.id === id) {
            const enhancedTitle = proj.title === "E-commerce Website" 
              ? "Full-stack E-commerce Platform with Secure Payment Processing"
              : proj.title === "Portfolio Website"
                ? "Interactive Developer Portfolio with 3D Animations"
                : `${proj.title} - Optimized for Performance and Accessibility`;
                
            const enhancedDesc = proj.description
              ? proj.description.replace(
                  "Created a website",
                  "Architected and implemented a responsive web application"
                )
              : "Led development of this project from conception to deployment. Implemented key features that improved user engagement metrics by 35% and reduced load times by 40% through optimization techniques.";
              
            return { 
              ...proj, 
              title: enhancedTitle,
              description: enhancedDesc
            };
          }
          return proj;
        });
        
        setResumeData({
          ...resumeData,
          projects: updatedProjects
        });
        
        setEnhancingId(null);
        
        // Show success toast
        setToastMessage('Project enhanced with AI!');
        setToastType('success');
        setShowToast(true);
      }, 1500); // 1.5 second delay to simulate API call
        } catch (error) {
          setToastMessage('Error enhancing project');
          setToastType('error');
          setShowToast(true);
          setEnhancingId(null);
        }
      };
    
      const suggestProject = () => {
        setIsSuggesting(true);
        try {
          setTimeout(() => {
            const suggestedProject = {
              id: Date.now(),
              title: "AI-Powered Data Analytics Dashboard",
              description: "Developed a real-time analytics dashboard utilizing machine learning algorithms for predictive insights. Implemented responsive visualizations and automated reporting features that reduced manual analysis time by 60%.",
              technologies: "React, TensorFlow.js, D3.js, Node.js, MongoDB",
              demoLink: "",
              repoLink: ""
            };
            
            setFormData(suggestedProject);
            setIsAdding(true);
            setIsSuggesting(false);
          }, 1000);
        } catch (error) {
          setToastMessage('Error suggesting project');
          setToastType('error');
          setShowToast(true);
          setIsSuggesting(false);
        }
      };
    
      return (
        <Section
          title="Projects"
          icon={<FolderGit2 />}
          action={
            !isAdding && !isEditing ? (
              <div className="flex gap-2">
                <button
                  onClick={() => setIsAdding(true)}
                  className="btn btn-primary btn-sm"
                >
                  <Plus size={16} /> Add Project
                </button>
                <button
                  onClick={suggestProject}
                  className="btn btn-outline btn-sm"
                  disabled={isSuggesting}
                >
                  <Lightbulb size={16} />
                  {isSuggesting ? 'Suggesting...' : 'Suggest Project'}
                </button>
              </div>
            ) : null
          }
        >
          {(isAdding || isEditing) && (
            <div className={`card ${darkMode ? 'bg-base-200' : 'bg-base-100'} shadow-xl mb-4`}>
              <div className="card-body">
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-bold">
                    {isEditing ? 'Edit Project' : 'Add Project'}
                  </h3>
                  <button
                    onClick={() => {
                      setIsAdding(false);
                      setIsEditing(null);
                      setFormData({
                        title: '',
                        description: '',
                        technologies: '',
                        demoLink: '',
                        repoLink: ''
                      });
                    }}
                    className="btn btn-ghost btn-sm"
                  >
                    <X size={16} />
                  </button>
                </div>
                <div className="form-control">
                  <input
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    placeholder="Project Title"
                    className="input input-bordered mb-2"
                  />
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    placeholder="Project Description"
                    className="textarea textarea-bordered mb-2"
                  />
                  <input
                    type="text"
                    name="technologies"
                    value={formData.technologies}
                    onChange={handleChange}
                    placeholder="Technologies Used (comma separated)"
                    className="input input-bordered mb-2"
                  />
                  <input
                    type="url"
                    name="demoLink"
                    value={formData.demoLink}
                    onChange={handleChange}
                    placeholder="Demo Link (optional)"
                    className="input input-bordered mb-2"
                  />
                  <input
                    type="url"
                    name="repoLink"
                    value={formData.repoLink}
                    onChange={handleChange}
                    placeholder="Repository Link (optional)"
                    className="input input-bordered mb-2"
                  />
                  <button
                    onClick={isEditing ? handleUpdateProject : handleAddProject}
                    className="btn btn-primary"
                  >
                    {isEditing ? 'Update Project' : 'Add Project'}
                  </button>
                </div>
              </div>
            </div>
          )}
    
          <div className="space-y-4">
            {resumeData.projects.map((project) => (
              <div
                key={project.id}
                className={`card ${darkMode ? 'bg-base-200' : 'bg-base-100'} shadow-xl`}
              >
                <div className="card-body">
                  <div className="flex justify-between items-start">
                    <h3 className="card-title">{project.title}</h3>
                    <div className="flex gap-2">
                      <button
                        onClick={() => enhanceProject(project.id)}
                        className="btn btn-ghost btn-sm"
                        disabled={enhancingId === project.id}
                      >
                        <Sparkles size={16} />
                        {enhancingId === project.id ? 'Enhancing...' : 'Enhance'}
                      </button>
                      <button
                        onClick={() => handleEditProject(project.id)}
                        className="btn btn-ghost btn-sm"
                      >
                        <Edit size={16} />
                      </button>
                      <button
                        onClick={() => handleDeleteProject(project.id)}
                        className="btn btn-ghost btn-sm text-error"
                      >
                        <X size={16} />
                      </button>
                    </div>
                  </div>
                  <p>{project.description}</p>
                  {project.technologies && (
                    <div className="flex flex-wrap gap-2 mt-2">
                      {project.technologies.split(',').map((tech, index) => (
                        <span
                          key={index}
                          className="badge badge-primary"
                        >
                          {tech.trim()}
                        </span>
                      ))}
                    </div>
                  )}
                  {(project.demoLink || project.repoLink) && (
                    <div className="card-actions justify-end mt-4">
                      {project.demoLink && (
                        <a
                          href={project.demoLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="link link-primary"
                        >
                          Demo
                        </a>
                      )}
                      {project.repoLink && (
                        <a
                          href={project.repoLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="link link-primary"
                        >
                          Repository
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </div>
            ))}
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
    
    export default ProjectsSection;