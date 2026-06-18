// backend/services/textExtractor.js
const fs = require('fs');
const path = require('path');

// Simple text extraction that doesn't depend on PDF libraries
async function extractTextFromFile(filePath) {
    try {
        // Try to read as text file
        const content = fs.readFileSync(filePath, 'utf8');
        return content;
    } catch (error) {
        // If it's a PDF, we'll need to handle differently
        console.log(`Could not read as text: ${path.basename(filePath)}`);
        return "";
    }
}

async function readCasesFromFolder(folderPath) {
    const cases = [];
    
    if (!fs.existsSync(folderPath)) {
        console.log(`Folder not found: ${folderPath}`);
        return cases;
    }
    
    const files = fs.readdirSync(folderPath);
    
    // Process both .txt and .pdf files
    const textFiles = files.filter(f => f.toLowerCase().endsWith('.txt'));
    const pdfFiles = files.filter(f => f.toLowerCase().endsWith('.pdf'));
    
    console.log(`Found ${textFiles.length} text files and ${pdfFiles.length} PDF files`);
    
    // First try to read text files
    for (const file of textFiles) {
        const filePath = path.join(folderPath, file);
        const text = await extractTextFromFile(filePath);
        
        if (text && text.length > 200) {
            const caseInfo = extractCaseInfo(text, file);
            cases.push(caseInfo);
        }
    }
    
    // For PDFs, we'll use a simpler approach - just extract filename info
    for (const file of pdfFiles) {
        // Extract case info from filename since we can't parse PDFs easily
        const caseInfo = extractCaseInfoFromFilename(file);
        cases.push(caseInfo);
    }
    
    console.log(`✅ Loaded ${cases.length} cases`);
    return cases;
}

function extractCaseInfoFromFilename(filename) {
    // Extract information from filename
    const nameWithoutExt = filename.replace('.pdf', '');
    
    // Determine crime type from filename
    let crimeType = 'unknown';
    const crimeKeywords = {
        'murder': ['murder', 'homicide', 'killing'],
        'rape': ['rape', 'sexual'],
        'dowry': ['dowry'],
        'robbery': ['robbery', 'theft'],
        'assault': ['assault'],
        'fraud': ['fraud', 'cheating'],
        'cheque': ['cheque'],
        'matrimonial': ['divorce', 'matrimonial']
    };
    
    const lowerName = nameWithoutExt.toLowerCase();
    for (const [crime, keywords] of Object.entries(crimeKeywords)) {
        if (keywords.some(k => lowerName.includes(k))) {
            crimeType = crime;
            break;
        }
    }
    
    return {
        case_id: nameWithoutExt.slice(0, 50),
        title: filename,
        crime_type: crimeType,
        outcome: 'unknown',
        evidence_strength: 'moderate',
        duration_years: 2.5,
        full_text: "",
        facts: ""
    };
}

function extractCaseInfo(text, filename) {
    // Same as before...
    const textLower = text.toLowerCase();
    
    // Crime type detection
    const crimeTypes = {
        'murder': ['murder', 'homicide', '302', 'killed', 'death'],
        'rape': ['rape', '376', 'sexual assault'],
        'dowry_death': ['dowry', '304b', '498a'],
        'robbery': ['robbery', '390', 'theft'],
        'assault': ['assault', '323', 'hurt'],
        'fraud': ['fraud', '420', 'cheating'],
        'cheque_bounce': ['cheque', '138'],
        'matrimonial': ['divorce', 'maintenance']
    };
    
    let crimeType = 'unknown';
    for (const [crime, keywords] of Object.entries(crimeTypes)) {
        if (keywords.some(k => textLower.includes(k))) {
            crimeType = crime;
            break;
        }
    }
    
    // Outcome detection
    let outcome = 'unknown';
    if (textLower.includes('convicted') || textLower.includes('guilty')) {
        outcome = 'convicted';
    } else if (textLower.includes('acquitted') || textLower.includes('not guilty')) {
        outcome = 'acquitted';
    }
    
    // Evidence strength
    let evidenceStrength = 'moderate';
    if (textLower.includes('strong evidence') || textLower.includes('eyewitness')) {
        evidenceStrength = 'strong';
    } else if (textLower.includes('weak evidence')) {
        evidenceStrength = 'weak';
    }
    
    // Duration extraction
    let durationYears = 2.5;
    const yearMatch = text.match(/(\d+)\s*(?:years?|yrs?)/i);
    if (yearMatch) {
        durationYears = parseFloat(yearMatch[1]);
    }
    
    return {
        case_id: filename.replace('.pdf', '').slice(0, 50),
        title: filename,
        crime_type: crimeType,
        outcome: outcome,
        evidence_strength: evidenceStrength,
        duration_years: durationYears,
        full_text: text.substring(0, 5000),
        facts: text.substring(0, 2000)
    };
}

module.exports = { readCasesFromFolder, extractCaseInfo };