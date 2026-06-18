require('dotenv').config();
const fetch = require('node-fetch');

async function testSarvam() {
    const SARVAM_API_KEY = process.env.SARVAM_API_KEY;
    
    console.log('🔑 API Key:', SARVAM_API_KEY ? '✅ Present' : '❌ Missing');
    
    if (!SARVAM_API_KEY) {
        console.log('❌ No API key found in .env file');
        return;
    }
    
    try {
        console.log('\n📡 Sending request to Sarvam AI...');
        console.log('📍 URL: https://api.sarvam.ai/translate');
        
        const response = await fetch('https://api.sarvam.ai/translate', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'api-subscription-key': SARVAM_API_KEY
            },
            body: JSON.stringify({
                input: 'The court dismissed the appeal.',
                source_language_code: 'en-IN',
                target_language_code: 'hi-IN',
                model: 'sarvam-translate:v1'
            })
        });
        
        console.log('Response status:', response.status);
        
        const data = await response.json();
        console.log('\n📡 API Response:', JSON.stringify(data, null, 2));
        
        if (data.output) {
            console.log('\n✅ Translation successful!');
            console.log('Original: The court dismissed the appeal.');
            console.log('Translated:', data.output);
        } else if (data.translated_text) {
            console.log('\n✅ Translation successful!');
            console.log('Original: The court dismissed the appeal.');
            console.log('Translated:', data.translated_text);
        } else {
            console.log('\n❌ Translation failed.');
            console.log('Error:', data);
        }
        
    } catch (error) {
        console.error('\n❌ Error:', error.message);
    }
}

testSarvam();