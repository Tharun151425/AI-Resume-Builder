import { useContext } from 'react';
import ThemeContext from '../../contexts/ThemeContext';
import { motion } from 'framer-motion';

const Section = ({ id, title, children, icon }) => {
  const { darkMode } = useContext(ThemeContext);
  
  return (
    <motion.section
      id={id}
      className="mb-16"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true, margin: "-100px" }}
    >
      <div className="flex items-center gap-3 mb-6">
        {icon && (
          <div className={`p-2 rounded-full ${darkMode ? 'bg-indigo-900 text-indigo-300' : 'bg-indigo-100 text-indigo-600'}`}>
            {icon}
          </div>
        )}
        <h2 className="text-2xl font-bold">{title}</h2>
      </div>
      <div 
        className={`
          p-6 rounded-xl shadow-lg backdrop-blur-sm transition-all
          ${darkMode ? 'bg-gray-800/80' : 'bg-white/90'}
        `}
      >
        {children}
      </div>
    </motion.section>
  );
};

export default Section;