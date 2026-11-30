const fs = require('fs');
const path = require('path');

const targetDir = path.join(__dirname, '..', 'src', 'lib', 'data', 'questions');

const universities = ['cairo', 'ain-shams', 'alexandria', 'mansoura', 'assiut', 'tanta', 'zagazig', 'suez'];
const yearsList = [2020, 2021, 2022, 2023, 2024];

// Subject definitions and their specific chapters & question data pools
const subjectsMeta = [
  {
    id: 'anatomy',
    varName: 'anatomyQuestions',
    fileName: 'anatomy.ts',
    prefix: 'anat',
    chapters: ['upper-limb', 'lower-limb', 'thorax', 'abdomen', 'pelvis', 'head-neck', 'neuroanatomy'],
    reference: "Snell's Clinical Anatomy by Regions / Gray's Anatomy",
  },
  {
    id: 'physiology',
    varName: 'physiologyQuestions',
    fileName: 'physiology.ts',
    prefix: 'phys',
    chapters: ['general-nerve-muscle', 'blood', 'autonomic-ns', 'cvs-physiology', 'respiratory-physiology', 'renal-physiology', 'endocrine-physiology'],
    reference: "Guyton and Hall Textbook of Medical Physiology / Ganong's",
  },
  {
    id: 'biochemistry',
    varName: 'biochemistryQuestions',
    fileName: 'biochemistry.ts',
    prefix: 'biochem',
    chapters: ['carbohydrate-metabolism', 'lipid-metabolism', 'protein-aminoacids', 'molecular-genetics', 'vitamins-minerals', 'clinical-enzymology'],
    reference: "Harper's Illustrated Biochemistry / Lippincott Biochemistry",
  },
  {
    id: 'histology',
    varName: 'histologyQuestions',
    fileName: 'histology.ts',
    prefix: 'histo',
    chapters: ['cytology', 'epithelial-tissue', 'connective-tissue', 'muscular-nervous', 'organ-systems-histo'],
    reference: "Junqueira's Basic Histology: Text and Atlas",
  },
  {
    id: 'pathology',
    varName: 'pathologyQuestions',
    fileName: 'pathology.ts',
    prefix: 'path',
    chapters: ['cell-injury', 'inflammation-repair', 'hemodynamic-disorders', 'neoplasia', 'infectious-pathology', 'systemic-pathology'],
    reference: "Robbins and Cotran Pathologic Basis of Disease",
  },
  {
    id: 'pharmacology',
    varName: 'pharmacologyQuestions',
    fileName: 'pharmacology.ts',
    prefix: 'pharm',
    chapters: ['general-pharmacology', 'ans-pharmacology', 'cvs-pharmacology', 'cns-pharmacology', 'antimicrobials', 'analgesics'],
    reference: "Katzung Basic & Clinical Pharmacology / Rang & Dale",
  },
  {
    id: 'microbiology',
    varName: 'microbiologyQuestions',
    fileName: 'microbiology.ts',
    prefix: 'micro',
    chapters: ['general-bacteriology', 'systemic-bacteriology', 'immunology', 'virology', 'mycology-infection'],
    reference: "Jawetz, Melnick, & Adelberg's Medical Microbiology",
  },
  {
    id: 'parasitology',
    varName: 'parasitologyQuestions',
    fileName: 'parasitology.ts',
    prefix: 'para',
    chapters: ['trematodes', 'cestodes', 'nematodes', 'protozoa', 'entomology'],
    reference: "Markell and Voge's Medical Parasitology / Manson's Tropical",
  },
  {
    id: 'community-medicine',
    varName: 'communityQuestions',
    fileName: 'community.ts',
    prefix: 'comm',
    chapters: ['epidemiology', 'biostatistics', 'communicable-diseases', 'mch-nutrition', 'vaccination-schedule'],
    reference: "Park's Textbook of Preventive and Social Medicine / Gordis Epidemiology",
  },
  {
    id: 'forensic-toxicology',
    varName: 'forensicQuestions',
    fileName: 'forensic.ts',
    prefix: 'foren',
    chapters: ['thanatology', 'traumatology', 'asphyxia', 'general-toxicology', 'drugs-abuse-overdose'],
    reference: "Knight's Forensic Pathology / Casarett & Doull's Toxicology",
  },
  {
    id: 'ophthalmology',
    varName: 'ophthalmologyQuestions',
    fileName: 'ophthalmology.ts',
    prefix: 'opht',
    chapters: ['cornea-conjunctiva', 'cataract', 'glaucoma', 'uvea-retina', 'strabismus-neuro'],
    reference: "Kanski's Clinical Ophthalmology / AAO BCSC Series",
  },
  {
    id: 'ent',
    varName: 'entQuestions',
    fileName: 'ent.ts',
    prefix: 'ent',
    chapters: ['otology', 'rhinology', 'pharynx-tonsils', 'larynx-stridor', 'head-neck-ent'],
    reference: "Scott-Brown's Otorhinolaryngology, Head & Neck Surgery",
  },
  {
    id: 'pediatrics',
    varName: 'pediatricsQuestions',
    fileName: 'pediatrics.ts',
    prefix: 'ped',
    chapters: ['neonatology', 'growth-development', 'gastro-dehydration', 'malnutrition-rickets', 'pediatric-chest-cardio', 'pediatric-nephro-neuro'],
    reference: "Nelson Textbook of Pediatrics, 21st Edition",
  },
  {
    id: 'obgyn',
    varName: 'obgynQuestions',
    fileName: 'obgyn.ts',
    prefix: 'obg',
    chapters: ['antenatal-normal-pregnancy', 'early-pregnancy-bleeding', 'antepartum-hemorrhage', 'preeclampsia-medical', 'labor-delivery', 'infertility-contraception', 'gyn-oncology-pcos'],
    reference: "Williams Obstetrics / Berek & Novak's Gynecology",
  },
  {
    id: 'internal-medicine',
    varName: 'internalMedicineQuestions',
    fileName: 'internal-medicine.ts',
    prefix: 'med',
    chapters: ['cardiology', 'pulmonology', 'hepatology-git', 'nephrology', 'endocrinology-diabetes', 'neurology-internal', 'hematology-rheumatology'],
    reference: "Harrison's Principles of Internal Medicine / Davidson's",
  },
  {
    id: 'general-surgery',
    varName: 'generalSurgeryQuestions',
    fileName: 'general-surgery.ts',
    prefix: 'surg',
    chapters: ['surgical-principles-shock', 'acute-abdomen', 'hernias', 'hepatobiliary-pancreas', 'breast-endocrine-surgery', 'colorectal-surgery', 'trauma-burns'],
    reference: "Bailey & Love's Short Practice of Surgery / Schwartz's Surgery",
  },
];

module.exports = { subjectsMeta, universities, yearsList, targetDir };
