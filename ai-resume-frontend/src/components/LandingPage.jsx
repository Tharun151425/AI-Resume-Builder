import { useContext } from 'react';
import ThemeContext from '../contexts/ThemeContext';
import { motion } from 'framer-motion';
import { ArrowRight, FileText, Cpu, Download, Moon, Sun } from 'lucide-react';

const Feature = ({ icon, title, description }) => {
  const { darkMode } = useContext(ThemeContext);
  return (
    <motion.div 
      className={`p-6 rounded-xl ${darkMode ? 'bg-gray-800 hover:bg-gray-700' : 'bg-white hover:bg-gray-50'} shadow-lg transition-all`}
      whileHover={{ y: -5, transition: { duration: 0.2 } }}
    >
      <div className="mb-4 p-3 rounded-full w-fit bg-indigo-100 text-indigo-600 dark:bg-indigo-900 dark:text-indigo-300">
        {icon}
      </div>
      <h3 className="text-xl font-bold mb-2">{title}</h3>
      <p className={`${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
        {description}
      </p>
    </motion.div>
  );
};

const LandingPage = ({ onGetStarted }) => {
  const { darkMode, setDarkMode } = useContext(ThemeContext);

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-opacity-80 dark:bg-opacity-80 bg-white dark:bg-gray-800 shadow-sm">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-indigo-500 to-purple-600 bg-clip-text text-transparent">
            AI Resume Builder
          </h1>
          <button 
            onClick={() => setDarkMode(!darkMode)} 
            className={`p-2 rounded-full ${darkMode ? 'bg-gray-700 text-yellow-300' : 'bg-blue-100 text-indigo-700'} transition-colors`}
          >
            {darkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16 md:py-24 flex flex-col md:flex-row items-center">
        <motion.div 
          className="md:w-1/2 mb-10 md:mb-0"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
            Create a <span className="bg-gradient-to-r from-indigo-500 to-purple-600 bg-clip-text text-transparent">professional resume</span> in minutes with AI
          </h2>
          <p className={`text-lg mb-8 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
            Leverage AI to enhance your resume content, get personalized suggestions, and create a polished document that stands out to employers.
          </p>
          <motion.button
            onClick={onGetStarted}
            className="group px-6 py-3 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-medium rounded-full shadow-lg shadow-indigo-500/30 transition-all flex items-center gap-2"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Start Building 
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </motion.button>
        </motion.div>
        <motion.div 
          className="md:w-1/2 flex justify-center"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <div className={`relative w-full max-w-md aspect-[3/4] rounded-2xl shadow-xl overflow-hidden ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
            <div className="absolute top-6 left-6 right-6 h-24 rounded-lg bg-gradient-to-r from-indigo-500 to-purple-600"></div>
            <div className={`absolute top-16 left-6 w-16 h-16 rounded-full ${darkMode ? 'bg-gray-700' : 'bg-gray-100'}`}></div>
            <div className={`absolute top-36 left-6 right-6 h-8 rounded-md ${darkMode ? 'bg-gray-700' : 'bg-gray-100'}`}></div>
            <div className={`absolute top-48 left-6 right-32 h-4 rounded-md ${darkMode ? 'bg-gray-700' : 'bg-gray-100'}`}></div>
            <div className={`absolute top-56 left-6 right-6 h-24 rounded-md ${darkMode ? 'bg-gray-700' : 'bg-gray-100'}`}></div>
            <div className={`absolute top-86 left-6 right-6 h-12 rounded-md ${darkMode ? 'bg-gray-700' : 'bg-gray-100'}`}></div>
            <div className={`absolute bottom-6 left-6 right-6 h-16 rounded-md ${darkMode ? 'bg-gray-700' : 'bg-gray-100'}`}></div>
          </div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center mb-12">How AI Enhances Your Resume</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <Feature 
            icon={<FileText size={24} />}
            title="AI Content Enhancement"
            description="Transform basic descriptions into powerful, professional statements that highlight your unique value."
          />
          <Feature 
            icon={<Cpu size={24} />}
            title="Smart Suggestions"
            description="Get personalized project ideas and skill recommendations based on your career goals and industry."
          />
          <Feature 
            icon={<Download size={24} />}
            title="Professional Templates"
            description="Export your resume in multiple formats with industry-specific templates optimized for ATS systems."
          />
        </div>
      </section>

      {/* CTA Section */}
      <section className={`py-16 ${darkMode ? 'bg-gray-800' : 'bg-indigo-50'}`}>
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6">Ready to build your standout resume?</h2>
          <motion.button
            onClick={onGetStarted}
            className="px-8 py-4 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-medium rounded-full shadow-lg shadow-indigo-500/30 transition-all"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Get Started Now
          </motion.button>
        </div>
      </section>

      {/* Footer */}
      <footer className={`py-8 ${darkMode ? 'bg-gray-900 text-gray-400' : 'bg-white text-gray-600'}`}>
        <div className="container mx-auto px-4 text-center">
          <p>&copy; {new Date().getFullYear()} AI Resume Builder. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;