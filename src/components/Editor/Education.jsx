import React from 'react';
import { useResume } from '../../context/ResumeContext';
import styles from './Form.module.css';
import { FaPlus, FaTrash } from 'react-icons/fa';

const Education = () => {
    const { resumeData, addArrayItem, removeArrayItem, updateArrayItem } = useResume();
    const { education } = resumeData;

    const handleAdd = () => {
        addArrayItem('education', {
            id: Date.now(),
            school: '',
            degree: '',
            graduationDate: '',
            description: ''
        });
    };

    const handleChange = (index, field, value) => {
        const item = { ...education[index], [field]: value };
        updateArrayItem('education', index, item);
    };

    return (
        <div className={styles.section}>
            <div className={styles.headerRow}>
                <h2 className={styles.title}>Education</h2>
                <button onClick={handleAdd} className={styles.addButton}>
                    <FaPlus /> Add School
                </button>
            </div>

            {education.map((edu, index) => (
                <div key={edu.id} className={styles.itemCard}>
                    <div className={styles.grid}>
                        <div className={styles.inputGroup}>
                            <label className={styles.label}>School/University</label>
                            <input
                                type="text"
                                value={edu.school}
                                onChange={(e) => handleChange(index, 'school', e.target.value)}
                                className={styles.input}
                                placeholder="University Name"
                            />
                        </div>
                        <div className={styles.inputGroup}>
                            <label className={styles.label}>Degree</label>
                            <input
                                type="text"
                                value={edu.degree}
                                onChange={(e) => handleChange(index, 'degree', e.target.value)}
                                className={styles.input}
                                placeholder="Bachelor of Science"
                            />
                        </div>
                        <div className={styles.inputGroup}>
                            <label className={styles.label}>Graduation Date</label>
                            <input
                                type="text"
                                value={edu.graduationDate}
                                onChange={(e) => handleChange(index, 'graduationDate', e.target.value)}
                                className={styles.input}
                                placeholder="MM/YYYY"
                            />
                        </div>
                        <div className={styles.fullWidth}>
                            <label className={styles.label}>Description (Optional)</label>
                            <textarea
                                value={edu.description}
                                onChange={(e) => handleChange(index, 'description', e.target.value)}
                                className={styles.textarea}
                                placeholder="Honors, GPA, relevant coursework..."
                                rows="2"
                            />
                        </div>
                    </div>
                    <button onClick={() => removeArrayItem('education', index)} className={styles.deleteButton}>
                        <FaTrash /> Remove
                    </button>
                </div>
            ))}

            {education.length === 0 && (
                <p className={styles.emptyState}>No education added yet. Click "Add School" to start.</p>
            )}
        </div>
    );
};

export default Education;
