import { createContext } from 'react';

const ResumeContext = createContext({
  resumeData: {},
  setResumeData: () => {}
});

export default ResumeContext;