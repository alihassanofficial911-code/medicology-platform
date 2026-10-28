export interface ClinicalSeed {
  topic: string;
  stem: string;
  vignette: string;
  options: [string, string, string, string];
  correct: number;
  explanation: string;
  objective: string;
  mnemonic: string;
}

export interface ChapterDefinition {
  id: string;
  seeds: ClinicalSeed[];
}

export interface SubjectDefinition {
  id: string;
  prefix: string;
  reference: string;
  chapters: ChapterDefinition[];
}

export const YEAR1_SUBJECTS: SubjectDefinition[] = [
  // ----------------------------------------------------
  // ANATOMY (anat)
  // ----------------------------------------------------
  {
    id: 'anatomy',
    prefix: 'anat',
    reference: "Gray's Anatomy for Students & Snell's Clinical Anatomy by Regions 10th Ed.",
    chapters: [
      {
        id: 'upper-limb',
        seeds: [
          {
            topic: 'Scaphoid fracture avascular necrosis',
            stem: 'Which of the following is the most likely long-term complication if this fracture is not immobilized promptly?',
            vignette: 'A {AGE}-year-old {GENDER} falls onto an outstretched hand (FOOSH). Physical examination reveals pinpoint tenderness over the anatomical snuffbox. Vitals show BP {BP} mmHg, HR {HR} bpm. Initial plain radiographs do not reveal a displaced fracture line.',
            options: ['Avascular necrosis of the proximal pole', 'Carpal tunnel syndrome', 'Volkmann ischemic contracture', 'Ulnar claw deformity'],
            correct: 0,
            explanation: 'The scaphoid receives its blood supply from branches of the radial artery entering distally and traveling retrograde to the proximal pole. Fractures through the waist interrupt retrograde arterial perfusion, placing the proximal pole at high risk of avascular necrosis and nonunion.',
            objective: 'Scaphoid fractures carry a high risk of avascular necrosis of the proximal pole due to retrograde blood flow from the radial artery.',
            mnemonic: 'Some Lovers Try Positions (Scaphoid, Lunate, Triquetrum, Pisiform)',
          },
          {
            topic: 'Supracondylar fracture & Anterior Interosseous Nerve',
            stem: 'Which neurological deficit is most likely to be observed on targeted physical examination?',
            vignette: 'A 7-year-old child falls from playground monkey bars onto an extended elbow. Exam reveals marked supracondylar swelling and tenderness. Radial pulse is palpable. Neurological testing of the upper extremity is conducted.',
            options: ['Impaired flexion of the thumb and index finger terminal phalanges (inability to make the "OK" sign)', 'Loss of sensation over the hypothenar eminence', 'Inability to extend the wrist (wrist drop)', 'Winged scapula'],
            correct: 0,
            explanation: 'Supracondylar fractures of the humerus can displace and impinge the anterior interosseous nerve (a pure motor branch of the median nerve), resulting in paralysis of flexor pollicis longus and the lateral half of flexor digitorum profundus, causing loss of the "OK" pinch sign.',
            objective: 'Anterior interosseous nerve injury impairs flexion of the distal interphalangeal joints of the index finger and thumb without sensory deficit.',
            mnemonic: 'AIN = Pure motor, no sensory loss (OK sign test).',
          },
        ],
      },
      {
        id: 'lower-limb',
        seeds: [
          {
            topic: 'Common fibular (peroneal) nerve injury',
            stem: 'Which of the following physical examination findings is most characteristic of this nerve lesion?',
            vignette: 'A {AGE}-year-old {GENDER} is tackled across the lateral aspect of the right knee during an athletic match. On examination, there is localized swelling over the fibular neck. Vital signs are normal.',
            options: ['Foot drop with loss of eversion and dorsal foot sensation', 'Loss of plantarflexion and absent Achilles reflex', 'Inability to adduct the thigh', 'Trendelenburg sign'],
            correct: 0,
            explanation: 'The common fibular (peroneal) nerve winds around the fibular neck subcutaneously. Trauma here leads to paralysis of the anterior and lateral compartment muscles (tibialis anterior, peronei), causing foot drop and steppage gait, with sensory loss over the dorsum of the foot.',
            objective: 'Common fibular nerve injury at the fibular neck causes foot drop (impaired dorsiflexion) and impaired foot eversion.',
            mnemonic: 'PED: Peroneal Everts and Dorsiflexes; TIP: Tibial Inverts and Plantarflexes.',
          },
          {
            topic: 'Femoral neck fracture & Medial circumflex femoral artery',
            stem: 'Which arterial vessel provides the primary blood supply to the femoral head and is most threatened by this fracture?',
            vignette: 'An 82-year-old female trips on a rug at home and lands heavily on her right hip. On arrival, her right leg is shortened and externally rotated. Radiographs confirm a displaced intracapsular femoral neck fracture.',
            options: ['Medial circumflex femoral artery', 'Obturator artery branch to ligamentum teres', 'Inferior gluteal artery', 'Deep external pudendal artery'],
            correct: 0,
            explanation: 'The medial circumflex femoral artery (via retinacular vessels) provides the vast majority of the arterial supply to the adult femoral head. Intracapsular femoral neck fractures frequently tear these retinacular vessels, leading to ischemic necrosis of the femoral head.',
            objective: 'Intracapsular femoral neck fractures threaten the medial circumflex femoral artery, predisposing to avascular necrosis of the femoral head.',
            mnemonic: 'Medial circumflex = Main blood supply to femoral head.',
          },
        ],
      },
      {
        id: 'thorax',
        seeds: [
          {
            topic: 'Azygos vein anatomy & arch',
            stem: 'Over which anatomical structure does the azygos vein arch before terminating in the superior vena cava?',
            vignette: 'A {AGE}-year-old {GENDER} undergoes thoracic CT evaluation following blunt chest trauma. The radiologist notes clear delineation of the posterior mediastinal vascular anatomy.',
            options: ['Right main bronchus at T4', 'Left pulmonary artery', 'Esophagus at T10', 'Thoracic duct at T1'],
            correct: 0,
            explanation: 'The azygos vein ascends through the posterior mediastinum, passes through the aortic hiatus of the diaphragm, and arches anteriorly over the root of the right lung (specifically superior to the right main bronchus) at the level of T4 to drain into the superior vena cava.',
            objective: 'The azygos vein arches over the right main bronchus at T4 to enter the superior vena cava.',
            mnemonic: 'Azygos arches over Right lung hilum; Aortic arch arches over Left lung hilum.',
          },
        ],
      },
      {
        id: 'abdomen',
        seeds: [
          {
            topic: 'Epiploic foramen of Winslow boundaries',
            stem: 'What structure forms the anterior boundary of the epiploic foramen (omental foramen)?',
            vignette: 'During exploratory laparotomy for a ruptured hepatic laceration, a surgeon performs the Pringle maneuver by compressing the hepatoduodenal ligament at the epiploic foramen of Winslow to control hemorrhage.',
            options: ['Hepatoduodenal ligament (portal triad)', 'Inferior vena cava', 'Caudate lobe of liver', 'First part of duodenum'],
            correct: 0,
            explanation: 'The epiploic foramen of Winslow connects the greater peritoneal sac to the lesser sac (omental bursa). Its anterior boundary is the hepatoduodenal ligament (containing the portal triad: proper hepatic artery, common bile duct, and portal vein).',
            objective: 'The portal triad within the hepatoduodenal ligament forms the anterior border of the epiploic foramen of Winslow.',
            mnemonic: 'Pringle maneuver compresses the anterior border of the foramen of Winslow (portal triad).',
          },
        ],
      },
      {
        id: 'pelvis',
        seeds: [
          {
            topic: 'Ureter and Uterine artery relationship',
            stem: 'What is the precise anatomical relationship between the ureter and the uterine artery at the base of the broad ligament?',
            vignette: 'A 42-year-old female undergoes abdominal hysterectomy for symptomatic uterine leiomyomas. The surgeon identifies the uterine artery near the lateral fornix of the vagina within the cardinal (Mackenrodt) ligament.',
            options: ['The ureter passes directly inferior to the uterine artery', 'The ureter passes directly superior to the uterine artery', 'The ureter runs strictly anterior to the round ligament', 'The ureter pierces the uterine cervix'],
            correct: 0,
            explanation: 'The ureter runs retroperitoneally down the pelvis and passes directly inferior to the uterine artery near the cervix ("water under the bridge"). Inadvertent ligation of the ureter during hysterectomy is a classic surgical hazard.',
            objective: 'The ureter passes inferior to the uterine artery in females (and inferior to the vas deferens in males).',
            mnemonic: 'Water (ureter) flows under the bridge (uterine artery).',
          },
        ],
      },
      {
        id: 'head-neck',
        seeds: [
          {
            topic: 'Middle meningeal artery and pterion',
            stem: 'Which underlying arterial vessel is most likely lacerated by a skull fracture across this suture junction?',
            vignette: 'A {AGE}-year-old {GENDER} is struck on the temple during a bicycle collision. After a brief loss of consciousness, there is a 2-hour lucid interval followed by rapidly declining mental status and ipsilateral pupillary dilatation.',
            options: ['Middle meningeal artery', 'Superficial temporal artery', 'Internal carotid artery', 'Superior sagittal sinus'],
            correct: 0,
            explanation: 'The pterion marks the junction of the frontal, parietal, temporal, and greater wing of the sphenoid bones. Fracture of this thin pterionic bone lacerates the anterior division of the middle meningeal artery (from the maxillary artery), producing an acute epidural hematoma.',
            objective: 'Epidural hematomas result from middle meningeal artery rupture deep to the pterion, presenting with a lucid interval and biconvex hyperdensity on CT.',
            mnemonic: 'Epidural = Middle meningEal artery, Lens-shaped, Does not cross suture lines.',
          },
        ],
      },
      {
        id: 'neuroanatomy',
        seeds: [
          {
            topic: 'Brown-Séquard syndrome (Hemicord lesion)',
            stem: 'Which clinical sensory-motor combination below the level of the injury is expected?',
            vignette: 'A {AGE}-year-old {GENDER} suffers a penetrating stab wound causing complete hemisection of the right thoracic spinal cord at the T8 vertebral level.',
            options: ['Ipsilateral motor weakness & proprioceptive loss with contralateral pain/temperature loss', 'Contralateral motor weakness & ipsilateral pain/temperature loss', 'Bilateral total loss of vibration and touch', 'Complete preservation of motor function with saddle anesthesia'],
            correct: 0,
            explanation: 'Spinal cord hemisection (Brown-Séquard syndrome) damages the uncrossed lateral corticospinal tract (ipsilateral spastic paralysis) and uncrossed dorsal columns (ipsilateral loss of vibration/proprioception), while damaging the spinothalamic tract which decussates 1-2 segments above, causing contralateral loss of pain/temp.',
            objective: 'Brown-Séquard syndrome causes ipsilateral motor & dorsal column loss, and contralateral loss of pain and temperature sensation.',
            mnemonic: 'Brown-Séquard: Motor and Vibration stay Home (ipsilateral), Pain and Temperature go Rome (contralateral).',
          },
        ],
      },
    ],
  },

  // ----------------------------------------------------
  // PHYSIOLOGY (phys)
  // ----------------------------------------------------
  {
    id: 'physiology',
    prefix: 'phys',
    reference: 'Guyton and Hall Textbook of Medical Physiology 14th Ed.',
    chapters: [
      {
        id: 'general-nerve-muscle',
        seeds: [
          {
            topic: 'Action potential ion channels',
            stem: 'The rapid upstroke (depolarization phase) of the neuronal action potential is primarily mediated by which mechanism?',
            vignette: 'During an electrophysiology laboratory experiment, intracellular recording of a peripheral mammalian axon shows an abrupt change in membrane potential from -70 mV to +35 mV upon reaching threshold.',
            options: ['Inrush of sodium ions through voltage-gated Na+ channels', 'Outflow of potassium ions through delayed rectifier K+ channels', 'Inward calcium flux via T-type Ca2+ channels', 'Activation of electrogenic Na+/K+ ATPase pumps'],
            correct: 0,
            explanation: 'The rapid depolarization upstroke of the neuronal action potential is produced by the opening of voltage-gated sodium channels upon reaching threshold (-55 mV), driving sodium into the cell down its steep chemical and electrical gradient.',
            objective: 'Neuronal action potential depolarization is driven by inward Na+ current through voltage-gated sodium channels.',
            mnemonic: 'Na+ rushes In to depolarize, K+ flows Out to repolarize.',
          },
        ],
      },
      {
        id: 'blood',
        seeds: [
          {
            topic: 'Erythropoietin regulation & hypoxia',
            stem: 'Which specialized cell population is the primary sensor and source of erythropoietin production in response to hypoxia?',
            vignette: 'A {AGE}-year-old mountaineer ascends to high altitude (4,200 meters). Within 48 hours, arterial blood gas shows PaO2 54 mmHg. Serum erythropoietin levels rise significantly above baseline.',
            options: ['Renal peritubular interstitial fibroblasts', 'Juxtaglomerular granular cells', 'Hepatic Kupffer cells', 'Pulmonary alveolar type II pneumocytes'],
            correct: 0,
            explanation: 'Erythropoietin (EPO) is synthesized and secreted predominantly (90%) by renal peritubular interstitial fibroblasts in the inner renal cortex in response to tissue hypoxia mediated by hypoxia-inducible factor 1-alpha (HIF-1α).',
            objective: 'Renal peritubular interstitial cells produce erythropoietin in response to reduced tissue oxygen tension.',
            mnemonic: 'EPO is produced by Peritubular fibroblasts in the kidneys.',
          },
        ],
      },
      {
        id: 'autonomic-ns',
        seeds: [
          {
            topic: 'Baroreceptor reflex mechanism',
            stem: 'A sudden change from supine to upright posture leads to which compensatory physiological response via the baroreflex?',
            vignette: 'A healthy {AGE}-year-old {GENDER} stands up rapidly from a reclining examination bed. Transient gravitational venous pooling in the lower extremities decreases venous return and stroke volume.',
            options: ['Decreased carotid sinus nerve firing leading to increased sympathetic outflow', 'Increased glossopharyngeal firing leading to vagal bradycardia', 'Decreased plasma renin activity', 'Selective parasympathetic vasoconstriction'],
            correct: 0,
            explanation: 'Orthostasis decreases stretch on arterial baroreceptors in the carotid sinus and aortic arch, reducing afferent signals via CN IX and X to the solitary nucleus. This disinhibits the sympathetic vasomotor center, increasing heart rate and systemic vascular resistance.',
            objective: 'Decreased baroreceptor stretch reduces afferent firing, triggering compensatory sympathetic stimulation and parasympathetic withdrawal.',
            mnemonic: 'Low pressure = Low baroreceptor firing = High sympathetic compensation.',
          },
        ],
      },
      {
        id: 'cvs-physiology',
        seeds: [
          {
            topic: 'Frank-Starling law & Preload',
            stem: 'According to the Frank-Starling relationship, an increase in ventricular end-diastolic volume directly produces which physiological result?',
            vignette: 'An intravenous bolus of 500 mL normal saline is administered to a dehydrated patient with BP {BP} mmHg and HR {HR} bpm. Cardiac output and stroke volume increase promptly.',
            options: ['Increased stroke volume due to optimal actin-myosin overlap', 'Decreased myocardial contractility due to afterload reduction', 'Shortening of the PR interval', 'Decreased ventricular wall tension'],
            correct: 0,
            explanation: 'The Frank-Starling mechanism states that increasing end-diastolic volume (preload) stretches cardiac myocytes toward optimal sarcomere length (2.2 micrometers), increasing troponin C sensitivity to calcium and generating a stronger force of contraction and greater stroke volume.',
            objective: 'Increased preload stretches myocytes toward optimal sarcomere length, increasing stroke volume (Frank-Starling law).',
            mnemonic: 'More filling in diastole = More ejection in systole (Frank-Starling).',
          },
        ],
      },
      {
        id: 'respiratory-physiology',
        seeds: [
          {
            topic: 'Oxygen-Hemoglobin dissociation curve shift',
            stem: 'Which of the following physiological alterations shifts the oxygen-hemoglobin dissociation curve to the right (Bohr effect)?',
            vignette: 'During strenuous anaerobic exercise, the temperature of exercising skeletal muscle increases to 39°C, and local tissue pH falls to 7.15 due to lactic acid accumulation.',
            options: ['Increased 2,3-bisphosphoglycerate (2,3-BPG), H+, CO2, and temperature', 'Decreased 2,3-BPG, hypothermia, and alkalosis', 'Presence of fetal hemoglobin (HbF)', 'Methemoglobin formation'],
            correct: 0,
            explanation: 'A rightward shift of the oxygen-hemoglobin dissociation curve indicates decreased hemoglobin affinity for O2, promoting oxygen unloading to metabolically active tissues. Causes include increased CO2, acidity (low pH), 2,3-BPG, and elevated temperature.',
            objective: 'A right shift of the oxyhemoglobin curve (fostering O2 delivery) is caused by CADET face Right: CO2, Acidity, 2,3-DPG, Exercise, Temp.',
            mnemonic: 'CADET face Right: CO2, Acidity/Acid, DPG (2,3-BPG), Exercise, Temperature.',
          },
        ],
      },
      {
        id: 'renal-physiology',
        seeds: [
          {
            topic: 'Glomerular filtration rate & Filtration fraction',
            stem: 'Selective constriction of the efferent arteriole produces which change in GFR and Filtration Fraction (FF)?',
            vignette: 'An infusion of low-dose angiotensin II is administered in an animal renal physiology trial, preferentially constricting the efferent arteriole.',
            options: ['Increased GFR and increased Filtration Fraction (FF)', 'Decreased GFR and decreased Filtration Fraction', 'Increased renal plasma flow (RPF) and unchanged GFR', 'Decreased glomerular capillary hydrostatic pressure'],
            correct: 0,
            explanation: 'Constriction of the efferent arteriole increases glomerular capillary hydrostatic pressure (PGC), which increases GFR while decreasing renal plasma flow (RPF). Because Filtration Fraction = GFR / RPF, FF increases substantially.',
            objective: 'Efferent arteriolar constriction increases glomerular hydrostatic pressure, increasing GFR and Filtration Fraction.',
            mnemonic: 'Efferent constriction = Exit blocked = Pressure rises = GFR and FF increase.',
          },
        ],
      },
      {
        id: 'endocrine-physiology',
        seeds: [
          {
            topic: 'Antidiuretic Hormone (ADH) / Vasopressin mechanism',
            stem: 'Through which cellular mechanism does ADH increase water reabsorption in the collecting ducts?',
            vignette: 'A patient with severe dehydration has high plasma osmolarity (305 mOsm/kg). High circulating levels of arginine vasopressin (ADH) act upon the principal cells of the renal medullary collecting ducts.',
            options: ['Insertion of aquaporin-2 channels into the apical luminal membrane via V2 receptors and cAMP', 'Opening of apical epithelial sodium channels (ENaC) via mineralocorticoid receptors', 'Stimulation of the Na+/K+/2Cl- cotransporter in the thick ascending limb', 'Direct inhibition of parathyroid hormone'],
            correct: 0,
            explanation: 'Vasopressin binds to basolateral V2 Gs-protein coupled receptors on principal cells, activating adenylyl cyclase and protein kinase A, causing intracellular vesicles containing aquaporin-2 water channels to fuse with the apical luminal membrane.',
            objective: 'ADH binds V2 receptors to insert aquaporin-2 water channels into the apical membrane of collecting duct principal cells.',
            mnemonic: 'V2 receptors = Water reabsorption via Aquaporin-2 (V1 = Vasoconstriction).',
          },
        ],
      },
    ],
  },

  // ----------------------------------------------------
  // BIOCHEMISTRY (biochem)
  // ----------------------------------------------------
  {
    id: 'biochemistry',
    prefix: 'biochem',
    reference: 'Lippincott Illustrated Reviews: Biochemistry 8th Ed.',
    chapters: [
      {
        id: 'carbohydrate-metabolism',
        seeds: [
          {
            topic: 'Von Gierke disease (Type I GSD)',
            stem: 'Deficiency of which enzyme accounts for this combination of severe hypoglycemia, lactic acidosis, and hepatomegaly?',
            vignette: 'A 4-month-old infant presents with doll-like facial features, severe fasting hypoglycemia, lactic acidosis, hyperuricemia, and massive hepatomegaly without splenomegaly. Administration of glucagon fails to increase blood glucose.',
            options: ['Glucose-6-phosphatase', 'Liver glycogen phosphorylase', 'Lysosomal alpha-1,4-glucosidase (acid maltase)', 'Debranching enzyme'],
            correct: 0,
            explanation: 'Von Gierke disease (Type I glycogen storage disease) is caused by glucose-6-phosphatase deficiency. Glucose-6-phosphate cannot be dephosphorylated to free glucose in liver and kidney, blocking both glycogenolysis and gluconeogenesis, producing profound fasting hypoglycemia.',
            objective: 'Von Gierke disease (Type I GSD) is due to glucose-6-phosphatase deficiency, presenting with fasting hypoglycemia, lactic acidosis, and hepatomegaly.',
            mnemonic: 'Von Gierke = G for Glucose-6-phosphatase deficiency.',
          },
        ],
      },
      {
        id: 'lipid-metabolism',
        seeds: [
          {
            topic: 'Familial hypercholesterolemia (Type IIa)',
            stem: 'This condition is most commonly caused by a mutation in which gene?',
            vignette: 'A 28-year-old male presents with bilateral Achilles tendon xanthomas and xanthelasma. His father died of a myocardial infarction at age 38. Fasting lipid panel reveals total cholesterol 420 mg/dL and LDL cholesterol 340 mg/dL with normal triglycerides.',
            options: ['LDL receptor gene', 'Apolipoprotein E gene', 'Lipoprotein lipase gene', 'HMG-CoA reductase gene'],
            correct: 0,
            explanation: 'Familial hypercholesterolemia (Type IIa dyslipidemia) is an autosomal dominant disorder caused by absent or defective LDL receptors (or defective ApoB-100), preventing hepatic clearance of LDL from blood, causing severe hypercholesterolemia and premature CAD.',
            objective: 'Type IIa familial hypercholesterolemia is caused by LDL receptor deficiency, presenting with tendon xanthomas and accelerated atherosclerosis.',
            mnemonic: 'Type IIa = Two Ls (LDL & Lipids elevated, LDL receptor defect).',
          },
        ],
      },
      {
        id: 'protein-aminoacids',
        seeds: [
          {
            topic: 'Phenylketonuria (PKU)',
            stem: 'Which amino acid becomes nutritionally essential in patients with this inborn error of metabolism?',
            vignette: 'A 3-week-old newborn exhibits intellectual delay, musty body odor, microcephaly, and hypopigmentation (fair skin and blue eyes). Newborn screening confirms elevated plasma phenylalanine.',
            options: ['Tyrosine', 'Tryptophan', 'Methionine', 'Arginine'],
            correct: 0,
            explanation: 'Phenylketonuria (PKU) is caused by a deficiency of phenylalanine hydroxylase (or its cofactor tetrahydrobiopterin BH4), which converts phenylalanine to tyrosine. Consequently, tyrosine cannot be synthesized endogenously and becomes essential in the diet.',
            objective: 'In PKU (phenylalanine hydroxylase deficiency), tyrosine cannot be synthesized and becomes an essential dietary amino acid.',
            mnemonic: 'PKU: Phenylalanine accumulates, Tyrosine must be supplemented.',
          },
        ],
      },
      {
        id: 'molecular-genetics',
        seeds: [
          {
            topic: 'DNA repair & Xeroderma Pigmentosum',
            stem: 'Defective function of which DNA repair mechanism is responsible for this condition?',
            vignette: 'A 5-year-old boy presents with severe sunburns after minimal sun exposure, extensive freckling, and multiple cutaneous squamous cell carcinomas. Cultured skin fibroblasts fail to excise UV-induced thymine-thymine dimers.',
            options: ['Nucleotide excision repair (NER)', 'Base excision repair (BER)', 'Mismatch repair (MMR)', 'Non-homologous end joining (NHEJ)'],
            correct: 0,
            explanation: 'Xeroderma pigmentosum results from an inherited defect in nucleotide excision repair (NER) enzymes (such as UV-specific endonuclease), preventing the recognition and excision of bulky pyrimidine (thymine) dimers caused by UV radiation.',
            objective: 'Xeroderma pigmentosum is caused by deficient nucleotide excision repair, leading to inability to repair UV-induced thymine dimers.',
            mnemonic: 'NER repairs bulky lesions; BER repairs single bases (G-U mismatches).',
          },
        ],
      },
      {
        id: 'vitamins-minerals',
        seeds: [
          {
            topic: 'Vitamin B12 vs Folate deficiency',
            stem: 'Accumulation of which metabolite in the serum distinguishes vitamin B12 deficiency from folate deficiency?',
            vignette: 'A 65-year-old strict vegan presents with fatigue, macrocytic anemia (MCV 114 fL), and progressive bilateral lower extremity paresthesias and ataxia. Peripheral blood smear shows hypersegmented neutrophils.',
            options: ['Methylmalonic acid (MMA)', 'Homocysteine', 'Ferritin', 'Formiminoglutamic acid (FIGLU)'],
            correct: 0,
            explanation: 'Both vitamin B12 and folate deficiencies cause elevated homocysteine and macrocytic megaloblastic anemia. However, vitamin B12 is a required cofactor for methylmalonyl-CoA mutase; therefore, methylmalonic acid (MMA) is elevated ONLY in B12 deficiency, causing subacute combined degeneration.',
            objective: 'Elevated methylmalonic acid (MMA) distinguishes vitamin B12 deficiency from folate deficiency (both have elevated homocysteine).',
            mnemonic: 'MMA is elevated only in B12 deficiency (MethylMalonic Acid = Myelin Alteration).',
          },
        ],
      },
      {
        id: 'clinical-enzymology',
        seeds: [
          {
            topic: 'Cardiac biomarkers kinetics (Troponin vs CK-MB)',
            stem: 'Which laboratory biomarker is most useful for detecting re-infarction occurring 4 days after an initial myocardial infarction?',
            vignette: 'A 56-year-old male is hospitalized with an acute anterior STEMI. Four days post-admission, he develops sudden recurrent severe crushing substernal chest pain with new ST-segment elevations.',
            options: ['CK-MB (Creatine Kinase-MB)', 'Cardiac Troponin I', 'Myoglobin', 'Lactate dehydrogenase (LDH)'],
            correct: 0,
            explanation: 'Cardiac troponin remains elevated for 10-14 days following an acute MI, making it difficult to detect early re-infarction. CK-MB returns to baseline within 48-72 hours; therefore, a secondary elevation of CK-MB after 3-4 days confirms a recurrent re-infarction.',
            objective: 'CK-MB returns to baseline within 48-72 hours, making it the biomarker of choice for diagnosing early re-infarction.',
            mnemonic: 'CK-MB = Comes back quick (returns to normal in 2-3 days, best for re-infarction).',
          },
        ],
      },
    ],
  },

  // ----------------------------------------------------
  // HISTOLOGY (histo)
  // ----------------------------------------------------
  {
    id: 'histology',
    prefix: 'histo',
    reference: "Junqueira's Basic Histology: Text and Atlas 16th Ed.",
    chapters: [
      {
        id: 'cytology',
        seeds: [
          {
            topic: 'Lysosomes and I-cell disease',
            stem: 'Failure of which post-translational modification in the Golgi apparatus leads to this lysosomal targeting failure?',
            vignette: 'A 10-month-old infant presents with coarse facial features, skeletal abnormalities, corneal clouding, and severe psychomotor retardation. Fibroblast analysis reveals deficiency of multiple acid hydrolases within lysosomes with elevated extracellular serum hydrolase levels.',
            options: ['Phosphorylation of mannose residues to mannose-6-phosphate', 'Addition of N-acetylglucosamine to serine residues', 'C-terminal polyadenylation', 'Ubiquitination of misfolded proteins'],
            correct: 0,
            explanation: 'In I-cell disease (mucolipidosis type II), a deficiency of N-acetylglucosaminyl-1-phosphotransferase prevents the phosphorylation of mannose to mannose-6-phosphate on lysosomal enzymes. Unlabeled enzymes are secreted into extracellular fluid instead of being targeted to lysosomes.',
            objective: 'Mannose-6-phosphate tagging in the Golgi apparatus is required to target acid hydrolases to lysosomes; its defect causes I-cell disease.',
            mnemonic: 'M6P = Mail tag to Lysosomes.',
          },
        ],
      },
      {
        id: 'epithelial-tissue',
        seeds: [
          {
            topic: 'Respiratory epithelium characteristics',
            stem: 'Which histological epithelial classification correctly describes the normal mucosal lining of the trachea and main bronchi?',
            vignette: 'A bronchial mucosal biopsy obtained during bronchoscopy in a non-smoking patient is examined under light microscopy. Ciliated columnar cells, goblet cells, and basal cells are noted, all contacting the basement membrane.',
            options: ['Pseudostratified ciliated columnar epithelium with goblet cells', 'Stratified squamous non-keratinized epithelium', 'Simple columnar epithelium with microvilli', 'Transitional epithelium'],
            correct: 0,
            explanation: 'The conducting airways (trachea, bronchi) are lined by pseudostratified ciliated columnar epithelium with mucin-secreting goblet cells. Although nuclei appear at multiple levels giving a stratified appearance, all cells rest on the basal lamina.',
            objective: 'The respiratory tract from the nasal cavity to bronchi is lined by pseudostratified ciliated columnar epithelium with goblet cells.',
            mnemonic: 'Pseudostratified = Appears layered, but all cells touch basement membrane.',
          },
        ],
      },
      {
        id: 'connective-tissue',
        seeds: [
          {
            topic: 'Type I vs Type III vs Type IV Collagen',
            stem: 'Defective synthesis of which collagen type is primarily responsible for the classical manifestations of osteogenesis imperfecta?',
            vignette: 'A 4-year-old child presents with multiple recurrent fractures following minimal trauma. Physical examination reveals blue sclerae, hearing loss, and dental hypoplasia (dentinogenesis imperfecta).',
            options: ['Type I collagen', 'Type II collagen', 'Type III collagen', 'Type IV collagen'],
            correct: 0,
            explanation: 'Osteogenesis imperfecta (brittle bone disease) is most commonly an autosomal dominant defect in COL1A1 or COL1A2 genes leading to impaired synthesis of Type I collagen. Type I collagen is the main structural component of bone, dentin, tendons, and sclerae.',
            objective: 'Type I collagen defects cause osteogenesis imperfecta, characterized by brittle bones, blue sclerae, and hearing loss.',
            mnemonic: 'Type ONE: bONE, dentin, tendON, cOrNEa/sclera.',
          },
        ],
      },
      {
        id: 'muscular-nervous',
        seeds: [
          {
            topic: 'Myelinating cells: Schwann vs Oligodendrocyte',
            stem: 'Which cell type is responsible for myelinating the peripheral axons of the femoral nerve?',
            vignette: 'Histological cross-section of a peripheral somatic nerve biopsy reveals individual axons wrapped in concentric layers of lipid-rich plasma membrane separated by nodes of Ranvier.',
            options: ['Schwann cells', 'Oligodendrocytes', 'Microglia', 'Astrocytes'],
            correct: 0,
            explanation: 'In the peripheral nervous system (PNS), each Schwann cell myelinates only a single internode of a single axon. In contrast, oligodendrocytes myelinate multiple axons (up to 30) within the central nervous system (CNS).',
            objective: 'Schwann cells myelinate axons in the peripheral nervous system; oligodendrocytes myelinate axons in the central nervous system.',
            mnemonic: 'PNS = Schwann cell (1 cell per axon); CNS = Oligodendrocyte (1 cell to many axons).',
          },
        ],
      },
      {
        id: 'organ-systems-histo',
        seeds: [
          {
            topic: 'Renal glomerulus & Podocytes / Filtration slit',
            stem: 'Which specialized cell layer forms the visceral layer of Bowman capsule and creates filtration slit diaphragms?',
            vignette: 'Transmission electron microscopy of a renal cortical biopsy reveals fenestrated endothelial cells, a fused trilaminar glomerular basement membrane, and interdigitating foot processes (pedicels).',
            options: ['Podocytes', 'Mesangial cells', 'Parietal epithelial cells', 'Macula densa cells'],
            correct: 0,
            explanation: 'Podocytes comprise the visceral layer of Bowman capsule. Their primary and secondary foot processes (pedicels) interdigitate around glomerular capillaries, creating filtration slits bridged by nephrin-containing slit diaphragms that prevent proteinuria.',
            objective: 'Podocytes form the visceral layer of Bowman capsule; their interdigitating pedicels form filtration slits.',
            mnemonic: 'Podocytes = Foot processes that filter protein out.',
          },
        ],
      },
    ],
  },
];
