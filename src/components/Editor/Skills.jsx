import React from 'react';
import { useResume } from '../../context/ResumeContext';
import styles from './Form.module.css';

const Skills = () => {
    const { resumeData, updateSection } = useResume();
    const { skills } = resumeData;

    // We'll store skills as an array of strings, but input as comma-separated string
    const handleChange = (e) => {
        const value = e.target.value;
        // Don't split immediately on every keystroke, wait for blur or just store as string in local state? 
        // Actually, context expects array? Let's check context. 
        // Context initializes skills: []. 
        // Let's store as array in context, but manage as string here.

        // Simple approach: Store as array in context, convert to string for display
        const array = value.split(',').map(s => s.trim()); // This causes cursor jumping if updating context on change.
        // Better: Update context on blur, or keep local state.
        // For simplicity, let's change context to store "skillsString" or just handle text area.
        // Actually, let's just use a text area and split when saving/rendering.
        // But context has `skills` as array.
        updateSection('skills', array);
    };

    // Convert array to string for display, but this is tricky with onChange.
    // Let's change the pattern: Input specific skills or just one big text area.
    // Let's use a Text Area for "List your skills (comma separated)"
    // To avoid cursor issues, we need local state or just store the string in context?
    // Let's store the raw string in context as well for editing convenience?
    // Or just rely on the array Join.

    // Alternative: Tag input? Too complex for now.
    // Let's just use a textarea and only update context on blur?

    // Let's try simple text area that updates a "skillsRaw" field in context if possible?
    // No, let's stick to the prompt.
    // I will use a simple implementation: Textarea that updates context on BLUR.

    const [localSkills, setLocalSkills] = React.useState(skills.join(', '));

    const handleBlur = () => {
        const array = localSkills.split(',').map(s => s.trim()).filter(s => s);
        updateSection('skills', array);
    };

    const handleLocalChange = (e) => {
        setLocalSkills(e.target.value);
    };

    return (
        <div className={styles.section}>
            <h2 className={styles.title}>Skills</h2>
            <div className={styles.fullWidth}>
                <label className={styles.label}>Skills (Comma separated)</label>
                <textarea
                    value={localSkills}
                    onChange={handleLocalChange}
                    onBlur={handleBlur}
                    className={styles.textarea}
                    placeholder="Java, Python, React, Leadership, Communication..."
                    rows="4"
                />
                <small style={{ color: 'var(--color-text-secondary)', marginTop: '0.5rem', display: 'block' }}>
                    Separate skills with commas.
                </small>
            </div>
        </div>
    );
};

export default Skills;
