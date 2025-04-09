import { useContext, useRef } from 'react';
import ResumeContext from '../../contexts/ResumeContext';
import ThemeContext from '../../contexts/ThemeContext';
import Section from '../ui/Section';
import { Eye, Download, Printer, Share2 } from 'lucide-react';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';

const PreviewSection = () => {
  const { resumeData } = useContext(ResumeContext);
  const { darkMode } = useContext(ThemeContext);
  const resumeRef = useRef(null);

  const downloadAsPDF = async () => {
    const element = resumeRef.current;
    const canvas = await html2canvas(element, {
      scale: 2,
      backgroundColor: '#ffffff',
    });
    
    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF('p', 'mm', 'a4');
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = pdf.internal.pageSize.getHeight();
    
    pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
    pdf.save(`${resumeData.personalInfo.name || 'resume'}.pdf`);
  };

  const printResume = () => {
    window.print();
  };

  const shareResume = async () => {
    try {
      const element = resumeRef.current;
      const canvas = await html2canvas(element);
      const blob = await new Promise(resolve => canvas.toBlob(resolve));
      
      if (navigator.share) {
        await navigator.share({
          files: [new File([blob], 'resume.png', { type: 'image/png' })],
          title: 'My Resume',
          text: 'Check out my resume!'
        });
      }
    } catch (error) {
      console.error('Error sharing:', error);
    }
  };

  return (
    <Section title="Preview & Download" icon={<Eye size={20} />}>
      <div className="space-y-6">
        {/* Actions */}
        <div className="flex flex-wrap gap-4 justify-center mb-8">
          <button
            onClick={downloadAsPDF}
            className="btn btn-primary gap-2"
          >
            <Download size={16} />
            Download PDF
          </button>
          <button
            onClick={printResume}
            className="btn btn-outline gap-2"
          >
            <Printer size={16} />
            Print
          </button>
          <button
            onClick={shareResume}
            className="btn btn-outline gap-2"
          >
            <Share2 size={16} />
            Share
          </button>
        </div>

        {/* Resume Preview */}
        <div 
          ref={resumeRef}
          className={`
            max-w-4xl mx-auto p-8 rounded-lg shadow-xl
            ${darkMode ? 'bg-gray-800' : 'bg-white'}
          `}
        >
          {/* Personal Info */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold mb-2">{resumeData.personalInfo.name}</h1>
            <div className="text-gray-600 dark:text-gray-400 space-x-4">
              <span>{resumeData.personalInfo.email}</span>
              <span>•</span>
              <span>{resumeData.personalInfo.phone}</span>
              <span>•</span>
              <span>{resumeData.personalInfo.location}</span>
            </div>
            {resumeData.personalInfo.summary && (
              <p className="mt-4 text-gray-700 dark:text-gray-300">
                {resumeData.personalInfo.summary}
              </p>
            )}
          </div>

          {/* Experience */}
          {resumeData.experience.length > 0 && (
            <div className="mb-8">
              <h2 className="text-xl font-bold mb-4 pb-2 border-b">Experience</h2>
              <div className="space-y-6">
                {resumeData.experience.map(exp => (
                  <div key={exp.id}>
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-bold">{exp.title}</h3>
                        <p className="text-gray-600 dark:text-gray-400">
                          {exp.company} • {exp.location}
                        </p>
                      </div>
                      <p className="text-gray-600 dark:text-gray-400">
                        {exp.startDate} - {exp.endDate || 'Present'}
                      </p>
                    </div>
                    <p className="mt-2 text-gray-700 dark:text-gray-300">
                      {exp.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Education */}
          {resumeData.education.length > 0 && (
            <div className="mb-8">
              <h2 className="text-xl font-bold mb-4 pb-2 border-b">Education</h2>
              <div className="space-y-6">
                {resumeData.education.map(edu => (
                  <div key={edu.id}>
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-bold">{edu.school}</h3>
                        <p className="text-gray-600 dark:text-gray-400">
                          {edu.degree}{edu.fieldOfStudy ? `, ${edu.fieldOfStudy}` : ''}
                        </p>
                      </div>
                      <p className="text-gray-600 dark:text-gray-400">
                        {edu.startDate} - {edu.endDate || 'Present'}
                      </p>
                    </div>
                    {edu.description && (
                      <p className="mt-2 text-gray-700 dark:text-gray-300">
                        {edu.description}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Skills */}
          {resumeData.skills.length > 0 && (
            <div className="mb-8">
              <h2 className="text-xl font-bold mb-4 pb-2 border-b">Skills</h2>
              <div className="flex flex-wrap gap-2">
                {resumeData.skills.map((skill, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 rounded-full bg-gray-100 dark:bg-gray-700"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Projects */}
          {resumeData.projects.length > 0 && (
            <div className="mb-8">
              <h2 className="text-xl font-bold mb-4 pb-2 border-b">Projects</h2>
              <div className="space-y-6">
                {resumeData.projects.map(project => (
                  <div key={project.id}>
                    <h3 className="font-bold">{project.title}</h3>
                    <p className="text-gray-700 dark:text-gray-300 mt-2">
                      {project.description}
                    </p>
                    {project.technologies && (
                      <div className="flex flex-wrap gap-2 mt-2">
                        {project.technologies.split(',').map((tech, index) => (
                          <span
                            key={index}
                            className="text-sm text-gray-600 dark:text-gray-400"
                          >
                            {tech.trim()}
                          </span>
                        ))}
                      </div>
                    )}
                    {(project.demoLink || project.repoLink) && (
                      <div className="mt-2 space-x-4">
                        {project.demoLink && (
                          <a href={project.demoLink} className="text-indigo-600 dark:text-indigo-400 hover:underline" target="_blank" rel="noopener noreferrer">
                            Demo
                          </a>
                        )}
                        {project.repoLink && (
                          <a href={project.repoLink} className="text-indigo-600 dark:text-indigo-400 hover:underline" target="_blank" rel="noopener noreferrer">
                            Repository
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* References */}
          {resumeData.references.length > 0 && (
            <div>
              <h2 className="text-xl font-bold mb-4 pb-2 border-b">References</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {resumeData.references.map(ref => (
                  <div key={ref.id}>
                    <h3 className="font-bold">{ref.name}</h3>
                    <p className="text-gray-600 dark:text-gray-400">
                      {ref.title} at {ref.company}
                    </p>
                    <p className="text-gray-600 dark:text-gray-400">
                      {ref.email} • {ref.phone}
                    </p>
                    {ref.relationship && (
                      <p className="mt-2 text-gray-700 dark:text-gray-300">
                        {ref.relationship}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </Section>
  );
};

export default PreviewSection;