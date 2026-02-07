import React, { useState } from 'react';
import { useResume } from '../../context/ResumeContext';
import { calculateATSScore, getMissingKeywords } from '../../utils/atsScorer';
import styles from './ATSChecker.module.css';

const ATSChecker = () => {
    const { resumeData } = useResume();
    const [jobDescription, setJobDescription] = useState('');
    const [score, setScore] = useState(null);
    const [missing, setMissing] = useState([]);

    const handleCheck = () => {
        if (!jobDescription.trim()) return;
        const s = calculateATSScore(resumeData, jobDescription);
        const m = getMissingKeywords(resumeData, jobDescription);
        setScore(s);
        setMissing(m);
    };

    return (
        <div className={styles.container}>
            <h2 className={styles.title}>ATS Optimization</h2>
            <p className={styles.desc}>Paste a job description below to check how well your resume matches.</p>

            <textarea
                className={styles.textarea}
                value={jobDescription}
                onChange={(e) => setJobDescription(e.target.value)}
                placeholder="Paste Job Description here..."
                rows="6"
            />

            <button onClick={handleCheck} className={styles.button}>
                Check Score
            </button>

            {score !== null && (
                <div className={styles.result}>
                    <div className={styles.scoreCircle} style={{
                        borderColor: score > 70 ? '#22c55e' : score > 40 ? '#eab308' : '#ef4444'
                    }}>
                        <span className={styles.scoreValue}>{score}%</span>
                        <span className={styles.scoreLabel}>Match</span>
                    </div>

                    {missing.length > 0 && (
                        <div className={styles.missing}>
                            <h4>Missing Keywords:</h4>
                            <div className={styles.tags}>
                                {missing.map(word => (
                                    <span key={word} className={styles.tag}>{word}</span>
                                ))}
                            </div>
                        </div>
                    )}

                    {missing.length === 0 && score === 100 && (
                        <p className={styles.perfect}>Perfect Match!</p>
                    )}
                </div>
            )}
        </div>
    );
};

export default ATSChecker;
