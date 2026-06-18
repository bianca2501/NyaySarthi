// src/data/lawConverterData.js

// IPC → BNS Data (Selected important sections - add more as needed)
export const ipcBnsData = [
    { oldCode: "1", oldDesc: "Short title, extent and commencement", newCode: "1(1)", newDesc: "Short title, commencement and application", mapType: "modified", chapter: "Preliminary", notes: "Subject covered by six subsections of BNS 1" },
    { oldCode: "2", oldDesc: "Punishment of offences committed within India", newCode: "1(3)", newDesc: "Punishment of offences committed within India", mapType: "direct", chapter: "Preliminary", notes: "Only terminology change" },
    { oldCode: "3", oldDesc: "Punishment of offences committed beyond India", newCode: "1(4)", newDesc: "Punishment of offences committed beyond India", mapType: "modified", chapter: "Preliminary", notes: "Minor wording changes" },
    { oldCode: "4", oldDesc: "Extension of Code to extra-territorial offences", newCode: "1(5)", newDesc: "Extension to extra-territorial offences", mapType: "modified", chapter: "Preliminary", notes: "Illustration updated" },
    { oldCode: "5", oldDesc: "Certain laws not to be affected", newCode: "1(6)", newDesc: "Saving clause", mapType: "direct", chapter: "Preliminary", notes: "Included as subsection" },
    { oldCode: "6", oldDesc: "Definitions in the Code", newCode: "3(1)", newDesc: "General explanations", mapType: "modified", chapter: "General Explanations", notes: "Included as sub-section" },
    { oldCode: "34", oldDesc: "Acts done by several persons in furtherance of common intention", newCode: "3(5)", newDesc: "Acts done by several persons in furtherance of common intention", mapType: "direct", chapter: "General Explanations", notes: "No change" },
    { oldCode: "120B", oldDesc: "Criminal conspiracy", newCode: "61(2)", newDesc: "Punishment for criminal conspiracy", mapType: "direct", chapter: "Criminal Conspiracy", notes: "No change" },
    { oldCode: "124A", oldDesc: "Sedition", newCode: "152", newDesc: "Act endangering sovereignty", mapType: "replacement", chapter: "Offences against State", notes: "Replaced with broader provision" },
    { oldCode: "299", oldDesc: "Culpable homicide", newCode: "222", newDesc: "Culpable homicide", mapType: "direct", chapter: "Offences affecting Human Body", notes: "No change" },
    { oldCode: "300", oldDesc: "Murder", newCode: "223", newDesc: "Murder", mapType: "direct", chapter: "Offences affecting Human Body", notes: "No change" },
    { oldCode: "302", oldDesc: "Punishment for murder", newCode: "225", newDesc: "Punishment for murder", mapType: "direct", chapter: "Offences affecting Human Body", notes: "No change" },
    { oldCode: "304", oldDesc: "Punishment for culpable homicide not amounting to murder", newCode: "226", newDesc: "Punishment for culpable homicide", mapType: "direct", chapter: "Offences affecting Human Body", notes: "No change" },
    { oldCode: "304A", oldDesc: "Causing death by negligence", newCode: "227", newDesc: "Causing death by negligence", mapType: "modified", chapter: "Offences affecting Human Body", notes: "Punishment enhanced" },
    { oldCode: "304B", oldDesc: "Dowry death", newCode: "80", newDesc: "Dowry death", mapType: "direct", chapter: "Offences relating to Marriage", notes: "No change" },
    { oldCode: "306", oldDesc: "Abetment of suicide", newCode: "229", newDesc: "Abetment of suicide", mapType: "direct", chapter: "Offences affecting Human Body", notes: "No change" },
    { oldCode: "307", oldDesc: "Attempt to murder", newCode: "230", newDesc: "Attempt to murder", mapType: "direct", chapter: "Offences affecting Human Body", notes: "No change" },
    { oldCode: "323", oldDesc: "Punishment for voluntarily causing hurt", newCode: "243", newDesc: "Punishment for voluntarily causing hurt", mapType: "modified", chapter: "Offences affecting Human Body", notes: "Punishment enhanced" },
    { oldCode: "354", oldDesc: "Assault on woman to outrage modesty", newCode: "276", newDesc: "Assault on woman to outrage modesty", mapType: "direct", chapter: "Offences against Women", notes: "No change" },
    { oldCode: "354A", oldDesc: "Sexual harassment", newCode: "277", newDesc: "Sexual harassment", mapType: "direct", chapter: "Offences against Women", notes: "No change" },
    { oldCode: "376", oldDesc: "Punishment for rape", newCode: "306", newDesc: "Punishment for rape", mapType: "modified", chapter: "Offences against Women", notes: "Punishment enhanced" },
    { oldCode: "377", oldDesc: "Unnatural offences", newCode: "DELETED", newDesc: "Omitted", mapType: "omitted", chapter: "Sexual Offences", notes: "Partially struck down, omitted" },
    { oldCode: "378", oldDesc: "Theft", newCode: "315", newDesc: "Theft", mapType: "direct", chapter: "Offences against Property", notes: "No change" },
    { oldCode: "379", oldDesc: "Punishment for theft", newCode: "316", newDesc: "Punishment for theft", mapType: "modified", chapter: "Offences against Property", notes: "Punishment enhanced" },
    { oldCode: "383", oldDesc: "Extortion", newCode: "320", newDesc: "Extortion", mapType: "direct", chapter: "Offences against Property", notes: "No change" },
    { oldCode: "390", oldDesc: "Robbery", newCode: "327", newDesc: "Robbery", mapType: "direct", chapter: "Offences against Property", notes: "No change" },
    { oldCode: "391", oldDesc: "Dacoity", newCode: "328", newDesc: "Dacoity", mapType: "direct", chapter: "Offences against Property", notes: "No change" },
    { oldCode: "405", oldDesc: "Criminal breach of trust", newCode: "342", newDesc: "Criminal breach of trust", mapType: "direct", chapter: "Offences against Property", notes: "No change" },
    { oldCode: "415", oldDesc: "Cheating", newCode: "352", newDesc: "Cheating", mapType: "direct", chapter: "Offences against Property", notes: "No change" },
    { oldCode: "420", oldDesc: "Cheating and dishonestly inducing delivery of property", newCode: "357", newDesc: "Cheating and dishonestly inducing delivery of property", mapType: "modified", chapter: "Offences against Property", notes: "Punishment enhanced" },
    { oldCode: "441", oldDesc: "Criminal trespass", newCode: "378", newDesc: "Criminal trespass", mapType: "direct", chapter: "Offences against Property", notes: "No change" },
    { oldCode: "463", oldDesc: "Forgery", newCode: "400", newDesc: "Forgery", mapType: "modified", chapter: "Offences relating to Documents", notes: "Includes electronic records" },
    { oldCode: "465", oldDesc: "Punishment for forgery", newCode: "402", newDesc: "Punishment for forgery", mapType: "modified", chapter: "Offences relating to Documents", notes: "Punishment enhanced" },
    { oldCode: "497", oldDesc: "Adultery", newCode: "DELETED", newDesc: "Omitted", mapType: "omitted", chapter: "Offences relating to Marriage", notes: "Decriminalized by Supreme Court" },
    { oldCode: "498A", oldDesc: "Cruelty by husband or relatives", newCode: "85", newDesc: "Cruelty by husband or relatives", mapType: "direct", chapter: "Offences against Women", notes: "No change" },
    { oldCode: "499", oldDesc: "Defamation", newCode: "356", newDesc: "Defamation", mapType: "direct", chapter: "Offences affecting Reputation", notes: "No change" },
    { oldCode: "503", oldDesc: "Criminal intimidation", newCode: "351", newDesc: "Criminal intimidation", mapType: "direct", chapter: "Offences against Public Tranquillity", notes: "No change" },
    { oldCode: "509", oldDesc: "Word, gesture or act intended to insult modesty of a woman", newCode: "357", newDesc: "Word, gesture or act intended to insult modesty of a woman", mapType: "direct", chapter: "Offences against Women", notes: "No change" }
];

// CrPC → BNSS Data (Selected important sections)
export const crpcBnssData = [
    { oldCode: "1", oldDesc: "Short title, extent and commencement", newCode: "1", newDesc: "Short title, extent and commencement", mapType: "modified", chapter: "Preliminary", notes: "Act renamed to Bharatiya Nagarik Suraksha Sanhita, 2023" },
    { oldCode: "2", oldDesc: "Definitions", newCode: "2", newDesc: "Definitions", mapType: "modified", chapter: "Preliminary", notes: "Revised and expanded definitions" },
    { oldCode: "41", oldDesc: "Arrest without warrant", newCode: "35", newDesc: "When police may arrest without warrant", mapType: "modified", chapter: "Arrest", notes: "Expanded safeguards and grounds" },
    { oldCode: "41A", oldDesc: "Notice of appearance before police officer", newCode: "35(3)", newDesc: "Notice of appearance", mapType: "modified", chapter: "Arrest", notes: "Integrated provision" },
    { oldCode: "41B", oldDesc: "Procedure of arrest", newCode: "36", newDesc: "Procedure of arrest and duties", mapType: "modified", chapter: "Arrest", notes: "Digital safeguards introduced" },
    { oldCode: "46", oldDesc: "Arrest how made", newCode: "43", newDesc: "Arrest how made", mapType: "modified", chapter: "Arrest", notes: "Clarified use of force" },
    { oldCode: "50", oldDesc: "Person arrested to be informed of grounds", newCode: "47", newDesc: "Person informed of grounds and bail rights", mapType: "modified", chapter: "Arrest", notes: "Expanded rights" },
    { oldCode: "57", oldDesc: "Person arrested not to be detained more than 24 hours", newCode: "57", newDesc: "Detention not to exceed 24 hours", mapType: "direct", chapter: "Arrest", notes: "No change" },
    { oldCode: "61", oldDesc: "Form of summons", newCode: "63", newDesc: "Form of summons", mapType: "modified", chapter: "Process", notes: "Digital summons introduced" },
    { oldCode: "62", oldDesc: "Summons how served", newCode: "64", newDesc: "Service of summons", mapType: "modified", chapter: "Process", notes: "Electronic service allowed" },
    { oldCode: "82", oldDesc: "Proclamation for person absconding", newCode: "84", newDesc: "Proclamation for absconding person", mapType: "direct", chapter: "Proclamation and Attachment", notes: "No change" },
    { oldCode: "91", oldDesc: "Summons to produce document", newCode: "93", newDesc: "Summons to produce document or thing", mapType: "modified", chapter: "Process", notes: "Includes electronic records" },
    { oldCode: "93", oldDesc: "When search warrant may be issued", newCode: "95", newDesc: "When search warrant may be issued", mapType: "direct", chapter: "Search", notes: "No change" },
    { oldCode: "102", oldDesc: "Power of police officer to seize certain property", newCode: "104", newDesc: "Power to seize certain property", mapType: "modified", chapter: "Search", notes: "Includes electronic property" },
    { oldCode: "125", oldDesc: "Order for maintenance of wives, children and parents", newCode: "144", newDesc: "Order for maintenance", mapType: "modified", chapter: "Maintenance", notes: "Structure retained" },
    { oldCode: "144", oldDesc: "Power to issue order in urgent cases of nuisance", newCode: "163", newDesc: "Power to issue order in urgent cases", mapType: "modified", chapter: "Public Order", notes: "Wording simplified" },
    { oldCode: "154", oldDesc: "Information in cognizable cases", newCode: "173", newDesc: "Information in cognizable cases", mapType: "modified", chapter: "Investigation", notes: "Electronic FIR introduced" },
    { oldCode: "161", oldDesc: "Examination of witnesses by police", newCode: "180", newDesc: "Examination of witnesses", mapType: "modified", chapter: "Investigation", notes: "Digital recording permitted" },
    { oldCode: "164", oldDesc: "Recording of confessions and statements", newCode: "183", newDesc: "Recording of confessions and statements", mapType: "modified", chapter: "Investigation", notes: "Audio-video recording introduced" },
    { oldCode: "167", oldDesc: "Detention when investigation cannot be completed in 24 hours", newCode: "187", newDesc: "Procedure when investigation not completed in 24 hours", mapType: "modified", chapter: "Investigation", notes: "Time limits revised" },
    { oldCode: "173", oldDesc: "Report of police officer on completion of investigation", newCode: "193", newDesc: "Police report on completion of investigation", mapType: "modified", chapter: "Investigation", notes: "New timelines introduced" },
    { oldCode: "176", oldDesc: "Inquiry by Magistrate into cause of death", newCode: "196", newDesc: "Inquiry by Magistrate into cause of death", mapType: "modified", chapter: "Investigation", notes: "Videography provisions added" },
    { oldCode: "190", oldDesc: "Cognizance of offences by Magistrates", newCode: "210", newDesc: "Cognizance of offences by Magistrates", mapType: "modified", chapter: "Initiation of Proceedings", notes: "Procedure refined" },
    { oldCode: "200", oldDesc: "Examination of complainant", newCode: "220", newDesc: "Examination of complainant", mapType: "modified", chapter: "Initiation of Proceedings", notes: "Allows electronic recording" },
    { oldCode: "204", oldDesc: "Issue of process", newCode: "224", newDesc: "Issue of process", mapType: "modified", chapter: "Initiation of Proceedings", notes: "Includes electronic summons" },
    { oldCode: "207", oldDesc: "Supply to accused of copy of police report", newCode: "227", newDesc: "Supply of documents to accused", mapType: "modified", chapter: "Trial Preparation", notes: "Digital copies allowed" },
    { oldCode: "227", oldDesc: "Discharge", newCode: "250(2)", newDesc: "Discharge", mapType: "modified", chapter: "Trial before Court of Session", notes: "Prosecution review included" },
    { oldCode: "228", oldDesc: "Framing of charge", newCode: "247", newDesc: "Framing of charge", mapType: "direct", chapter: "Trial before Court of Session", notes: "No change" },
    { oldCode: "231", oldDesc: "Evidence for prosecution", newCode: "250", newDesc: "Evidence for prosecution", mapType: "modified", chapter: "Trial before Court of Session", notes: "Includes electronic evidence" },
    { oldCode: "235", oldDesc: "Judgment of acquittal or conviction", newCode: "254", newDesc: "Judgment of acquittal or conviction", mapType: "direct", chapter: "Trial before Court of Session", notes: "No change" },
    { oldCode: "260", oldDesc: "Power to try summarily", newCode: "279", newDesc: "Power to try summarily", mapType: "modified", chapter: "Summary Trials", notes: "Scope expanded" },
    { oldCode: "300", oldDesc: "Person once convicted or acquitted not to be tried again", newCode: "319", newDesc: "Protection against double jeopardy", mapType: "modified", chapter: "Judgment", notes: "Wording simplified" },
    { oldCode: "304", oldDesc: "Legal aid to accused at State expense", newCode: "323", newDesc: "Legal aid at State expense", mapType: "direct", chapter: "General Provisions", notes: "No change" },
    { oldCode: "306", oldDesc: "Tender of pardon to accomplice", newCode: "325", newDesc: "Tender of pardon to accomplice", mapType: "direct", chapter: "General Provisions", notes: "No change" },
    { oldCode: "309", oldDesc: "Power to postpone or adjourn proceedings", newCode: "328", newDesc: "Adjournment of proceedings", mapType: "modified", chapter: "General Provisions", notes: "Time-bound trials emphasized" },
    { oldCode: "313", oldDesc: "Power to examine the accused", newCode: "332", newDesc: "Examination of accused", mapType: "modified", chapter: "General Provisions", notes: "Allows electronic recording" },
    { oldCode: "320", oldDesc: "Compounding of offences", newCode: "339", newDesc: "Compounding of offences", mapType: "direct", chapter: "Compounding", notes: "No change" },
    { oldCode: "327", oldDesc: "Court to be open", newCode: "346", newDesc: "Open Court proceedings", mapType: "modified", chapter: "Miscellaneous", notes: "Includes virtual courts" },
    { oldCode: "436", oldDesc: "Bail in bailable offences", newCode: "478", newDesc: "In what cases bail to be taken", mapType: "direct", chapter: "Bail", notes: "Similar" },
    { oldCode: "438", oldDesc: "Anticipatory bail", newCode: "482", newDesc: "Direction for grant of bail", mapType: "modified", chapter: "Bail", notes: "Wider discretion" },
    { oldCode: "439", oldDesc: "Special powers of High Court and Sessions Court regarding bail", newCode: "483", newDesc: "Powers of High Court and Sessions Court", mapType: "direct", chapter: "Bail", notes: "No change" },
    { oldCode: "482", oldDesc: "Inherent powers of High Court", newCode: "528", newDesc: "Saving of inherent powers", mapType: "direct", chapter: "Miscellaneous", notes: "Same" }
];

// IEA → BSA Data (Selected important sections)
export const ieaBsaData = [
    { oldCode: "1", oldDesc: "Short title, extent and commencement", newCode: "1", newDesc: "Short title, application and commencement", mapType: "modified", chapter: "Preliminary", notes: "Territorial extent provision excluded" },
    { oldCode: "3", oldDesc: "Interpretation clause", newCode: "2", newDesc: "Definitions", mapType: "modified", chapter: "Preliminary", notes: "Converted into structured definitions" },
    { oldCode: "5", oldDesc: "Evidence of facts in issue and relevant facts", newCode: "3", newDesc: "Evidence may be given of facts in issue and relevant facts", mapType: "direct", chapter: "Relevancy", notes: "No change" },
    { oldCode: "6", oldDesc: "Relevancy of facts forming part of same transaction", newCode: "4", newDesc: "Relevancy of facts forming part of same transaction", mapType: "direct", chapter: "Relevancy", notes: "No change" },
    { oldCode: "7", oldDesc: "Facts which are the occasion, cause or effect", newCode: "5", newDesc: "Facts which are the occasion, cause or effect", mapType: "direct", chapter: "Relevancy", notes: "No change" },
    { oldCode: "8", oldDesc: "Motive, preparation and previous conduct", newCode: "6", newDesc: "Motive, preparation and conduct", mapType: "modified", chapter: "Relevancy", notes: "Wording simplified" },
    { oldCode: "9", oldDesc: "Facts necessary to explain or introduce relevant facts", newCode: "7", newDesc: "Facts necessary to explain or introduce relevant facts", mapType: "direct", chapter: "Relevancy", notes: "No change" },
    { oldCode: "10", oldDesc: "Things said or done by conspirator", newCode: "8", newDesc: "Things said or done by conspirator", mapType: "direct", chapter: "Relevancy", notes: "No change" },
    { oldCode: "11", oldDesc: "Facts not otherwise relevant are relevant if inconsistent", newCode: "9", newDesc: "Facts not otherwise relevant are relevant if inconsistent", mapType: "direct", chapter: "Relevancy", notes: "No change" },
    { oldCode: "12", oldDesc: "Facts showing existence of state of mind", newCode: "10", newDesc: "Facts showing existence of state of mind", mapType: "modified", chapter: "Relevancy", notes: "Illustrations updated" },
    { oldCode: "13", oldDesc: "Facts bearing on whether act was accidental or intentional", newCode: "11", newDesc: "Facts bearing on whether act was accidental or intentional", mapType: "modified", chapter: "Relevancy", notes: "Illustrations updated" },
    { oldCode: "17", oldDesc: "Admission defined", newCode: "15", newDesc: "Admission defined", mapType: "direct", chapter: "Admissions", notes: "No change" },
    { oldCode: "18", oldDesc: "Admissions by party to proceeding", newCode: "16", newDesc: "Admissions by party to proceeding", mapType: "direct", chapter: "Admissions", notes: "No change" },
    { oldCode: "24", oldDesc: "Confession caused by inducement, threat or promise", newCode: "23", newDesc: "Confession caused by inducement, threat, coercion or promise", mapType: "modified", chapter: "Confessions", notes: "Word 'coercion' added" },
    { oldCode: "25", oldDesc: "Confession to police officer not to be proved", newCode: "24", newDesc: "Confession to police officer not to be proved", mapType: "direct", chapter: "Confessions", notes: "No change" },
    { oldCode: "26", oldDesc: "Confession by accused while in custody of police", newCode: "25", newDesc: "Confession by accused while in custody of police", mapType: "direct", chapter: "Confessions", notes: "No change" },
    { oldCode: "27", oldDesc: "How much of information received from accused may be proved", newCode: "26", newDesc: "How much of information received from accused may be proved", mapType: "direct", chapter: "Confessions", notes: "No change" },
    { oldCode: "32", oldDesc: "Cases in which statement of relevant fact by person who is dead or cannot be found", newCode: "31", newDesc: "Statement of relevant fact by person who is dead or cannot be found", mapType: "modified", chapter: "Statements", notes: "Includes electronic records" },
    { oldCode: "34", oldDesc: "Entries in books of account", newCode: "33", newDesc: "Entries in books of account including electronic form", mapType: "modified", chapter: "Statements", notes: "Electronic records included" },
    { oldCode: "35", oldDesc: "Relevancy of entry in public record", newCode: "34", newDesc: "Relevancy of entry in public record", mapType: "direct", chapter: "Statements", notes: "No change" },
    { oldCode: "45", oldDesc: "Opinions of experts", newCode: "44", newDesc: "Opinions of experts", mapType: "modified", chapter: "Expert Opinion", notes: "Expanded scope to include modern fields" },
    { oldCode: "45A", oldDesc: "Opinion of Examiner of Electronic Evidence", newCode: "45", newDesc: "Opinion of Examiner of Electronic Evidence", mapType: "direct", chapter: "Expert Opinion", notes: "No change" },
    { oldCode: "47", oldDesc: "Opinion as to handwriting", newCode: "47", newDesc: "Opinion as to handwriting", mapType: "direct", chapter: "Expert Opinion", notes: "No change" },
    { oldCode: "65A", oldDesc: "Special provisions as to evidence relating to electronic record", newCode: "67", newDesc: "Special provisions as to evidence relating to electronic record", mapType: "direct", chapter: "Electronic Records", notes: "No substantial change" },
    { oldCode: "65B", oldDesc: "Admissibility of electronic records", newCode: "68", newDesc: "Admissibility of electronic records", mapType: "modified", chapter: "Electronic Records", notes: "Updated certificate requirements" },
    { oldCode: "74", oldDesc: "Public documents", newCode: "79", newDesc: "Public and private documents", mapType: "modified", chapter: "Public Documents", notes: "Private documents explicitly included" },
    { oldCode: "75", oldDesc: "Private documents", newCode: "79", newDesc: "Public and private documents", mapType: "merged", chapter: "Public Documents", notes: "Merged with Section 74" },
    { oldCode: "76", oldDesc: "Certified copies of public documents", newCode: "80", newDesc: "Certified copies of public documents", mapType: "direct", chapter: "Public Documents", notes: "No change" },
    { oldCode: "85", oldDesc: "Presumption as to powers of attorney", newCode: "89", newDesc: "Presumption as to powers of attorney", mapType: "modified", chapter: "Presumptions", notes: "Includes electronic authentication" },
    { oldCode: "88", oldDesc: "Presumption as to telegraphic messages", newCode: "95", newDesc: "Presumption as to electronic messages", mapType: "modified", chapter: "Presumptions", notes: "Expanded to electronic communication" },
    { oldCode: "90", oldDesc: "Presumption as to documents thirty years old", newCode: "97", newDesc: "Presumption as to documents thirty years old", mapType: "modified", chapter: "Presumptions", notes: "May include electronic records" },
    { oldCode: "90A", oldDesc: "Presumption as to electronic records five years old", newCode: "98", newDesc: "Presumption as to electronic records", mapType: "modified", chapter: "Presumptions", notes: "Expanded scope" },
    { oldCode: "101", oldDesc: "Burden of proof", newCode: "109", newDesc: "Burden of proof", mapType: "direct", chapter: "Burden of Proof", notes: "No change" },
    { oldCode: "102", oldDesc: "On whom burden of proof lies", newCode: "110", newDesc: "On whom burden of proof lies", mapType: "direct", chapter: "Burden of Proof", notes: "No change" },
    { oldCode: "105", oldDesc: "Burden of proving that case of accused comes within exceptions", newCode: "113", newDesc: "Burden of proving that case of accused comes within exceptions", mapType: "direct", chapter: "Burden of Proof", notes: "No change" },
    { oldCode: "106", oldDesc: "Burden of proving fact especially within knowledge", newCode: "114", newDesc: "Burden of proving fact especially within knowledge", mapType: "direct", chapter: "Burden of Proof", notes: "No change" },
    { oldCode: "112", oldDesc: "Birth during marriage, conclusive proof of legitimacy", newCode: "120", newDesc: "Birth during marriage, conclusive proof of legitimacy", mapType: "direct", chapter: "Burden of Proof", notes: "No change" },
    { oldCode: "113B", oldDesc: "Presumption as to dowry death", newCode: "123", newDesc: "Presumption as to dowry death", mapType: "direct", chapter: "Presumptions", notes: "No change" },
    { oldCode: "114", oldDesc: "Court may presume existence of certain facts", newCode: "124", newDesc: "Court may presume existence of certain facts", mapType: "modified", chapter: "Presumptions", notes: "Illustrations updated" },
    { oldCode: "114A", oldDesc: "Presumption as to absence of consent in certain prosecutions", newCode: "125", newDesc: "Presumption as to absence of consent", mapType: "direct", chapter: "Presumptions", notes: "No change" },
    { oldCode: "115", oldDesc: "Estoppel", newCode: "126", newDesc: "Estoppel", mapType: "direct", chapter: "Estoppel", notes: "No change" },
    { oldCode: "118", oldDesc: "Who may testify", newCode: "129", newDesc: "Who may testify", mapType: "direct", chapter: "Witnesses", notes: "No change" },
    { oldCode: "119", oldDesc: "Witness unable to communicate verbally", newCode: "130", newDesc: "Witness unable to communicate verbally", mapType: "modified", chapter: "Witnesses", notes: "Includes modern communication methods" },
    { oldCode: "120", oldDesc: "Parties to civil suit and their spouses as witnesses", newCode: "131", newDesc: "Parties to civil suit and their spouses as witnesses", mapType: "direct", chapter: "Witnesses", notes: "No change" },
    { oldCode: "121", oldDesc: "Judges and Magistrates", newCode: "132", newDesc: "Judges and Magistrates", mapType: "direct", chapter: "Witnesses", notes: "No change" },
    { oldCode: "122", oldDesc: "Communications during marriage", newCode: "133", newDesc: "Communications during marriage", mapType: "direct", chapter: "Witnesses", notes: "No change" },
    { oldCode: "123", oldDesc: "Evidence as to affairs of State", newCode: "134", newDesc: "Evidence as to affairs of State", mapType: "direct", chapter: "Witnesses", notes: "No change" },
    { oldCode: "126", oldDesc: "Professional communications", newCode: "137", newDesc: "Professional communications", mapType: "modified", chapter: "Witnesses", notes: "Expanded to include modern professional relationships" },
    { oldCode: "133", oldDesc: "Accomplice", newCode: "144", newDesc: "Accomplice", mapType: "direct", chapter: "Witnesses", notes: "No change" },
    { oldCode: "134", oldDesc: "Number of witnesses", newCode: "145", newDesc: "Number of witnesses", mapType: "direct", chapter: "Witnesses", notes: "No change" },
    { oldCode: "137", oldDesc: "Examination-in-chief, cross-examination and re-examination", newCode: "148", newDesc: "Examination-in-chief, cross-examination and re-examination", mapType: "direct", chapter: "Examination of Witnesses", notes: "No change" },
    { oldCode: "138", oldDesc: "Order of examinations", newCode: "149", newDesc: "Order of examinations", mapType: "direct", chapter: "Examination of Witnesses", notes: "No change" },
    { oldCode: "141", oldDesc: "Leading questions", newCode: "152", newDesc: "Leading questions", mapType: "direct", chapter: "Examination of Witnesses", notes: "No change" },
    { oldCode: "145", oldDesc: "Cross-examination as to previous statements in writing", newCode: "156", newDesc: "Cross-examination as to previous statements", mapType: "direct", chapter: "Examination of Witnesses", notes: "No change" },
    { oldCode: "154", oldDesc: "Question by party to his own witness", newCode: "165", newDesc: "Question by party to his own witness", mapType: "direct", chapter: "Examination of Witnesses", notes: "No change" },
    { oldCode: "155", oldDesc: "Impeaching credit of witness", newCode: "166", newDesc: "Impeaching credit of witness", mapType: "direct", chapter: "Examination of Witnesses", notes: "No change" },
    { oldCode: "157", oldDesc: "Former statements of witness may be proved to corroborate", newCode: "168", newDesc: "Former statements of witness to corroborate", mapType: "direct", chapter: "Examination of Witnesses", notes: "No change" },
    { oldCode: "159", oldDesc: "Refreshing memory", newCode: "170", newDesc: "Refreshing memory", mapType: "direct", chapter: "Examination of Witnesses", notes: "No change" },
    { oldCode: "165", oldDesc: "Judge's power to put questions or order production", newCode: "176", newDesc: "Judge's power to put questions or order production", mapType: "direct", chapter: "Examination of Witnesses", notes: "No change" }
];

// Helper function to get dataset by type
export const getDatasetByType = (type) => {
    if (type === "IPC") {
        return ipcBnsData.map(item => ({ 
            ...item, 
            oldLabel: `IPC ${item.oldCode}`, 
            newLabel: item.newCode === "DELETED" ? "🗑️ Omitted" : `BNS ${item.newCode}`, 
            typeLabel: "IPC" 
        }));
    }
    if (type === "CRPC") {
        return crpcBnssData.map(item => ({ 
            ...item, 
            oldLabel: `CrPC ${item.oldCode}`, 
            newLabel: item.newCode === "DELETED" ? "Omitted" : `BNSS ${item.newCode}`, 
            typeLabel: "CrPC" 
        }));
    }
    if (type === "IEA") {
        return ieaBsaData.map(item => ({ 
            ...item, 
            oldLabel: `IEA ${item.oldCode}`, 
            newLabel: item.newCode === "DELETED" ? "Omitted" : `BSA ${item.newCode}`, 
            typeLabel: "IEA" 
        }));
    }
    return [];
};