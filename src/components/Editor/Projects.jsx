import React from 'react';
import { useResume } from '../../context/ResumeContext';
import styles from './Form.module.css';
import { FaPlus, FaTrash } from 'react-icons/fa';

const Projects = () => {
    const { resumeData, addArrayItem, removeArrayItem, updateArrayItem } = useResume();
    const { projects } = resumeData;

    const handleAdd = () => {
        addArrayItem('projects', {
            id: Date.now(),
            name: '',
            link: '',
            description: '',
            technologies: ''
        });
    };

    const handleChange = (index, field, value) => {
        const item = { ...projects[index], [field]: value };
        updateArrayItem('projects', index, item);
    };

    return (
        <div className={styles.section}>
            <div className={styles.headerRow}>
                <h2 className={styles.title}>Projects</h2>
                <button onClick={handleAdd} className={styles.addButton}>
                    <FaPlus /> Add Project
                </button>
            </div>

            {projects.map((project, index) => (
                <div key={project.id} className={styles.itemCard}>
                    <div className={styles.grid}>
                        <div className={styles.inputGroup}>
                            <label className={styles.label}>Project Name</label>
                            <input
                                type="text"
                                value={project.name}
                                onChange={(e) => handleChange(index, 'name', e.target.value)}
                                className={styles.input}
                                placeholder="Project Title"
                            />
                        </div>
                        <div className={styles.inputGroup}>
                            <label className={styles.label}>Link (Optional)</label>
                            <input
                                type="text"
                                value={project.link}
                                onChange={(e) => handleChange(index, 'link', e.target.value)}
                                className={styles.input}
                                placeholder="github.com/..."
                            />
                        </div>
                        <div className={styles.fullWidth}>
                            <label className={styles.label}>Technologies Used</label>
                            <input
                                type="text"
                                value={project.technologies}
                                onChange={(e) => handleChange(index, 'technologies', e.target.value)}
                                className={styles.input}
                                placeholder="React, Node.js, MongoDB..."
                            />
                        </div>
                        <div className={styles.fullWidth}>
                            <label className={styles.label}>Description</label>
                            <textarea
                                value={project.description}
                                onChange={(e) => handleChange(index, 'description', e.target.value)}
                                className={styles.textarea}
                                placeholder="What did you build and what problem did it solve?"
                                rows="3"
                            />
                        </div>
                    </div>
                    <button onClick={() => removeArrayItem('projects', index)} className={styles.deleteButton}>
                        <FaTrash /> Remove
                    </button>
                </div>
            ))}

            {projects.length === 0 && (
                <p className={styles.emptyState}>No projects added yet. Click "Add Project" to start.</p>
            )}
        </div>
    );
};

export default Projects;
