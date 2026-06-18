from flask import Flask, request, jsonify
from flask_cors import CORS
import pdfplumber
import os
import re
from collections import defaultdict
from enum import Enum
import numpy as np

app = Flask(__name__)
CORS(app)

training_data = []
is_trained = False

# ========== CASE TYPE DEFINITIONS ==========

class CaseType(Enum):
    CRIMINAL_MURDER = "criminal_murder"
    CRIMINAL_RAPE = "criminal_rape"
    CRIMINAL_THEFT = "criminal_theft"
    CRIMINAL_ASSAULT = "criminal_assault"
    CIVIL_CONTRACT = "civil_contract"
    CIVIL_PROPERTY = "civil_property"
    CIVIL_MONEY = "civil_money"
    CHEQUE_BOUNCE = "cheque_bounce"
    MATRIMONIAL = "matrimonial"
    GENERAL = "general"

# Argument structures for different case types
ARGUMENT_STRUCTURES = {
    CaseType.CRIMINAL_MURDER: {
        'name': '🔴 Criminal Case - Murder',
        'petitioner_role': 'Prosecution',
        'respondent_role': 'Accused',
        'petitioner_focus': 'Proof beyond reasonable doubt',
        'respondent_focus': 'Create reasonable doubt',
        'petitioner_structure': [
            'Establish the act (actus reus)',
            'Prove intent/knowledge (mens rea)',
            'Link evidence to accused',
            'Eliminate reasonable doubt',
            'Apply Section 302 IPC/101 BNS'
        ],
        'respondent_structure': [
            'Break prosecution narrative',
            'Create reasonable doubt',
            'Attack evidence quality',
            'Use legal exceptions',
            'Reduce offence to lesser charge'
        ],
        'key_questions': [
            "Whether the accused caused the death of the deceased?",
            "Whether the accused had the intention to cause death?",
            "Whether any exception applies?",
            "Whether guilt proved beyond reasonable doubt?"
        ]
    },
    CaseType.CRIMINAL_RAPE: {
        'name': '🔴 Criminal Case - Rape',
        'petitioner_role': 'Prosecution',
        'respondent_role': 'Accused',
        'petitioner_focus': 'Prove absence of consent',
        'respondent_focus': 'Establish consent / False implication',
        'petitioner_structure': [
            'Establish penetration occurred',
            'Prove absence of consent',
            'Establish identity of accused',
            'Show victim testimony is credible',
            'Highlight aggravating factors'
        ],
        'respondent_structure': [
            'Establish consent was present',
            'Argue false implication',
            'Create doubt on identity',
            'Highlight delay in reporting',
            'Challenge medical evidence'
        ],
        'key_questions': [
            "Whether the accused committed sexual intercourse?",
            "Whether it was without consent?",
            "Whether victim's testimony is reliable?",
            "What is the appropriate punishment?"
        ]
    },
    CaseType.CIVIL_CONTRACT: {
        'name': '🔵 Civil Case - Contract Dispute',
        'petitioner_role': 'Plaintiff',
        'respondent_role': 'Defendant',
        'petitioner_focus': 'Valid contract + Breach + Damages',
        'respondent_focus': 'No liability / No breach',
        'petitioner_structure': [
            'Show valid contract existed',
            'Establish clear terms and obligations',
            'Prove defendant violated contract',
            'Demonstrate loss/damage suffered',
            'Link breach to damages'
        ],
        'respondent_structure': [
            'Deny existence of valid contract',
            'Justify action as legally permissible',
            'Attack documents/evidence',
            'Raise legal defenses',
            'Plaintiff failed to mitigate damages'
        ],
        'key_questions': [
            "Whether there was a valid enforceable contract?",
            "Whether the defendant breached any term?",
            "What damages is the plaintiff entitled to?",
            "Whether any defense applies?"
        ]
    },
    CaseType.CHEQUE_BOUNCE: {
        'name': '🔵 Cheque Bounce - Section 138 NI Act',
        'petitioner_role': 'Complainant',
        'respondent_role': 'Accused',
        'petitioner_focus': 'Debt + Dishonour + Notice',
        'respondent_focus': 'No debt / Procedural defects',
        'petitioner_structure': [
            'Cheque issued for legally enforceable debt',
            'Cheque presented within validity period',
            'Cheque dishonoured for insufficient funds',
            'Proper statutory notice served',
            'Complaint filed within limitation'
        ],
        'respondent_structure': [
            'No legally enforceable debt existed',
            'Defective statutory notice',
            'Complaint barred by limitation',
            'Deny signature/issue of cheque',
            'Material alteration of cheque'
        ],
        'key_questions': [
            "Whether cheque was issued for a legally enforceable debt?",
            "Whether statutory requirements under Section 138 are complied with?",
            "Whether the accused has a valid defense?",
            "What is the appropriate sentence?"
        ]
    },
    CaseType.MATRIMONIAL: {
        'name': '🔵 Matrimonial Dispute',
        'petitioner_role': 'Petitioner',
        'respondent_role': 'Respondent',
        'petitioner_focus': 'Prove grounds for divorce',
        'respondent_focus': 'No grounds / Reconciliation',
        'petitioner_structure': [
            'Establish valid marriage exists',
            'Prove statutory grounds (cruelty, desertion, etc.)',
            'Show irretrievable breakdown',
            'Claim custody of children',
            'Claim maintenance/alimony'
        ],
        'respondent_structure': [
            'Deny alleged grounds',
            'Argue condonation of past conduct',
            'Attempt reconciliation',
            'Oppose custody claim',
            'Oppose maintenance claim'
        ],
        'key_questions': [
            "Whether the petitioner has proved grounds for divorce?",
            "Whether there is any chance of reconciliation?",
            "What are the arrangements for custody?",
            "What is the appropriate amount of alimony?"
        ]
    },
    CaseType.GENERAL: {
        'name': '📋 General Case',
        'petitioner_role': 'Petitioner/Complainant',
        'respondent_role': 'Respondent/Accused',
        'petitioner_focus': 'Establish claim',
        'respondent_focus': 'Defend against claim',
        'petitioner_structure': [
            'Establish legal right exists',
            'Prove respondent violated that right',
            'Show loss/damage suffered',
            'Claim appropriate relief'
        ],
        'respondent_structure': [
            'Deny the claim or its basis',
            'Raise available legal defenses',
            'Attack petitioner\'s evidence',
            'Claim applicable exceptions'
        ],
        'key_questions': [
            "What are the legal rights and obligations of the parties?",
            "Has the respondent violated the petitioner's rights?",
            "What relief is the petitioner entitled to?"
        ]
    }
}

# Crime to case type mapping
CRIME_TO_CASE_TYPE = {
    'murder': CaseType.CRIMINAL_MURDER, 'homicide': CaseType.CRIMINAL_MURDER, '302': CaseType.CRIMINAL_MURDER, 'killed': CaseType.CRIMINAL_MURDER, 'death': CaseType.CRIMINAL_MURDER,
    'rape': CaseType.CRIMINAL_RAPE, '376': CaseType.CRIMINAL_RAPE, 'sexual assault': CaseType.CRIMINAL_RAPE, 'molestation': CaseType.CRIMINAL_RAPE,
    'theft': CaseType.CRIMINAL_THEFT, 'robbery': CaseType.CRIMINAL_THEFT, '390': CaseType.CRIMINAL_THEFT, 'stolen': CaseType.CRIMINAL_THEFT,
    'assault': CaseType.CRIMINAL_ASSAULT, 'hurt': CaseType.CRIMINAL_ASSAULT, '323': CaseType.CRIMINAL_ASSAULT,
    'contract': CaseType.CIVIL_CONTRACT, 'agreement': CaseType.CIVIL_CONTRACT, 'breach': CaseType.CIVIL_CONTRACT, 'specific performance': CaseType.CIVIL_CONTRACT,
    'property': CaseType.CIVIL_PROPERTY, 'land': CaseType.CIVIL_PROPERTY, 'possession': CaseType.CIVIL_PROPERTY, 'title': CaseType.CIVIL_PROPERTY, 'encroachment': CaseType.CIVIL_PROPERTY,
    'money': CaseType.CIVIL_MONEY, 'recovery': CaseType.CIVIL_MONEY, 'loan': CaseType.CIVIL_MONEY, 'debt': CaseType.CIVIL_MONEY,
    'cheque': CaseType.CHEQUE_BOUNCE, '138': CaseType.CHEQUE_BOUNCE, 'bounce': CaseType.CHEQUE_BOUNCE, 'negotiable instrument': CaseType.CHEQUE_BOUNCE,
    'divorce': CaseType.MATRIMONIAL, 'maintenance': CaseType.MATRIMONIAL, 'custody': CaseType.MATRIMONIAL, 'cruelty': CaseType.MATRIMONIAL, 'desertion': CaseType.MATRIMONIAL
}

def detect_case_type(text):
    text_lower = text.lower()
    scores = defaultdict(int)
    for keyword, case_type in CRIME_TO_CASE_TYPE.items():
        if keyword in text_lower:
            scores[case_type] += 1
    if scores:
        return max(scores, key=scores.get)
    return CaseType.GENERAL

def get_argument_structure(case_type):
    if case_type in ARGUMENT_STRUCTURES:
        return ARGUMENT_STRUCTURES[case_type]
    return ARGUMENT_STRUCTURES[CaseType.GENERAL]

def generate_argument_text(arg_point, case_facts, role, is_respondent=False):
    arg_lower = arg_point.lower()
    if 'act' in arg_lower or 'actus' in arg_lower:
        return "the physical act was committed as alleged. The evidence clearly establishes the occurrence of the incident."
    elif 'intent' in arg_lower or 'mens rea' in arg_lower:
        return "the accused acted with the requisite intention/knowledge. The circumstances demonstrate they were aware of the consequences."
    elif 'consent' in arg_lower:
        return "the victim did not consent, either explicitly or implicitly. The circumstances show clear absence of consent."
    elif 'breach' in arg_lower or 'contract' in arg_lower:
        return "the respondent failed to fulfill their contractual obligations, causing loss to the petitioner."
    elif 'notice' in arg_lower or 'cheque' in arg_lower:
        return "proper statutory notice was served within the prescribed time, but the respondent failed to make payment."
    elif 'doubt' in arg_lower:
        return "the prosecution has failed to prove its case beyond reasonable doubt. Critical gaps remain in the evidence."
    elif 'evidence' in arg_lower:
        return "the evidence presented is reliable, credible, and corroborates the facts of the case."
    elif 'exceptions' in arg_lower or 'exception' in arg_lower:
        return "even if the allegations are accepted, this case falls under legal exceptions and the accused should be given benefit."
    else:
        return f"the evidence supports this position. The facts of the case clearly indicate that this argument is valid and should be accepted by the court."

def generate_strategy(case_type, party, probability):
    strategies = []
    if probability > 0.6:
        strategies.append(f"Proceed aggressively - strong case with {probability:.0%} success probability")
        strategies.append("File for expedited hearing")
        strategies.append("Present evidence chronologically to establish clear narrative")
        strategies.append("Prepare witnesses thoroughly for cross-examination")
    elif probability > 0.4:
        strategies.append(f"Proceed with caution - moderate chance of success ({probability:.0%})")
        strategies.append("Consider strengthening evidence with additional documentation")
        strategies.append("Explore possibility of interim relief")
        strategies.append("Consider mediation or settlement as alternative")
    else:
        strategies.append(f"Consider settlement - weak case ({probability:.0%} success probability)")
        strategies.append("Explore alternative dispute resolution mechanisms")
        strategies.append("Gather additional evidence before proceeding further")
        strategies.append("Reconsider legal strategy with senior counsel")
    
    if party == 'petitioner':
        strategies.append("Cite binding precedents from Supreme Court to reinforce arguments")
        strategies.append("Highlight inconsistencies in respondent's defense")
    else:
        strategies.append("File for dismissal if technical defects exist")
        strategies.append("Focus on inconsistencies in petitioner's case")
        strategies.append("Challenge the maintainability of the petition")
    
    return strategies

# ========== PDF PROCESSING FUNCTIONS ==========

def extract_text_from_pdf(pdf_path):
    try:
        text = ""
        with pdfplumber.open(pdf_path) as pdf:
            for page in pdf.pages:
                page_text = page.extract_text()
                if page_text:
                    text += page_text + "\n"
        return text
    except Exception as e:
        print(f"Error: {e}")
        return ""

def extract_case_info(text, filename):
    text_lower = text.lower()
    
    crime_types = {
        'murder': ['murder', 'homicide', '302', 'killed', 'death'],
        'rape': ['rape', '376', 'sexual assault'],
        'dowry_death': ['dowry', '304b', '498a'],
        'robbery': ['robbery', '390', 'theft'],
        'assault': ['assault', '323', 'hurt'],
        'fraud': ['fraud', '420', 'cheating'],
        'cheque_bounce': ['cheque', '138'],
        'matrimonial': ['divorce', 'maintenance']
    }
    
    crime_type = 'unknown'
    for crime, keywords in crime_types.items():
        if any(k in text_lower for k in keywords):
            crime_type = crime
            break
    
    outcome = 'unknown'
    if 'convicted' in text_lower or 'guilty' in text_lower:
        outcome = 'convicted'
    elif 'acquitted' in text_lower or 'not guilty' in text_lower:
        outcome = 'acquitted'
    
    evidence_strength = 'moderate'
    if any(k in text_lower for k in ['strong evidence', 'eyewitness', 'forensic']):
        evidence_strength = 'strong'
    elif any(k in text_lower for k in ['weak evidence', 'insufficient']):
        evidence_strength = 'weak'
    
    duration_years = 2.5
    year_match = re.search(r'(\d+)\s*(?:years?|yrs?)', text_lower)
    if year_match:
        duration_years = float(year_match[1])
    
    return {
        'case_id': re.sub(r'[^a-zA-Z0-9]', '_', filename.replace('.pdf', ''))[:50],
        'title': filename,
        'crime_type': crime_type,
        'outcome': outcome,
        'evidence_strength': evidence_strength,
        'duration_years': duration_years
    }

# ========== TRAINING DATA FOR ARGUMENTS ==========
# Store full text for RAG retrieval
training_texts = []
training_metadata = []

@app.route('/api/predictor/train', methods=['POST'])
def train_model():
    global training_data, is_trained, training_texts, training_metadata
    try:
        cases_folder = os.path.join(os.path.dirname(__file__), 'data', 'cases')
        print(f"Looking for PDFs in: {cases_folder}")
        
        if not os.path.exists(cases_folder):
            return jsonify({'success': False, 'error': f'Folder not found: {cases_folder}'}), 400
        
        pdf_files = [f for f in os.listdir(cases_folder) if f.lower().endswith('.pdf')]
        print(f"Found {len(pdf_files)} PDF files")
        
        cases = []
        training_texts = []
        training_metadata = []
        
        for pdf_file in pdf_files:
            pdf_path = os.path.join(cases_folder, pdf_file)
            text = extract_text_from_pdf(pdf_path)
            if text and len(text) > 200:
                case_info = extract_case_info(text, pdf_file)
                cases.append(case_info)
                training_texts.append(text[:3000])  # Store first 3000 chars for RAG
                training_metadata.append(case_info)
        
        training_data = cases
        is_trained = True
        
        print(f"✅ Trained with {len(cases)} cases")
        
        return jsonify({
            'success': True,
            'message': f'Trained with {len(cases)} cases',
            'caseCount': len(cases)
        })
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

@app.route('/api/predictor/status', methods=['GET'])
def get_status():
    """Get training status without retraining"""
    return jsonify({
        'isTrained': is_trained,
        'caseCount': len(training_data) if training_data else 0,
        'crimeTypes': list(set([c['crime_type'] for c in training_data])) if training_data else [],
        'outcomes': list(set([c['outcome'] for c in training_data])) if training_data else []
    })

@app.route('/api/predictor/predict', methods=['POST'])
def predict():
    global training_data, is_trained
    try:
        if not is_trained or len(training_data) == 0:
            return jsonify({'success': False, 'error': 'Model not trained yet'}), 400
        
        data = request.get_json()
        case_details = data.get('caseDetails', {})
        
        similar = []
        for case in training_data:
            score = 0
            if case['crime_type'] == case_details.get('crimeType', ''):
                score += 0.5
            if case['evidence_strength'] == case_details.get('evidenceStrength', 'moderate'):
                score += 0.3
            similar.append({**case, 'similarity': score})
        
        similar.sort(key=lambda x: x['similarity'], reverse=True)
        top = similar[:10]
        
        convictions = sum(1 for c in top if c['outcome'] == 'convicted')
        prob = convictions / len(top) if top else 0.5
        
        return jsonify({
            'success': True,
            'predictions': {
                'probability': prob,
                'probabilityPercent': round(prob * 100, 1),
                'durationYears': 2.5,
                'durationMonths': 30,
                'hearings': 30,
                'adjournments': 12,
                'verdict': 'HIGH CHANCE' if prob > 0.7 else 'UNCERTAIN',
                'verdictColor': '#ef4444' if prob > 0.7 else '#f59e0b',
                'phaseBreakdown': [],
                'similarCasesCount': len(top)
            },
            'similarCases': top[:5]
        })
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

# ========== ARGUMENTS GENERATOR ENDPOINT ==========

@app.route('/api/arguments/generate', methods=['POST'])
def generate_arguments():
    try:
        data = request.get_json()
        case_facts = data.get('caseFacts', '')
        
        if not case_facts or len(case_facts) < 50:
            return jsonify({'success': False, 'error': 'Please provide detailed case facts (minimum 50 characters)'}), 400
        
        # Detect case type
        case_type = detect_case_type(case_facts)
        structure = get_argument_structure(case_type)
        
        # Find similar cases using simple keyword matching (RAG)
        similar_cases = []
        if training_texts and len(training_texts) > 0:
            # Simple similarity based on keyword overlap
            case_words = set(case_facts.lower().split())
            for idx, text in enumerate(training_texts):
                text_words = set(text.lower().split())
                overlap = len(case_words.intersection(text_words))
                similarity = overlap / (len(case_words) + 0.01)
                if similarity > 0.1:
                    similar_cases.append({
                        'text': text[:500],
                        'similarity': similarity,
                        'metadata': training_metadata[idx] if idx < len(training_metadata) else {}
                    })
            
            similar_cases.sort(key=lambda x: x['similarity'], reverse=True)
            similar_cases = similar_cases[:5]
        
        # Generate arguments
        petitioner_args = []
        for i, arg_point in enumerate(structure['petitioner_structure'], 1):
            petitioner_args.append(f"Argument {i}: {arg_point}")
            petitioner_args.append(f"   → Based on the facts, the {structure['petitioner_role']} should argue that {generate_argument_text(arg_point, case_facts, structure['petitioner_role'], is_respondent=False)}")
            petitioner_args.append("")
        
        respondent_args = []
        for i, arg_point in enumerate(structure['respondent_structure'], 1):
            respondent_args.append(f"Argument {i}: {arg_point}")
            respondent_args.append(f"   → The {structure['respondent_role']} should counter that {generate_argument_text(arg_point, case_facts, structure['respondent_role'], is_respondent=True)}")
            respondent_args.append("")
        
        # Calculate success probability based on similar cases
        success_prob = 0.5
        if len(similar_cases) > 0:
            success_prob = 0.5 + (sum(s['similarity'] for s in similar_cases) / len(similar_cases)) * 0.3
            success_prob = min(0.95, max(0.05, success_prob))
        
        # Generate strategies
        petitioner_strategy = generate_strategy(case_type, 'petitioner', success_prob)
        respondent_strategy = generate_strategy(case_type, 'respondent', 1 - success_prob)
        
        return jsonify({
            'success': True,
            'case_type': structure['name'],
            'petitioner_role': structure['petitioner_role'],
            'respondent_role': structure['respondent_role'],
            'petitioner_focus': structure['petitioner_focus'],
            'respondent_focus': structure['respondent_focus'],
            'petitioner_arguments': petitioner_args,
            'respondent_arguments': respondent_args,
            'key_questions': structure['key_questions'],
            'success_probability': round(success_prob * 100, 1),
            'similar_cases_count': len(similar_cases),
            'petitioner_strategy': petitioner_strategy,
            'respondent_strategy': respondent_strategy,
            'case_type_key': case_type.value
        })
        
    except Exception as e:
        print(f"Argument generation error: {e}")
        return jsonify({'success': False, 'error': str(e)}), 500

# ========== AUTO-TRAIN ON STARTUP ==========

def auto_train_on_startup():
    """Automatically train the model when the server starts"""
    global training_data, is_trained, training_texts, training_metadata
    cases_folder = os.path.join(os.path.dirname(__file__), 'data', 'cases')
    
    if not os.path.exists(cases_folder):
        print(f"⚠️ Cases folder not found: {cases_folder}")
        print("   Please create the folder and add PDF files.")
        return
    
    pdf_files = [f for f in os.listdir(cases_folder) if f.lower().endswith('.pdf')]
    
    if not pdf_files:
        print(f"⚠️ No PDF files found in {cases_folder}")
        print("   Please add PDF case files for training.")
        return
    
    print(f"\n📚 Auto-training on startup with {len(pdf_files)} PDF files...")
    print("   This may take a moment depending on the number of files.")
    
    cases = []
    training_texts = []
    training_metadata = []
    
    for i, pdf_file in enumerate(pdf_files):
        pdf_path = os.path.join(cases_folder, pdf_file)
        text = extract_text_from_pdf(pdf_path)
        if text and len(text) > 200:
            case_info = extract_case_info(text, pdf_file)
            cases.append(case_info)
            training_texts.append(text[:3000])
            training_metadata.append(case_info)
        
        # Progress indicator
        if (i + 1) % 10 == 0:
            print(f"   Processed {i + 1}/{len(pdf_files)} files...")
    
    training_data = cases
    is_trained = True
    
    print(f"✅ Auto-training complete! Loaded {len(cases)} cases")
    print(f"   Crime types: {list(set([c['crime_type'] for c in cases]))}")
    print(f"   Outcomes: {list(set([c['outcome'] for c in cases]))}")

# Run auto-training on startup
print("\n" + "=" * 50)
print("🚀 Starting Python API Server...")
print("=" * 50)
auto_train_on_startup()

if __name__ == '__main__':
    print("\n🐍 Python API for NyaySarthi")
    print("=" * 50)
    print("Endpoints available:")
    print("  POST /api/predictor/train - Train model with PDF cases")
    print("  GET  /api/predictor/status - Check training status")
    print("  POST /api/predictor/predict - Predict case outcome")
    print("  POST /api/arguments/generate - Generate legal arguments")
    print("=" * 50)
    print("\n✅ Server is ready! Training data is loaded in memory.")
    print("   You can now make predictions without retraining.\n")
    app.run(host='0.0.0.0', port=5001, debug=True)