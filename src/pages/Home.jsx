import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaRocket, FaMagic, FaFileDownload } from 'react-icons/fa';
import styles from './Home.module.css';

const Home = () => {
    return (
        <div className={styles.home}>
            <section className={styles.hero}>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className={styles.heroContent}
                >
                    <h1 className={styles.title}>Build Your Professional Resume in Minutes</h1>
                    <p className={styles.subtitle}>
                        Create an ATS-friendly resume with our easy-to-use builder. Choose from modern templates and download instantly.
                    </p>
                    <Link to="/editor" className={styles.ctaButton}>
                        Get Started via Editor
                    </Link>
                </motion.div>
            </section>

            <section className={styles.features}>
                <div className={styles.featureCard}>
                    <FaRocket className={styles.featureIcon} />
                    <h3>Fast & Easy</h3>
                    <p>Input your details and see your resume update in real-time.</p>
                </div>
                <div className={styles.featureCard}>
                    <FaMagic className={styles.featureIcon} />
                    <h3>ATS Friendly</h3>
                    <p>Designed to be parsed by Applicant Tracking Systems.</p>
                </div>
                <div className={styles.featureCard}>
                    <FaFileDownload className={styles.featureIcon} />
                    <h3>Instant Download</h3>
                    <p>Export as PDF or Word document without watermarks.</p>
                </div>
            </section>
        </div>
    );
};

export default Home;
