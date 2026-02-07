import { createContext, useState, useContext, useEffect } from 'react';

const ResumeContext = createContext();

export const useResume = () => useContext(ResumeContext);

export const ResumeProvider = ({ children }) => {
  const [resumeData, setResumeData] = useState({
    personalInfo: {
      fullName: '',
      email: '',
      phone: '',
      linkedin: '',
      portfolio: '',
      summary: ''
    },
    experience: [],
    education: [],
    skills: [],
    projects: []
  });

  const [selectedTemplate, setSelectedTemplate] = useState('modern');
  const [themeColor, setThemeColor] = useState('#6366f1'); // Default primary color

  // Load from local storage (mock for now, or real implementation)
  useEffect(() => {
    const saved = localStorage.getItem('resumeData');
    if (saved) {
      try {
        setResumeData(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to load resume data", e);
      }
    }
  }, []);

  // Save to local storage on change
  useEffect(() => {
    localStorage.setItem('resumeData', JSON.stringify(resumeData));
  }, [resumeData]);

  const updateSection = (section, data) => {
    setResumeData(prev => ({ ...prev, [section]: data }));
  };

  const updatePersonalInfo = (field, value) => {
    setResumeData(prev => ({
      ...prev,
      personalInfo: { ...prev.personalInfo, [field]: value }
    }));
  };

  const addArrayItem = (section, item) => {
      setResumeData(prev => ({
          ...prev,
          [section]: [...prev[section], item]
      }));
  };

  const removeArrayItem = (section, index) => {
      setResumeData(prev => ({
          ...prev,
          [section]: prev[section].filter((_, i) => i !== index)
      }));
  };
  
  const updateArrayItem = (section, index, item) => {
      setResumeData(prev => {
          const newArray = [...prev[section]];
          newArray[index] = item;
          return { ...prev, [section]: newArray };
      });
  };

  return (
    <ResumeContext.Provider value={{
      resumeData,
      setResumeData,
      selectedTemplate,
      setSelectedTemplate,
      themeColor,
      setThemeColor,
      updateSection,
      updatePersonalInfo,
      addArrayItem,
      removeArrayItem,
      updateArrayItem
    }}>
      {children}
    </ResumeContext.Provider>
  );
};
