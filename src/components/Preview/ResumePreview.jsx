import React from 'react';
import { useResume } from '../../context/ResumeContext';
import styles from './ResumePreview.module.css';

const ResumePreview = () => {
    const { resumeData, selectedTemplate } = useResume();
    const { personalInfo } = resumeData;

    const templateClass = styles[selectedTemplate] || '';

    return (
        <div id="resume-preview" className={`${styles.page} ${templateClass}`}>
            <header className={styles.header}>
                <h1 className={styles.name}>{personalInfo.fullName || 'Your Name'}</h1>
                <div className={styles.contact}>
                    {personalInfo.email && <span>{personalInfo.email}</span>}
                    {personalInfo.phone && <span> • {personalInfo.phone}</span>}
                    {personalInfo.linkedin && <span> • {personalInfo.linkedin}</span>}
                    {personalInfo.portfolio && <span> • {personalInfo.portfolio}</span>}
                </div>
                {personalInfo.summary && <p className={styles.summary}>{personalInfo.summary}</p>}
            </header>

            <div className={styles.content}>
                {resumeData.experience.length > 0 && (
                    <section className={styles.section}>
                        <h3 className={styles.sectionTitle}>Experience</h3>
                        {resumeData.experience.map(job => (
                            <div key={job.id} className={styles.item}>
                                <div className={styles.itemHeader}>
                                    <span className={styles.itemTitle}>{job.position}</span>
                                    <span className={styles.itemDate}>{job.startDate} - {job.endDate}</span>
                                </div>
                                <div className={styles.itemSubtitle}>{job.company}</div>
                                <p className={styles.itemDescription}>{job.description}</p>
                            </div>
                        ))}
                    </section>
                )}

                {resumeData.education.length > 0 && (
                    <section className={styles.section}>
                        <h3 className={styles.sectionTitle}>Education</h3>
                        {resumeData.education.map(edu => (
                            <div key={edu.id} className={styles.item}>
                                <div className={styles.itemHeader}>
                                    <span className={styles.itemTitle}>{edu.school}</span>
                                    <span className={styles.itemDate}>{edu.graduationDate}</span>
                                </div>
                                <div className={styles.itemSubtitle}>{edu.degree}</div>
                                {edu.description && <p className={styles.itemDescription}>{edu.description}</p>}
                            </div>
                        ))}
                    </section>
                )}

                {resumeData.projects.length > 0 && (
                    <section className={styles.section}>
                        <h3 className={styles.sectionTitle}>Projects</h3>
                        {resumeData.projects.map(project => (
                            <div key={project.id} className={styles.item}>
                                <div className={styles.itemHeader}>
                                    <span className={styles.itemTitle}>{project.name}</span>
                                    {project.link && <span className={styles.itemLink}>{project.link}</span>}
                                </div>
                                {project.technologies && <div className={styles.itemTech}>Technologies: {project.technologies}</div>}
                                <p className={styles.itemDescription}>{project.description}</p>
                            </div>
                        ))}
                    </section>
                )}

                {resumeData.skills.length > 0 && (
                    <section className={styles.section}>
                        <h3 className={styles.sectionTitle}>Skills</h3>
                        <div className={styles.skillsList}>
                            {resumeData.skills.join(', ')}
                        </div>
                    </section>
                )}
            </div>

            <div className={styles.watermarkPlaceholder}>
                {/* Intentionally left empty of watermark as requested */}
            </div>
        </div>
    );
};

export default ResumePreview;
