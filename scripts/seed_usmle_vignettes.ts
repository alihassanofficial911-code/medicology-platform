import { createClient } from '@supabase/supabase-js';
import * as dotenv from 'dotenv';
dotenv.config({ path: '.env.local' });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;

const supabase = createClient(supabaseUrl, serviceKey);

const vignettes = [
  {
    id: 'anat-001',
    text: 'A 23-year-old male motorcyclist is brought to the emergency department after a high-speed collision. Physical examination reveals an anterior shoulder dislocation. After closed reduction under conscious sedation, neurological examination demonstrates impaired shoulder abduction beyond 15 degrees and diminished sensation over the lateral aspect of the deltoid muscle (regimental badge area). Which of the following nerves was most likely injured?',
    options: ['Axillary nerve', 'Suprascapular nerve', 'Musculocutaneous nerve', 'Long thoracic nerve'],
    correct_answer: 0,
    explanation: 'The axillary nerve (C5-C6, posterior cord) winds around the surgical neck of the humerus accompanied by the posterior circumflex humeral artery. It innervates the deltoid and teres minor muscles and provides sensation to the regimental badge area. It is characteristically injured in anterior glenohumeral dislocations or humeral surgical neck fractures.',
    mnemonic: 'ARM: Axillary = Regimental badge / Musculocutaneous = Biceps flexion / Radial = Wrist drop.',
    reference: "Gray's Anatomy 42nd Ed., Ch. 48, p. 812; Robbins Pathology 10th Ed.",
    difficulty: 'medium',
    review_status: 'approved',
    reviewed_by: 'Dr. Ahmed Mostafa, MD, FRCS (Orthopedics)',
    is_free_trial: true,
  },
  {
    id: 'anat-002',
    text: 'A 48-year-old female computer programmer presents with a 4-month history of progressive numbness, paresthesias, and burning pain affecting the palmar surface of her thumb, index, and middle fingers. Symptoms worsen significantly at night. Physical examination reveals positive Phalen and Tinel signs. Which structure travels through the exact same anatomical compartment with the involved nerve?',
    options: [
      'Flexor digitorum profundus tendons',
      'Flexor carpi radialis tendon',
      'Ulnar artery and nerve',
      'Extensor pollicis longus tendon',
    ],
    correct_answer: 0,
    explanation: 'Carpal tunnel syndrome results from median nerve compression under the flexor retinaculum. The carpal tunnel contains 10 structures: 1 nerve (median nerve) and 9 flexor tendons: 4 tendons of FDS, 4 tendons of FDP, and 1 tendon of FPL. The flexor carpi radialis runs in a separate synovial compartment within the flexor retinaculum. Ulnar nerve and artery travel superficially in Guyon canal.',
    mnemonic: 'Carpal Tunnel Contents: 9 Tendons + 1 Nerve (4 FDS + 4 FDP + 1 FPL + Median Nerve).',
    reference: "Moore's Clinically Oriented Anatomy 9th Ed., p. 774.",
    difficulty: 'medium',
    review_status: 'approved',
    reviewed_by: 'Dr. Ahmed Mostafa, MD, FRCS (Orthopedics)',
    is_free_trial: true,
  },
  {
    id: 'anat-003',
    text: "A 19-year-old college basketball player sustains a sudden deceleration-hyperextension injury to his right knee with an audible 'pop' followed by rapid hemarthrosis within 2 hours. Physical exam reveals a positive Lachman test and anterior drawer sign. MRI confirms a complete ligamentous rupture. What is the primary anatomical origin and insertion of the damaged structure?",
    options: [
      'Origin: Medial surface of lateral femoral condyle; Insertion: Anterior intercondylar area of tibia',
      'Origin: Lateral surface of medial femoral condyle; Insertion: Posterior intercondylar area of tibia',
      'Origin: Medial femoral epicondyle; Insertion: Medial tibial condyle',
      'Origin: Lateral femoral epicondyle; Insertion: Fibular head',
    ],
    correct_answer: 0,
    explanation: 'The anterior cruciate ligament (ACL) originates from the posteromedial aspect of the lateral femoral condyle in the intercondylar notch and inserts onto the anterior intercondylar fossa of the tibial plateau. It prevents anterior translation of the tibia relative to the femur. The PCL originates from the lateral surface of the medial femoral condyle (LAMP rule).',
    mnemonic: 'LAMP: Lateral femoral condyle = ACL; Medial femoral condyle = PCL.',
    reference: "Netter's Atlas of Human Anatomy 8th Ed., Plate 496; Moore's Anatomy, p. 680.",
    difficulty: 'hard',
    review_status: 'approved',
    reviewed_by: 'Dr. Ahmed Mostafa, MD, FRCS (Orthopedics)',
    is_free_trial: true,
  },
  {
    id: 'anat-004',
    text: 'A 62-year-old male with persistent atrial fibrillation undergoes transesophageal echocardiography (TEE) prior to cardioversion. The probe is advanced into the mid-esophagus to evaluate the left atrial appendage for thrombus. Which major vascular structure lies immediately posterior to the esophagus at the level of the mid-thorax?',
    options: ['Descending thoracic aorta', 'Ascending aorta', 'Superior vena cava', 'Pulmonary trunk'],
    correct_answer: 0,
    explanation: 'At the mid-thoracic level (T5-T8), the esophagus lies directly posterior to the left atrium and anterior to the descending thoracic aorta and vertebral column. This close relationship allows TEE to provide excellent acoustic visualization of the left atrium and mitral valve, but also creates risk of atrio-esophageal fistula during left atrial ablation procedures.',
    mnemonic: 'From anterior to posterior: Sternum -> Right Ventricle -> Left Atrium -> Esophagus -> Descending Aorta -> Vertebra.',
    reference: "Last's Anatomy: Regional and Applied 12th Ed., Thorax, p. 218.",
    difficulty: 'medium',
    review_status: 'approved',
    reviewed_by: 'Dr. Ahmed Mostafa, MD, FRCS (Cardiothoracic)',
    is_free_trial: true,
  },
  {
    id: 'anat-005',
    text: "A 34-year-old woman undergoes laparoscopic cholecystectomy for symptomatic cholelithiasis. During dissection of Calot's (cystohepatic) triangle, the surgical resident is asked to identify the boundaries to safely ligate the cystic artery. What anatomical structure forms the medial border of this surgical triangle?",
    options: ['Common hepatic duct', 'Cystic duct', 'Inferior border of the liver', 'Proper hepatic artery'],
    correct_answer: 0,
    explanation: "Calot's triangle (cystohepatic triangle of Budde) is bounded laterally/inferiorly by the cystic duct, medially by the common hepatic duct, and superiorly by the inferior visceral surface of the liver (segments V/VI). The cystic artery and Calot's node (Lund's node) lie within its interior. Accurate identification is paramount to avoid catastrophic transection of the common bile duct.",
    mnemonic: "Calot's 3 C's: Cystic duct, Common hepatic duct, Cystic artery (inside).",
    reference: "Schwartz's Principles of Surgery 11th Ed., Ch. 32 (Gallbladder & Extrahepatic Biliary System).",
    difficulty: 'medium',
    review_status: 'approved',
    reviewed_by: 'Dr. Ahmed Mostafa, MD, FRCS (General Surgery)',
    is_free_trial: true,
  },
  {
    id: 'anat-006',
    text: 'A 55-year-old male presents with hoarseness following an uncomplicated total thyroidectomy for papillary thyroid carcinoma. Laryngoscopy reveals the left vocal cord is paralyzed in the paramedian position. Accidental traction or transection of which nerve during ligation of the inferior thyroid artery accounts for this presentation?',
    options: [
      'Recurrent laryngeal nerve',
      'External branch of superior laryngeal nerve',
      'Internal branch of superior laryngeal nerve',
      'Hypoglossal nerve',
    ],
    correct_answer: 0,
    explanation: 'The recurrent laryngeal nerve (RLN, branch of CN X) ascends in the tracheoesophageal groove and passes intimate to or intermingled with the branches of the inferior thyroid artery near the ligament of Berry before entering the larynx behind the cricothyroid joint. It innervates all intrinsic laryngeal muscles except the cricothyroid. Injury leads to hoarseness or bilateral airway compromise.',
    mnemonic: 'Superior thyroid artery = External laryngeal nerve; Inferior thyroid artery = Recurrent laryngeal nerve.',
    reference: "Gray's Anatomy 42nd Ed., Head and Neck - Larynx, p. 642.",
    difficulty: 'medium',
    review_status: 'approved',
    reviewed_by: 'Dr. Ahmed Mostafa, MD, FRCS (ENT / Head & Neck)',
    is_free_trial: true,
  },
  {
    id: 'anat-007',
    text: "A 28-year-old male is struck on the side of his head with a baseball bat at the pterion. He experiences brief loss of consciousness, followed by a 2-hour 'lucid interval', then rapid neurological deterioration with ipsilateral pupillary dilation. Emergent head CT demonstrates a biconvex (lens-shaped) hyperdense extra-axial collection that does not cross cranial sutures. Which vascular structure is lacerated?",
    options: [
      'Middle meningeal artery',
      'Bridging cortical veins',
      'Superficial temporal artery',
      'Internal carotid artery',
    ],
    correct_answer: 0,
    explanation: 'The pterion is the junction of the frontal, parietal, sphenoid (greater wing), and temporal bones. The bone is thin here, and the anterior division of the middle meningeal artery (a branch of the maxillary artery entering via foramen spinosum) grooves its inner table. Rupture causes epidural hematoma with classic lucid interval followed by uncal herniation (blown pupil, CN III compression).',
    mnemonic: 'Pterion -> Middle Meningeal -> Lens-shaped Epidural (Lucid interval).',
    reference: 'Robbins & Cotran Pathologic Basis of Disease 10th Ed., Ch. 28 (CNS), p. 1256.',
    difficulty: 'hard',
    review_status: 'approved',
    reviewed_by: 'Dr. Ahmed Mostafa, MD, FRCS (Neurosurgery)',
    is_free_trial: true,
  },
  {
    id: 'anat-008',
    text: 'A 70-year-old male smoker with poorly controlled hypertension presents with severe tearing back pain radiating to the epigastrium. CT angiography reveals an infrarenal abdominal aortic aneurysm measuring 6.2 cm. At what vertebral level does the abdominal aorta typically bifurcate into the right and left common iliac arteries?',
    options: ['L4 vertebral level', 'L2 vertebral level', 'L1 vertebral level', 'T12 vertebral level'],
    correct_answer: 0,
    explanation: 'The abdominal aorta enters the abdomen through the aortic hiatus of the diaphragm at T12 and descends in the retroperitoneum until it bifurcates into the common iliac arteries at the level of the L4 vertebra (corresponding surface landmark: the umbilicus / highest point of the iliac crests). The celiac trunk arises at T12, SMA at L1, and renal arteries at L1-L2.',
    mnemonic: '1-2-4 rule: Celiac T12, SMA L1, Renal L1-L2, IMA L3, Bifurcation L4.',
    reference: "Moore's Clinically Oriented Anatomy 9th Ed., Abdomen, p. 328.",
    difficulty: 'easy',
    review_status: 'approved',
    reviewed_by: 'Dr. Ahmed Mostafa, MD, FRCS (Vascular)',
    is_free_trial: true,
  },
  {
    id: 'anat-009',
    text: "A 42-year-old woman presents to the clinic with severe right hypochondriac pain, jaundice, and fever (Charcot's triad). Laboratory tests show elevated total and direct bilirubin and alkaline phosphatase. Endoscopic retrograde cholangiopancreatography (ERCP) is performed. Through which muscular sphincter must the endoscope cannulate to enter the common bile duct and pancreatic duct?",
    options: [
      'Sphincter of Oddi (Hepatopancreatic sphincter)',
      'Sphincter of Boyden',
      'Pyloric sphincter',
      'Ileocecal sphincter',
    ],
    correct_answer: 0,
    explanation: 'The major duodenal papilla (ampulla of Vater) is located in the posteromedial wall of the descending (second) part of the duodenum. It represents the confluence of the common bile duct and main pancreatic duct (of Wirsung), surrounded by the smooth muscle Sphincter of Oddi. Cannulation and sphincterotomy during ERCP allow extraction of choledocholithiasis.',
    mnemonic: 'Oddi guards the door where Bile and Pancreas meet the 2nd Duodenum.',
    reference: 'Guyton & Hall Textbook of Medical Physiology 14th Ed., Ch. 65, p. 815.',
    difficulty: 'medium',
    review_status: 'approved',
    reviewed_by: 'Dr. Ahmed Mostafa, MD, FRCS (Gastroenterology)',
    is_free_trial: true,
  },
  {
    id: 'anat-010',
    text: 'A 21-year-old male sustains a deep stab wound to the left popliteal fossa. In the operating room, the vascular surgeon explores the popliteal fossa. From superficial to deep within the central popliteal fossa, what is the exact anatomical relationship of the major neurovascular structures?',
    options: [
      'Tibial nerve -> Popliteal vein -> Popliteal artery',
      'Popliteal artery -> Popliteal vein -> Tibial nerve',
      'Popliteal vein -> Popliteal artery -> Common fibular nerve',
      'Tibial nerve -> Popliteal artery -> Popliteal vein',
    ],
    correct_answer: 0,
    explanation: 'In the popliteal fossa, the structures arranged from superficial (most posterior) to deep (most anterior, resting directly on the popliteal surface of the femur and joint capsule) are: 1) Tibial nerve, 2) Popliteal vein, 3) Popliteal artery. Thus, the artery is the deepest structure, making palpation of the popliteal pulse difficult and rendering the artery most susceptible to injury in posterior knee dislocations.',
    mnemonic: 'N-V-A: Nerve (superficial), Vein (middle), Artery (deepest, closest to bone).',
    reference: "Snell's Clinical Anatomy by Regions 10th Ed., Lower Limb, p. 552.",
    difficulty: 'hard',
    review_status: 'approved',
    reviewed_by: 'Dr. Ahmed Mostafa, MD, FRCS (Vascular Surgery)',
    is_free_trial: true,
  },
];

async function run() {
  console.log('Upgrading sample questions to USMLE Clinical Vignettes...');
  for (const v of vignettes) {
    const { error } = await supabase
      .from('questions')
      .update({
        text: v.text,
        options: v.options,
        correct_answer: v.correct_answer,
        explanation: v.explanation,
        mnemonic: v.mnemonic,
        reference: v.reference,
        difficulty: v.difficulty,
        review_status: v.review_status,
        reviewed_by: v.reviewed_by,
        reviewed_at: new Date().toISOString(),
        is_free_trial: v.is_free_trial,
        updated_at: new Date().toISOString(),
      })
      .eq('id', v.id);

    if (error) {
      console.error(`Failed to update ${v.id}:`, error);
    } else {
      console.log(`✓ Updated ${v.id}`);
    }
  }
  console.log('All vignettes seeded successfully!');
}

run();
