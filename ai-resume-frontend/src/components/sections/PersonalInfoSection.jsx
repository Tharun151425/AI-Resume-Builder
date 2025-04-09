import { useContext } from 'react';
import ResumeContext from '../../contexts/ResumeContext';
import Section from '../ui/Section';
import { User } from 'lucide-react';

const PersonalInfoSection = () => {
  const { resumeData, setResumeData } = useContext(ResumeContext);
  
  const handleChange = (e) => {
    const { name, value } = e.target;
    setResumeData({
      ...resumeData,
      personalInfo: {
        ...resumeData.personalInfo,
        [name]: value
      }
    });
  };

  return (
    <Section id="personalInfo" title="Personal Information" icon={<User size={20} />}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium mb-1">Full Name</label>
          <input
            type="text"
            name="name"
            value={resumeData.personalInfo.name}
            onChange={handleChange}
            placeholder="Enter your full name"
            className="w-full px-4 py-2 rounded-lg border focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 dark:bg-gray-700 dark:border-gray-600 transition-all"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Email Address</label>
          <input
            type="email"
            name="email"
            value={resumeData.personalInfo.email}
            onChange={handleChange}
            placeholder="your.email@example.com"
            className="w-full px-4 py-2 rounded-lg border focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 dark:bg-gray-700 dark:border-gray-600 transition-all"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Phone Number</label>
          <input
            type="tel"
            name="phone"
            value={resumeData.personalInfo.phone}
            onChange={handleChange}
            placeholder="(123) 456-7890"
            className="w-full px-4 py-2 rounded-lg border focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 dark:bg-gray-700 dark:border-gray-600 transition-all"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Location</label>
          <input
            type="text"
            name="location"
            value={resumeData.personalInfo.location}
            onChange={handleChange}
            placeholder="City, State, Country"
            className="w-full px-4 py-2 rounded-lg border focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 dark:bg-gray-700 dark:border-gray-600 transition-all"
          />
        </div>
        <div className="md:col-span-2">
          <label className="block text-sm font-medium mb-1">Professional Summary</label>
          <textarea
            name="summary"
            value={resumeData.personalInfo.summary}
            onChange={handleChange}
            placeholder="Write a brief professional summary highlighting your expertise and career goals..."
            className="w-full px-4 py-2 rounded-lg border focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 dark:bg-gray-700 dark:border-gray-600 transition-all"
            rows="4"
          />
          <button
            className="mt-2 px-3 py-1 bg-indigo-100 text-indigo-700 dark:bg-indigo-900 dark:text-indigo-300 rounded-lg text-sm hover:bg-indigo-200 dark:hover:bg-indigo-800 transition-colors flex items-center gap-1"
            onClick={async () => {
              // This would actually call the Gemini API
              setTimeout(() => {
                setResumeData({
                  ...resumeData,
                  personalInfo: {
                    ...resumeData.personalInfo,
                    summary: resumeData.personalInfo.summary ? 
                      "Results-driven software developer with 5+ years of experience building responsive web applications. Specialized in React, Tailwind CSS, and modern JavaScript frameworks. Passionate about creating intuitive user experiences and implementing efficient backend solutions that scale. Seeking to leverage my technical expertise and collaborative approach in a senior developer role." :
                      "Please enter a basic summary to enhance"
                  }
                });
              }, 1000);
            }}
          >
            <span className="text-sm">Enhance with AI</span>
          </button>
        </div>
      </div>
    </Section>
  );
};

export default PersonalInfoSection;