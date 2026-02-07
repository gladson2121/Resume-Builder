export const calculateATSScore = (resumeData, jobDescription) => {
    if (!jobDescription) return 0;

    // 1. Extract keywords from JD (Simple frequency analysis)
    // Remove common stop words (a, an, the, etc.)
    const stopWords = ['a', 'an', 'the', 'and', 'or', 'but', 'is', 'are', 'was', 'were', 'to', 'for', 'of', 'in', 'on', 'with', 'at', 'by', 'from'];

    const cleanText = (text) => text.toLowerCase().replace(/[^\w\s]/g, '');
    const jdWords = cleanText(jobDescription).split(/\s+/).filter(w => w.length > 2 && !stopWords.includes(w));

    const jdKeywords = {};
    jdWords.forEach(w => jdKeywords[w] = (jdKeywords[w] || 0) + 1);

    // 2. Extract words from Resume
    let resumeText = '';
    resumeText += Object.values(resumeData.personalInfo).join(' ');
    resumeData.experience.forEach(e => resumeText += ` ${e.company} ${e.position} ${e.description}`);
    resumeData.education.forEach(e => resumeText += ` ${e.school} ${e.degree} ${e.description}`);
    resumeData.skills.forEach(s => resumeText += ` ${s}`);
    resumeData.projects.forEach(p => resumeText += ` ${p.name} ${p.technologies} ${p.description}`);

    const resumeWords = cleanText(resumeText).split(/\s+/);
    const resumeKeywordSet = new Set(resumeWords);

    // 3. Calculate Match
    let matchCount = 0;
    let totalKeywords = Object.keys(jdKeywords).length;

    if (totalKeywords === 0) return 100; // No keywords to match?

    // Weigh keywords by frequency? For now, just presence.
    const uniqueJdKeywords = Object.keys(jdKeywords);
    uniqueJdKeywords.forEach(word => {
        if (resumeKeywordSet.has(word)) {
            matchCount++;
        }
    });

    const score = Math.round((matchCount / uniqueJdKeywords.length) * 100);
    return score;
};

export const getMissingKeywords = (resumeData, jobDescription) => {
    if (!jobDescription) return [];

    // Duplicate logic (should refactor, but kept inline for simplicity)
    const stopWords = ['a', 'an', 'the', 'and', 'or', 'but', 'is', 'are', 'was', 'were', 'to', 'for', 'of', 'in', 'on', 'with', 'at', 'by', 'from'];
    const cleanText = (text) => text.toLowerCase().replace(/[^\w\s]/g, '');
    const jdWords = cleanText(jobDescription).split(/\s+/).filter(w => w.length > 2 && !stopWords.includes(w));

    // Sort by frequency
    const jdFreq = {};
    jdWords.forEach(w => jdFreq[w] = (jdFreq[w] || 0) + 1);

    let resumeText = '';
    resumeText += Object.values(resumeData.personalInfo).join(' ');
    resumeData.experience.forEach(e => resumeText += ` ${e.company} ${e.position} ${e.description}`);
    resumeData.education.forEach(e => resumeText += ` ${e.school} ${e.degree} ${e.description}`);
    resumeData.skills.forEach(s => resumeText += ` ${s}`);
    resumeData.projects.forEach(p => resumeText += ` ${p.name} ${p.technologies} ${p.description}`);

    const resumeWords = new Set(cleanText(resumeText).split(/\s+/));

    const missing = [];
    Object.keys(jdFreq).forEach(word => {
        if (!resumeWords.has(word)) {
            missing.push({ word, count: jdFreq[word] });
        }
    });

    return missing.sort((a, b) => b.count - a.count).slice(0, 10).map(i => i.word);
};
