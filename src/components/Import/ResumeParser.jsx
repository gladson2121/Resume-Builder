import React, { useRef, useState } from 'react';
import { useResume } from '../../context/ResumeContext';
import styles from './ResumeParser.module.css';
import * as pdfjsLib from 'pdfjs-dist';

// Set worker source - dependent on build system, usually needs copy or CDN
// For Vite, we might need a specific import or CDN.
// Using CDN for simplicity in this demo environment.
pdfjsLib.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.js`;

const ResumeParser = () => {
    const { setResumeData } = useResume();
    const fileInputRef = useRef(null);
    const [isParsing, setIsParsing] = useState(false);
    const [status, setStatus] = useState('');

    const handleFileChange = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        setIsParsing(true);
        setStatus(`Parsing ${file.name}...`);

        if (file.type === 'application/json') {
            const reader = new FileReader();
            reader.onload = (ev) => {
                try {
                    const data = JSON.parse(ev.target.result);
                    // Validate basic structure?
                    if (data.personalInfo) {
                        setResumeData(data);
                        setStatus('Success! Resume loaded.');
                    } else {
                        setStatus('Error: Invalid JSON format.');
                    }
                } catch (err) {
                    setStatus('Error: Could not parse JSON.');
                }
                setIsParsing(false);
            };
            reader.readAsText(file);
        } else if (file.type === 'application/pdf') {
            try {
                const arrayBuffer = await file.arrayBuffer();
                const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;

                let fullText = '';
                for (let i = 1; i <= pdf.numPages; i++) {
                    const page = await pdf.getPage(i);
                    const textContent = await page.getTextContent();
                    const pageText = textContent.items.map(item => item.str).join(' ');
                    fullText += pageText + ' ';
                }

                // Naive parsing or just showing text
                console.log("Extracted Text:", fullText);
                setStatus('PDF Text extracted to console (Structured import not fully supported for PDF).');

                // TODO: Attempt to parse sections?
                // For now, let's just alert the user or maybe put it in summary?
                // Let's NOT overwrite data with garbage.
                alert("PDF Text Extracted! Check console. \n\nNote: PDF structure parsing is experimental. Please use JSON for full layout restoration.");

            } catch (err) {
                console.error(err);
                setStatus('Error: Could not parse PDF.');
            }
            setIsParsing(false);
        } else {
            setStatus('Error: Unsupported file type. Use JSON or PDF.');
            setIsParsing(false);
        }
    };

    return (
        <div className={styles.container}>
            <h3 className={styles.title}>Import Resume</h3>
            <p className={styles.desc}>Upload a JSON file (exported from this app) to restore your resume.</p>

            <input
                type="file"
                accept=".json,.pdf"
                ref={fileInputRef}
                onChange={handleFileChange}
                style={{ display: 'none' }}
            />

            <button
                onClick={() => fileInputRef.current.click()}
                className={styles.button}
                disabled={isParsing}
            >
                {isParsing ? 'Importing...' : 'Upload File'}
            </button>

            {status && <p className={styles.status}>{status}</p>}
        </div>
    );
};

export default ResumeParser;
