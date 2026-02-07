import React from 'react';
import { Link } from 'react-router-dom';
import { FaFileAlt } from 'react-icons/fa';
import styles from './Header.module.css'; // We'll create this

const Header = () => {
    return (
        <header className={styles.header}>
            <div className={styles.container}>
                <Link to="/" className={styles.logo}>
                    <FaFileAlt className={styles.icon} />
                    <span>ResumeBuilder</span>
                </Link>
                <nav className={styles.nav}>
                    <Link to="/" className={styles.link}>Home</Link>
                    <Link to="/editor" className={styles.link}>Create Resume</Link>
                    <button className={styles.button}>Login</button>
                </nav>
            </div>
        </header>
    );
};

export default Header;
