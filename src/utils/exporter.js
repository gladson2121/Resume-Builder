import jsPDF from 'jspdf';
import html2canvas from 'html2canvas'; // or just use jsPDF html()
import { Document, Packer, Paragraph, TextRun, HeadingLevel } from 'docx';
import { saveAs } from 'file-saver'; // Helper

export const exportToPDF = async (elementId, fileName = 'resume.pdf') => {
    const element = document.getElementById(elementId);
    if (!element) return;

    try {
        const canvas = await html2canvas(element, {
            scale: 2,
            useCORS: true
        });
        const imgData = canvas.toDataURL('image/jpeg', 0.98);

        const pdf = new jsPDF('p', 'mm', 'a4');
        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = pdf.internal.pageSize.getHeight();
        const imgWidth = canvas.width;
        const imgHeight = canvas.height;

        const ratio = Math.min(pdfWidth / imgWidth, pdfHeight / imgHeight);

        const imgX = (pdfWidth - imgWidth * ratio) / 2;
        const imgY = 0; // Top aligned

        pdf.addImage(imgData, 'JPEG', 0, 0, pdfWidth, 0); // width, height (0=auto)
        // Note: single page for now. For multi-page, need more logic.

        pdf.save(fileName);
    } catch (error) {
        console.error("PDF Export failed", error);
    }
};

export const exportToDOCX = async (resumeData, fileName = 'resume.docx') => {
    // Construct DOCX from resumeData
    const doc = new Document({
        sections: [{
            properties: {},
            children: [
                new Paragraph({
                    text: resumeData.personalInfo.fullName,
                    heading: HeadingLevel.TITLE,
                    alignment: 'center'
                }),
                new Paragraph({
                    text: `${resumeData.personalInfo.email} | ${resumeData.personalInfo.phone} | ${resumeData.personalInfo.linkedin}`,
                    alignment: 'center'
                }),
                new Paragraph({ text: "" }), // Gap

                new Paragraph({
                    text: resumeData.personalInfo.summary,
                    alignment: 'center'
                }),
                new Paragraph({ text: "" }),

                // Experience
                new Paragraph({
                    text: "Experience",
                    heading: HeadingLevel.HEADING_1
                }),
                ...resumeData.experience.flatMap(job => [
                    new Paragraph({
                        text: `${job.position} at ${job.company}`,
                        heading: HeadingLevel.HEADING_2
                    }),
                    new Paragraph({
                        text: `${job.startDate} - ${job.endDate}`,
                        alignment: 'right'
                    }),
                    new Paragraph({
                        text: job.description
                    }),
                    new Paragraph({ text: "" })
                ]),

                // Education
                new Paragraph({
                    text: "Education",
                    heading: HeadingLevel.HEADING_1
                }),
                ...resumeData.education.flatMap(edu => [
                    new Paragraph({
                        text: `${edu.school}`,
                        heading: HeadingLevel.HEADING_2
                    }),
                    new Paragraph({
                        text: `${edu.degree} (${edu.graduationDate})`
                    }),
                    new Paragraph({
                        text: edu.description
                    }),
                    new Paragraph({ text: "" })
                ]),

                // Skills
                new Paragraph({
                    text: "Skills",
                    heading: HeadingLevel.HEADING_1
                }),
                new Paragraph({
                    text: resumeData.skills.join(", ")
                }),
                new Paragraph({ text: "" }),

                // Projects
                new Paragraph({
                    text: "Projects",
                    heading: HeadingLevel.HEADING_1
                }),
                ...resumeData.projects.flatMap(proj => [
                    new Paragraph({
                        text: proj.name,
                        heading: HeadingLevel.HEADING_2
                    }),
                    new Paragraph({
                        text: proj.link
                    }),
                    new Paragraph({
                        text: proj.description
                    }),
                    new Paragraph({ text: "" })
                ]),
            ]
        }]
    });

    try {
        const blob = await Packer.toBlob(doc);
        saveAs(blob, fileName);
    } catch (e) {
        console.error("DOCX export failed", e);
    }
};

export const exportToJSON = (data, fileName = 'resume.json') => {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    saveAs(blob, fileName);
};
