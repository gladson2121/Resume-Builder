import React, { useState } from 'react';
import PersonalInfo from '../components/Editor/PersonalInfo';
import Experience from '../components/Editor/Experience';
import Education from '../components/Editor/Education';
import Skills from '../components/Editor/Skills';
import Projects from '../components/Editor/Projects';
import ATSChecker from '../components/ATS/ATSChecker';
import ResumeParser from '../components/Import/ResumeParser';
import ResumePreview from '../components/Preview/ResumePreview';
import { exportToPDF, exportToDOCX, exportToJSON } from '../utils/exporter';
import { useResume } from '../context/ResumeContext';
import styles from './Editor.module.css';

const Editor = () => {
    const [activeSection, setActiveSection] = useState('personal');
    const { resumeData, selectedTemplate, setSelectedTemplate } = useResume();

    const handleExportPDF = () => {
        exportToPDF('resume-preview', 'MyResume.pdf');
    };

    const handleExportDOCX = () => {
        exportToDOCX(resumeData, 'MyResume.docx');
    };

    const handleExportJSON = () => {
        exportToJSON(resumeData, 'MyResume_Backup.json');
    };

    return (
        <div className={styles.editorContainer}>
            <aside className={styles.sidebar}>
                <div className={styles.templateSelector}>
                    <label className={styles.selectorLabel}>Template</label>
                    <select
                        value={selectedTemplate}
                        onChange={(e) => setSelectedTemplate(e.target.value)}
                        className={styles.select}
                    >
                        <option value="modern">Modern</option>
                        <option value="classic">Classic</option>
                        <option value="minimal">Minimal</option>
                    </select>
                </div>
                <button
                    className={`${styles.navItem} ${activeSection === 'personal' ? styles.active : ''}`}
                    onClick={() => setActiveSection('personal')}
                >
                    Personal Info
                </button>
                <button
                    className={`${styles.navItem} ${activeSection === 'experience' ? styles.active : ''}`}
                    onClick={() => setActiveSection('experience')}
                >
                    Experience
                </button>
                <button
                    className={`${styles.navItem} ${activeSection === 'education' ? styles.active : ''}`}
                    onClick={() => setActiveSection('education')}
                >
                    Education
                </button>
                <button
                    className={`${styles.navItem} ${activeSection === 'skills' ? styles.active : ''}`}
                    onClick={() => setActiveSection('skills')}
                >
                    Skills
                </button>
                <button
                    className={`${styles.navItem} ${activeSection === 'projects' ? styles.active : ''}`}
                    onClick={() => setActiveSection('projects')}
                >
                    Projects
                </button>
                <button
                    className={`${styles.navItem} ${activeSection === 'ats' ? styles.active : ''}`}
                    onClick={() => setActiveSection('ats')}
                >
                    ATS Check
                </button>

                <div className={styles.exportSection}>
                    <ResumeParser />
                    <button onClick={handleExportPDF} className={styles.exportButton}>Download PDF</button>
                    <button onClick={handleExportDOCX} className={styles.exportButton}>Download Word</button>
                    <button onClick={handleExportJSON} className={styles.exportButton} style={{ marginTop: '0.5rem', backgroundColor: '#64748b' }}>Save Backup (JSON)</button>
                </div>
            </aside>

            <div className={styles.formArea}>
                {activeSection === 'personal' && <PersonalInfo />}
                {activeSection === 'experience' && <Experience />}
                {activeSection === 'education' && <Education />}
                {activeSection === 'skills' && <Skills />}
                {activeSection === 'projects' && <Projects />}
                {activeSection === 'ats' && <ATSChecker />}
            </div>

            <div className={styles.previewArea}>
                <ResumePreview />
            </div>
        </div>
    );
};

export default Editor;
