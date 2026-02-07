import React from 'react';
import { useResume } from '../../context/ResumeContext';
import styles from './Form.module.css';
import { FaPlus, FaTrash } from 'react-icons/fa';

const Experience = () => {
    const { resumeData, addArrayItem, removeArrayItem, updateArrayItem } = useResume();
    const { experience } = resumeData;

    const handleAdd = () => {
        addArrayItem('experience', {
            id: Date.now(),
            company: '',
            position: '',
            startDate: '',
            endDate: '',
            description: ''
        });
    };

    const handleChange = (index, field, value) => {
        const item = { ...experience[index], [field]: value };
        updateArrayItem('experience', index, item);
    };

    return (
        <div className={styles.section}>
            <div className={styles.headerRow}>
                <h2 className={styles.title}>Experience</h2>
                <button onClick={handleAdd} className={styles.addButton}>
                    <FaPlus /> Add Job
                </button>
            </div>

            {experience.map((job, index) => (
                <div key={job.id} className={styles.itemCard}>
                    <div className={styles.grid}>
                        <div className={styles.inputGroup}>
                            <label className={styles.label}>Company</label>
                            <input
                                type="text"
                                value={job.company}
                                onChange={(e) => handleChange(index, 'company', e.target.value)}
                                className={styles.input}
                                placeholder="Company Name"
                            />
                        </div>
                        <div className={styles.inputGroup}>
                            <label className={styles.label}>Position</label>
                            <input
                                type="text"
                                value={job.position}
                                onChange={(e) => handleChange(index, 'position', e.target.value)}
                                className={styles.input}
                                placeholder="Job Title"
                            />
                        </div>
                        <div className={styles.inputGroup}>
                            <label className={styles.label}>Start Date</label>
                            <input
                                type="text"
                                value={job.startDate}
                                onChange={(e) => handleChange(index, 'startDate', e.target.value)}
                                className={styles.input}
                                placeholder="MM/YYYY"
                            />
                        </div>
                        <div className={styles.inputGroup}>
                            <label className={styles.label}>End Date</label>
                            <input
                                type="text"
                                value={job.endDate}
                                onChange={(e) => handleChange(index, 'endDate', e.target.value)}
                                className={styles.input}
                                placeholder="Present or MM/YYYY"
                            />
                        </div>
                        <div className={styles.fullWidth}>
                            <label className={styles.label}>Description</label>
                            <textarea
                                value={job.description}
                                onChange={(e) => handleChange(index, 'description', e.target.value)}
                                className={styles.textarea}
                                placeholder="Describe your responsibilities and achievements..."
                                rows="3"
                            />
                        </div>
                    </div>
                    <button onClick={() => removeArrayItem('experience', index)} className={styles.deleteButton}>
                        <FaTrash /> Remove
                    </button>
                </div>
            ))}

            {experience.length === 0 && (
                <p className={styles.emptyState}>No experience added yet. Click "Add Job" to start.</p>
            )}
        </div>
    );
};

export default Experience;
