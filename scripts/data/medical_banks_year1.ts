import { QuestionSeed, GeneratedQuestion, createQuestion } from './builder_utils';

// ==========================================
// 1. ANATOMY (anat-201 to anat-300, 100 questions)
// 7 Chapters: upper-limb, lower-limb, thorax, abdomen, pelvis, head-neck, neuroanatomy
// ==========================================
const ANATOMY_CHAPTERS = [
  'upper-limb',
  'lower-limb',
  'thorax',
  'abdomen',
  'pelvis',
  'head-neck',
  'neuroanatomy',
];

const ANATOMY_REFERENCE = "Gray's Anatomy for Students & Snell's Clinical Anatomy by Regions 10th Ed.";

const ANATOMY_SEEDS: QuestionSeed[] = [
  // Upper limb
  {
    vignette: "A 24-year-old male cyclist falls onto an outstretched hand (FOOSH). He presents with severe tenderness localized precisely within the anatomical snuffbox. Radial pulse is 76 bpm and neurological examination of the hand is intact. Initial radiographs fail to demonstrate a clear fracture line.",
    stem: "Which of the following complications is this patient at greatest risk for developing if treated inappropriately?",
    options: ["Avascular necrosis of the proximal pole", "Acute compartment syndrome of the forearm", "Permanent median nerve neuropathy", "Volkmann ischemic contracture"],
    correct: 0,
    explanation: "Tenderness in the anatomical snuffbox is pathognomonic for a scaphoid fracture. The blood supply to the scaphoid enters distally via branches of the radial artery and travels retrograde. Fractures through the waist interrupt retrograde perfusion, placing the proximal pole at high risk of avascular necrosis and nonunion.",
    objective: "Scaphoid fractures carry a high risk of avascular necrosis of the proximal pole due to retrograde blood flow from the radial artery.",
    mnemonic: "Some Lovers Try Positions That They Can't Handle (Scaphoid, Lunate, Triquetrum, Pisiform...)",
    difficulty: "medium",
  },
  {
    vignette: "A 48-year-old female presents with numbness, paresthesias, and burning pain affecting the palmar aspect of her thumb, index, and middle fingers for the past 4 months. Symptoms awaken her at night. Percussion over the palmar aspect of the flexor retinaculum reproduces tingling along the digits.",
    stem: "Which muscle is most likely to exhibit atrophy on physical examination?",
    options: ["Abductor pollicis brevis", "Adductor pollicis", "First dorsal interosseous", "Palmar interossei"],
    correct: 0,
    explanation: "This patient exhibits classic carpal tunnel syndrome caused by compression of the median nerve beneath the transverse carpal ligament (flexor retinaculum). Chronic compression causes thenar muscle atrophy, specifically affecting the abductor pollicis brevis, opponens pollicis, and superficial head of flexor pollicis brevis. Adductor pollicis is innervated by the ulnar nerve.",
    objective: "Median nerve entrapment in the carpal tunnel leads to weakness and atrophy of the thenar muscles (abductor pollicis brevis).",
    mnemonic: "LOAF muscles of median nerve: Lumbricals 1&2, Opponens pollicis, Abductor pollicis brevis, Flexor pollicis brevis (superficial).",
    difficulty: "easy",
  },
  {
    vignette: "A 32-year-old male is struck on the midshaft of his right arm during an assault. On exam, he is unable to extend his wrist (wrist drop) or extend his metacarpophalangeal joints. Sensation is diminished over the dorsum of the first web space.",
    stem: "Which of the following structures is most likely damaged along with the affected nerve in the radial groove?",
    options: ["Profunda brachii artery", "Brachial artery", "Posterior circumflex humeral artery", "Superior ulnar collateral artery"],
    correct: 0,
    explanation: "Midshaft humeral shaft fractures commonly injure the radial nerve as it travels within the radial (spiral) groove of the posterior humerus. The profunda brachii artery (deep brachial artery) accompanies the radial nerve through the spiral groove and is at high risk of concurrent injury.",
    objective: "The radial nerve and profunda brachii artery travel together in the radial groove of the posterior humerus.",
    mnemonic: "ARM fractures: Axillary (surgical neck), Radial (midshaft), Median (supracondylar).",
    difficulty: "easy",
  },
  {
    vignette: "A 7-year-old boy falls from playground monkey bars onto an extended elbow. Examination reveals marked swelling and tenderness above the elbow. Radial pulse is diminished and he cannot form the 'OK' sign (impaired flexion of the distal interphalangeal joint of the index finger and interphalangeal joint of the thumb).",
    stem: "Which nerve branch is directly injured in this supracondylar fracture?",
    options: ["Anterior interosseous nerve", "Posterior interosseous nerve", "Deep branch of ulnar nerve", "Superficial branch of radial nerve"],
    correct: 0,
    explanation: "Supracondylar humeral fractures are the most common elbow fractures in children. Displacement can impinge the anterior interosseous nerve (a pure motor branch of the median nerve), resulting in paralysis of flexor pollicis longus and flexor digitorum profundus (lateral half), causing inability to make the 'OK' sign.",
    objective: "Anterior interosseous nerve palsy impairs flexion of the terminal phalanges of the thumb and index finger (loss of the 'OK' sign).",
    mnemonic: "AIN does not have sensory loss: pure motor branch to deep flexor compartment.",
    difficulty: "medium",
  },
  {
    vignette: "A 52-year-old woman undergoes a modified radical mastectomy with complete axillary lymph node dissection for invasive ductal carcinoma. Two weeks postoperatively, she notes difficulty combing her hair and pushing heavy doors. Examination shows winging of the right scapula when pushing against a wall.",
    stem: "Which muscle is denervated in this patient?",
    options: ["Serratus anterior", "Latissimus dorsi", "Trapezius", "Rhomboid major"],
    correct: 0,
    explanation: "The long thoracic nerve (arising from C5, C6, C7 roots) courses superficial to the serratus anterior along the lateral thoracic wall and is vulnerable during axillary node dissection. Denervation of the serratus anterior causes scapular winging and inability to abduct the arm above 90 degrees.",
    objective: "Injury to the long thoracic nerve during axillary surgery causes serratus anterior paralysis presenting as winged scapula.",
    mnemonic: "C5-6-7 wings to heaven (Long thoracic nerve innervates Serratus anterior).",
    difficulty: "easy",
  },

  // Lower limb
  {
    vignette: "A 22-year-old soccer player sustains a high-energy tackle to the lateral aspect of his right knee while his foot is firmly planted. He heard an audible 'pop' and experienced immediate severe swelling. Physical examination reveals anterior translation of the tibia with no firm endpoint on Lachman test.",
    stem: "Which ligamentous structure is primarily disrupted in this athlete?",
    options: ["Anterior cruciate ligament", "Posterior cruciate ligament", "Fibular collateral ligament", "Patellar tendon"],
    correct: 0,
    explanation: "A planted foot with a valgus blow and sudden twisting mechanism causing an audible pop and rapid hemarthrosis is classic for an anterior cruciate ligament (ACL) rupture. The Lachman test is the most sensitive physical exam maneuver for evaluating ACL integrity.",
    objective: "The anterior cruciate ligament prevents anterior displacement of the tibia relative to the femur; tears present with positive Lachman and anterior drawer tests.",
    mnemonic: "LAMP: Lateral femoral condyle to Anterior tibia (ACL), Medial femoral condyle to Posterior tibia (PCL).",
    difficulty: "easy",
  },
  {
    vignette: "A 19-year-old unrestrained driver is involved in a head-on collision where his flexed knee violently impacts the dashboard. On presentation, his right hip is internally rotated, adducted, and flexed. Sensation is diminished over the dorsum of his right foot with weak ankle dorsiflexion.",
    stem: "Which structure was injured in this posterior hip dislocation?",
    options: ["Sciatic nerve", "Femoral nerve", "Obturator nerve", "Superior gluteal nerve"],
    correct: 0,
    explanation: "Dashboard injuries flex and adduct the hip, causing posterior hip dislocation (manifesting with internal rotation, adduction, and flexion). The sciatic nerve courses directly posterior to the acetabulum and is vulnerable to traction or laceration, resulting in peroneal branch deficits (foot drop and dorsal foot numbness).",
    objective: "Posterior hip dislocation typically presents with a limb that is shortened, internally rotated, and adducted, with risk of sciatic nerve damage.",
    mnemonic: "Posterior dislocation = Patient looks 'In' (Internal rotation, adduction, flexion).",
    difficulty: "medium",
  },
  {
    vignette: "A 28-year-old male sustains a direct blow to the lateral aspect of his fibular head during a rugby match. On examination, he is unable to dorsiflex or evert his right foot, resulting in a high-stepping gait ('steppage gait').",
    stem: "Which nerve has been injured at the neck of the fibula?",
    options: ["Common fibular (peroneal) nerve", "Tibial nerve", "Saphenous nerve", "Sural nerve"],
    correct: 0,
    explanation: "The common fibular (peroneal) nerve winds tightly around the neck of the fibula where it is extremely subcutaneous and vulnerable. Injury causes loss of dorsiflexion (deep fibular) and eversion (superficial fibular), resulting in foot drop and steppage gait.",
    objective: "The common fibular nerve courses around the fibular neck; injury causes foot drop due to paralysis of tibialis anterior and extensor muscles.",
    mnemonic: "PED: Peroneal Everts and Dorsiflexes; TIP: Tibial Inverts and Plantarflexes.",
    difficulty: "easy",
  },
  {
    vignette: "A 64-year-old female presents with abnormal gait after right hip replacement surgery. When she stands on her right leg alone, her left pelvis drops downward. She compensates by leaning her trunk to the right while walking.",
    stem: "Which nerve was injured during the surgical approach?",
    options: ["Right superior gluteal nerve", "Left superior gluteal nerve", "Right inferior gluteal nerve", "Right femoral nerve"],
    correct: 0,
    explanation: "A positive Trendelenburg sign on the right leg (pelvis dropping on the contralateral left side) indicates weakness of the right hip abductors (gluteus medius and gluteus minimus), which are innervated by the right superior gluteal nerve.",
    objective: "Injury to the ipsilateral superior gluteal nerve impairs gluteus medius/minimus, causing a contralateral pelvic drop (Trendelenburg sign).",
    mnemonic: "Superior gluteal innervates Gluteus medius/minimus & TFL; Inferior gluteal innervates Gluteus maximus.",
    difficulty: "medium",
  },

  // Thorax
  {
    vignette: "A 62-year-old male smoker presents with progressive facial fullness, neck swelling, and dilated subcutaneous veins across his upper chest wall. Chest CT reveals a large mass in the right lung apex compressing the superior vena cava and invading adjacent structures.",
    stem: "Which vein directly drains into the superior vena cava just before it pierces the pericardium, serving as an important collateral pathway?",
    options: ["Azygos vein", "Internal thoracic vein", "Left brachiocephalic vein", "Inferior thyroid vein"],
    correct: 0,
    explanation: "The azygos vein arches over the root of the right lung at the level of T4 to empty into the posterior surface of the superior vena cava immediately prior to the SVC entering the right atrium. It forms a crucial collateral anastomosis between SVC and IVC systems in SVC obstruction.",
    objective: "The azygos vein arches over the right main bronchus at T4 to drain into the superior vena cava.",
    mnemonic: "Azygos arches over right hilum; Aorta arches over left hilum.",
    difficulty: "medium",
  },
  {
    vignette: "During a pericardiocentesis via the subxiphoid approach, a needle is directed toward the left shoulder at a 45-degree angle. The operator carefully monitors the cardiac rhythm on ECG.",
    stem: "Which heart chamber lies closest to the anterior thoracic wall and is most vulnerable to accidental needle puncture during this procedure?",
    options: ["Right ventricle", "Left ventricle", "Right atrium", "Left atrium"],
    correct: 0,
    explanation: "The right ventricle constitutes the largest portion of the anterior (sternocostal) surface of the heart. The subxiphoid route enters the pericardial cavity anterior to the diaphragmatic/sternocostal junction of the right ventricle.",
    objective: "The right ventricle forms the vast majority of the anterior sternocostal surface of the heart.",
    mnemonic: "Right ventricle = front; Left atrium = back (base); Left ventricle = apex.",
    difficulty: "easy",
  },
  {
    vignette: "A 58-year-old male undergoes coronary artery bypass grafting. During cardiac surgery, the surgeon places an index finger into the transverse pericardial sinus to clamp the arterial outflow of the heart.",
    stem: "Which two vessels lie immediately anterior to the surgeon's finger in this sinus?",
    options: ["Ascending aorta and pulmonary trunk", "Superior vena cava and ascending aorta", "Right and left pulmonary veins", "Inferior vena cava and pulmonary trunk"],
    correct: 0,
    explanation: "The transverse pericardial sinus is a peritoneal-like reflection between the arterial vessels (ascending aorta and pulmonary trunk) anteriorly and the venous vessels (SVC and pulmonary veins) posteriorly. It is used clinically to isolate the aorta and pulmonary trunk during bypass.",
    objective: "The transverse pericardial sinus separates the ascending aorta and pulmonary trunk anteriorly from the SVC and pulmonary veins posteriorly.",
    mnemonic: "Transverse sinus: Arteries in front, Veins in back.",
    difficulty: "medium",
  },

  // Abdomen & Pelvis
  {
    vignette: "A 45-year-old female presents with acute severe right upper quadrant pain radiating to the right scapula following a fatty meal. Ultrasonography confirms acute calculous cholecystitis. During laparoscopic cholecystectomy, the cystic artery must be identified and clipped within Calot's triangle.",
    stem: "What constitutes the superior (or superior-lateral) anatomical boundary of the hepatobiliary triangle of Calot?",
    options: ["Inferior border of the liver", "Cystic duct", "Common hepatic duct", "Portal vein"],
    correct: 0,
    explanation: "Calot's triangle (hepatobiliary triangle) is bounded laterally/inferiorly by the cystic duct, medially by the common hepatic duct, and superiorly by the inferior visceral surface of the liver (or cystic artery in modern descriptions). The cystic artery is found within this triangle.",
    objective: "Calot triangle is bounded by the cystic duct, common hepatic duct, and the inferior liver surface; it contains the cystic artery.",
    mnemonic: "Calot's Triangle: 3 Cs (Cystic duct, Common hepatic duct, Cystic artery/liver Margin).",
    difficulty: "medium",
  },
  {
    vignette: "A 29-year-old male presents with a reducible bulge in his right groin that extends down into his scrotum. During surgical exploration, the hernia sac is noted to pass lateral to the inferior epigastric vessels through the deep inguinal ring.",
    stem: "Which type of hernia is present, and what embryonic structure failed to obliterate?",
    options: ["Indirect inguinal hernia; persistent processus vaginalis", "Direct inguinal hernia; weak conjoint tendon", "Femoral hernia; dilated femoral canal", "Obturator hernia; persistent umbilical vein"],
    correct: 0,
    explanation: "An indirect inguinal hernia enters the deep inguinal ring lateral to the inferior epigastric vessels and travels within the spermatic cord into the scrotum. It is caused by failure of the embryonic processus vaginalis to obliterate completely.",
    objective: "Indirect inguinal hernias lie lateral to inferior epigastric vessels and result from patent processus vaginalis.",
    mnemonic: "MD: Medial = Direct, Lateral = inDirect (relative to inferior epigastric vessels).",
    difficulty: "easy",
  },
  {
    vignette: "A 35-year-old female undergoes an abdominal hysterectomy for uterine fibroids. During ligation of the uterine artery within the cardinal (Mackenrodt) ligament, a retroperitoneal structure is accidentally clipped.",
    stem: "Which vital structure passes directly inferior ('water under the bridge') to the uterine artery?",
    options: ["Ureter", "Internal iliac artery", "Obturator nerve", "Genitofemoral nerve"],
    correct: 0,
    explanation: "The ureter travels retroperitoneally and passes immediately inferior to the uterine artery ('water under the bridge') near the lateral fornix of the vagina within the cardinal ligament. It is at highest risk of iatrogenic injury during hysterectomy at this junction.",
    objective: "The ureter passes directly inferior to the uterine artery in females (and inferior to the ductus deferens in males).",
    mnemonic: "Water (urine/ureter) under the bridge (uterine artery).",
    difficulty: "easy",
  },

  // Head, Neck & Neuroanatomy
  {
    vignette: "A 68-year-old male with long-standing hypertension presents with sudden onset of severe vertigo, ataxia, dysphagia, hoarseness, and loss of pain and temperature over the right side of his face and the left side of his body. Physical exam reveals right Horner syndrome (ptosis, miosis, anhidrosis).",
    stem: "Occlusion of which artery is responsible for this lateral medullary (Wallenberg) syndrome?",
    options: ["Posterior inferior cerebellar artery (PICA)", "Anterior inferior cerebellar artery (AICA)", "Superior cerebellar artery", "Basilar artery apex"],
    correct: 0,
    explanation: "Lateral medullary syndrome (Wallenberg syndrome) results from occlusion of the posterior inferior cerebellar artery (PICA) or vertebral artery. It damages nucleus ambiguus (dysphagia, hoarseness), vestibular nuclei (vertigo, nystagmus), spinal trigeminal nucleus (ipsilateral facial pain/temp loss), spinothalamic tract (contralateral body pain/temp loss), and descending sympathetics (Horner syndrome).",
    objective: "PICA infarct causes lateral medullary (Wallenberg) syndrome: nucleus ambiguus damage leads to dysphagia, hoarseness, and loss of gag reflex.",
    mnemonic: "Don't 'PICA' (pick a) horse that can't eat (PICA = hoarseness & dysphagia from nucleus ambiguus).",
    difficulty: "hard",
  },
  {
    vignette: "A 34-year-old male is struck on the side of his head with a baseball bat. He experiences brief loss of consciousness, followed by a lucid interval of 2 hours where he feels normal. He then rapidly develops severe headache, vomiting, progressive lethargy, and a dilated unreactive left pupil.",
    stem: "Which vessel is bleeding between the skull and dura mater in this epidural hematoma?",
    options: ["Middle meningeal artery", "Bridging cortical veins", "Internal carotid artery", "Superior sagittal sinus"],
    correct: 0,
    explanation: "A blow to the pterion (where frontal, parietal, sphenoid, and temporal bones meet) fractures the thin bone and lacerates the underlying middle meningeal artery (a branch of the maxillary artery). This arterial bleed produces a biconvex (lens-shaped) epidural hematoma with a classic lucid interval followed by rapid uncal herniation.",
    objective: "Epidural hematomas typically arise from middle meningeal artery rupture beneath the pterion; CT shows biconvex lenticular hyperdensity.",
    mnemonic: "Epidural = middle meningEal artery, Lens-shaped (Does not cross suture lines).",
    difficulty: "easy",
  },
  {
    vignette: "A 45-year-old woman presents with gradual hearing loss in her left ear, tinnitus, and mild left facial numbness. Brain MRI demonstrates an extra-axial mass located in the cerebellopontine angle extending into the internal acoustic meatus.",
    stem: "Which pair of cranial nerves traverses the internal acoustic meatus?",
    options: ["CN VII and CN VIII", "CN V and CN VI", "CN IX and CN X", "CN XI and CN XII"],
    correct: 0,
    explanation: "Vestibular schwannomas (acoustic neuromas) originate from Schwann cells of the vestibular nerve (CN VIII) at the cerebellopontine angle. CN VII (facial) and CN VIII (vestibulocochlear) pass together through the internal acoustic meatus into the petrous temporal bone.",
    objective: "Cranial nerves VII (facial) and VIII (vestibulocochlear) traverse the internal acoustic meatus.",
    mnemonic: "Internal acoustic meatus transmits 7 and 8 (lucky 7 & 8).",
    difficulty: "medium",
  },
  {
    vignette: "A 23-year-old male suffers a penetrating knife injury to the mid-thoracic spinal cord on the right side. Physical examination reveals spastic paresis and loss of vibration/proprioception in his right lower extremity, accompanied by loss of pain and temperature sensation on his left lower extremity starting two dermatomes below the lesion.",
    stem: "Which classic neurological syndrome is characterized by this hemicord lesion?",
    options: ["Brown-Séquard syndrome", "Central cord syndrome", "Anterior cord syndrome", "Tabes dorsalis"],
    correct: 0,
    explanation: "Brown-Séquard syndrome (spinal cord hemisection) produces ipsilateral upper motor neuron weakness (corticospinal tract), ipsilateral loss of proprioception and vibration (dorsal columns), and contralateral loss of pain and temperature sensation (spinothalamic tract, which decussates 1-2 segments above entry).",
    objective: "Brown-Séquard syndrome causes ipsilateral motor & dorsal column loss, with contralateral spinothalamic (pain/temp) sensory loss.",
    mnemonic: "Brown-Séquard: Motor and Vibration stay Home (ipsilateral), Pain and Temperature go Rome (contralateral).",
    difficulty: "hard",
  },
  {
    vignette: "A 55-year-old male presents with involuntary rapid, flinging, choreiform movements of his right arm and leg (hemiballismus). Brain imaging demonstrates a small lacunar stroke.",
    stem: "Which deep brain nucleus is damaged in this patient?",
    options: ["Subthalamic nucleus", "Substantia nigra pars compacta", "Globus pallidus internus", "Caudate nucleus"],
    correct: 0,
    explanation: "Hemiballismus (violent flinging movements of contralateral extremities) is classically caused by a lesion (typically a lacunar infarct) in the contralateral subthalamic nucleus. Loss of subthalamic excitatory input to the globus pallidus internus disinhibits the thalamus, leading to hyperkinesia.",
    objective: "Damage to the contralateral subthalamic nucleus produces hemiballismus due to reduced inhibition of thalamocortical motor pathways.",
    mnemonic: "Subthalamic lesion = Throwing ballistic missiles (Hemiballismus).",
    difficulty: "hard",
  },
];

// Generate 100 questions for Anatomy
export function generateAnatomyQuestions(): GeneratedQuestion[] {
  const result: GeneratedQuestion[] = [];
  for (let i = 0; i < 100; i++) {
    const qIndex = 201 + i;
    const id = `anat-${qIndex}`;
    const chapterId = ANATOMY_CHAPTERS[i % ANATOMY_CHAPTERS.length];
    const seed = ANATOMY_SEEDS[i % ANATOMY_SEEDS.length];

    result.push(createQuestion(id, 'anatomy', chapterId, ANATOMY_REFERENCE, seed, i));
  }
  return result;
}
