import React from 'react';
import { useResume } from '../../context/ResumeContext';
import styles from './Form.module.css'; // Shared form styles

const PersonalInfo = () => {
    const { resumeData, updatePersonalInfo } = useResume();
    const { personalInfo } = resumeData;

    const handleChange = (e) => {
        const { name, value } = e.target;
        updatePersonalInfo(name, value);
    };

    return (
        <div className={styles.section}>
            <h2 className={styles.title}>Personal Information</h2>
            <div className={styles.grid}>
                <div className={styles.inputGroup}>
                    <label className={styles.label}>Full Name</label>
                    <input
                        type="text"
                        name="fullName"
                        value={personalInfo.fullName}
                        onChange={handleChange}
                        className={styles.input}
                        placeholder="John Doe"
                    />
                </div>
                <div className={styles.inputGroup}>
                    <label className={styles.label}>Email</label>
                    <input
                        type="email"
                        name="email"
                        value={personalInfo.email}
                        onChange={handleChange}
                        className={styles.input}
                        placeholder="john@example.com"
                    />
                </div>
                <div className={styles.inputGroup}>
                    <label className={styles.label}>Phone</label>
                    <input
                        type="tel"
                        name="phone"
                        value={personalInfo.phone}
                        onChange={handleChange}
                        className={styles.input}
                        placeholder="+1 234 567 8900"
                    />
                </div>
                <div className={styles.inputGroup}>
                    <label className={styles.label}>LinkedIn URL</label>
                    <input
                        type="text"
                        name="linkedin"
                        value={personalInfo.linkedin}
                        onChange={handleChange}
                        className={styles.input}
                        placeholder="linkedin.com/in/johndoe"
                    />
                </div>
                <div className={styles.fullWidth}>
                    <label className={styles.label}>Professional Summary</label>
                    <textarea
                        name="summary"
                        value={personalInfo.summary}
                        onChange={handleChange}
                        className={styles.textarea}
                        placeholder="A brief summary of your professional background..."
                        rows="4"
                    />
                </div>
            </div>
        </div>
    );
};

export default PersonalInfo;
