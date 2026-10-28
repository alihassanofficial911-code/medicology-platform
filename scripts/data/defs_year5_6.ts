import { SubjectDefinition } from './defs_year1';

export const YEAR5_6_SUBJECTS: SubjectDefinition[] = [
  // ----------------------------------------------------
  // PEDIATRICS (ped)
  // ----------------------------------------------------
  {
    id: 'pediatrics',
    prefix: 'ped',
    reference: 'Nelson Textbook of Pediatrics 21st Ed.',
    chapters: [
      {
        id: 'neonatology',
        seeds: [
          {
            topic: 'Respiratory distress syndrome (RDS) & Surfactant',
            stem: 'Premature infants born prior to 32 weeks gestation develop neonatal RDS primarily due to deficiency of which component of pulmonary surfactant?',
            vignette: 'A male infant is born at 28 weeks gestation via emergency cesarean section. Minutes after delivery, he exhibits tachypnea (RR 78/min), grunting, nasal flaring, and intercostal retractions. Chest radiograph demonstrates a diffuse "ground-glass" reticulogranular appearance with air bronchograms.',
            options: ['Dipalmitoylphosphatidylcholine (lecithin)', 'Phosphatidylglycerol only', 'Sphingomyelin', 'Surfactant protein D'],
            correct: 0,
            explanation: 'Neonatal respiratory distress syndrome (hyaline membrane disease) results from surfactant deficiency in immature type II pneumocytes. Dipalmitoylphosphatidylcholine (DPPC, lecithin) is the primary surface-tension-lowering lipid in surfactant. A lecithin-to-sphingomyelin (L/S) ratio < 2.0 indicates pulmonary immaturity.',
            objective: 'Neonatal RDS is caused by surfactant deficiency (predominantly dipalmitoylphosphatidylcholine), presenting with ground-glass opacities and air bronchograms.',
            mnemonic: 'L/S ratio > 2.0 = Mature lungs; DPPC lowers alveolar surface tension.',
          },
        ],
      },
      {
        id: 'growth-development',
        seeds: [
          {
            topic: 'Developmental milestones (12 months)',
            stem: 'Which developmental milestone is typically achieved by a healthy child by 12 months of age?',
            vignette: 'A 12-month-old infant is brought to the pediatric well-child clinic for developmental assessment. The parents inquire about expected motor and language achievements at this age.',
            options: ['Walking with one hand held, 1-3 specific words (e.g. mama/dada), and neat pincer grasp', 'Riding a tricycle, copying a circle, speaking in 3-word sentences', 'Hopping on one foot, counting to ten', 'Sitting with support, babbling consonant chains'],
            correct: 0,
            explanation: 'By 12 months (1 year), normal developmental milestones include: Gross motor: walks with one hand held or stands alone briefly; Fine motor: 2-finger neat pincer grasp; Language: 1-3 specific words (e.g., "mama", "dada"); Social: waves bye-bye, plays peek-a-boo.',
            objective: 'At 12 months of age, children typically exhibit a neat pincer grasp, stand independently or cruise, speak 1-3 specific words, and wave goodbye.',
            mnemonic: '12 months = 1 year, 1-2 words, 2-finger pincer, 1st steps.',
          },
        ],
      },
      {
        id: 'gastro-dehydration',
        seeds: [
          {
            topic: 'Hypertrophic pyloric stenosis',
            stem: 'Which classic metabolic derangement on serum electrolytes is produced by persistent non-bilious projectile vomiting in infantile pyloric stenosis?',
            vignette: 'A 4-week-old first-born male infant presents with forceful projectile non-bilious vomiting immediately following every feeding. He remains eagerly hungry. Examination reveals a palpable 2-cm olive-shaped mass in the right epigastrium and visible peristaltic waves.',
            options: ['Hypochloremic, hypokalemic metabolic alkalosis', 'Hyperchloremic metabolic acidosis', 'Normal anion gap metabolic acidosis with hyperkalemia', 'Respiratory alkalosis with hypocalcemia'],
            correct: 0,
            explanation: 'Hypertrophic pyloric stenosis causes persistent loss of gastric hydrochloric acid (HCl) through vomiting. The loss of hydrogen and chloride ions, coupled with renal aldosterone-mediated compensation to conserve intravascular volume (wasting K+ and H+ in urine), produces hypochloremic, hypokalemic metabolic alkalosis.',
            objective: 'Infantile pyloric stenosis presents with projectile non-bilious vomiting, an olive mass, and hypochloremic hypokalemic metabolic alkalosis.',
            mnemonic: 'Pyloric stenosis: Olive mass, Non-bilious vomiting, Low Cl, Low K, High pH (Alkalosis).',
          },
        ],
      },
      {
        id: 'malnutrition-rickets',
        seeds: [
          {
            topic: 'Nutritional rickets & Vitamin D deficiency',
            stem: 'Which radiographic finding at the wrist and knee metaphyseal plates is pathognomonic for active childhood rickets?',
            vignette: 'An 18-month-old exclusively breastfed toddler with minimal sun exposure presents with delayed walking, frontal bossing, bowed legs (genu varum), and visible swelling of the costochondral junctions ("rachitic rosary").',
            options: ['Metaphyseal cupping, fraying, and splaying with widened growth plates', 'Dense sclerotic metaphyseal bands (lead lines)', 'Subperiosteal bone resorption of radial phalanges', 'Punched-out osteolytic lesions'],
            correct: 0,
            explanation: 'Nutritional rickets from vitamin D deficiency impairs calcium and phosphate mineralization of newly formed osteoid and epiphyseal cartilage. Radiographs demonstrate characteristic metaphyseal widening, cupping, fraying, and irregular unmineralized provisional zones.',
            objective: 'Rickets presents with craniotabes, rachitic rosary, genu varum, and metaphyseal cupping and fraying on x-ray.',
            mnemonic: 'Rachitic Rosary + Metaphyseal cupping & fraying = Vitamin D deficiency.',
          },
        ],
      },
      {
        id: 'pediatric-chest-cardio',
        seeds: [
          {
            topic: 'Tetralogy of Fallot & "Tet" spells',
            stem: 'Squatting during a hypoxic "Tet spell" improves arterial oxygenation primarily through which hemodynamic mechanism?',
            vignette: 'A 3-year-old boy with cyanotic congenital heart disease becomes severely agitated, cyanotic, and dyspneic while crying. He instinctively squats down onto his haunches, which visibly relieves his distress within minutes.',
            options: ['Increasing systemic vascular resistance (SVR), reversing right-to-left shunt to left-to-right', 'Decreasing pulmonary vascular resistance directly', 'Increasing right ventricular outflow tract obstruction', 'Inducing systemic venous pooling'],
            correct: 0,
            explanation: 'Tetralogy of Fallot features: Pulmonary infundibular stenosis, Right ventricular hypertrophy, Overriding aorta, and Ventricular septal defect (PROVe). During a "Tet spell," dynamic infundibular spasm forces deoxygenated blood through the VSD into the aorta (right-to-left shunt). Squatting kinks femoral arteries, increasing systemic vascular resistance (SVR) relative to pulmonary resistance, forcing blood into the pulmonary circulation.',
            objective: 'Squatting increases systemic vascular resistance (afterload), which decreases the right-to-left shunt across the VSD in Tetralogy of Fallot.',
            mnemonic: 'Squatting = Squeezes systemic arteries -> Higher SVR -> More blood into lungs.',
          },
        ],
      },
      {
        id: 'pediatric-nephro-neuro',
        seeds: [
          {
            topic: 'Minimal change disease & Corticosteroids',
            stem: 'Electron microscopy of renal biopsy tissue in minimal change disease characteristically demonstrates which ultrastructural abnormality?',
            vignette: 'A 4-year-old boy presents with sudden onset of severe periorbital and pretibial pitting edema. Urinalysis reveals 4+ proteinuria without hematuria (protein-to-creatinine ratio 5.2). Serum albumin is 1.8 g/dL and total cholesterol is 320 mg/dL. Light microscopy of glomeruli appears completely normal.',
            options: ['Diffuse effacement (flattening) of podocyte foot processes', 'Subepithelial "spike and dome" deposits', 'Subendothelial immune complex humps', 'Thickening and splitting of the glomerular basement membrane (tram-tracks)'],
            correct: 0,
            explanation: 'Minimal change disease (MCD) is the most common cause of nephrotic syndrome in children. Light microscopy and immunofluorescence are completely normal (hence "minimal change"). Electron microscopy reveals diffuse effacement of podocyte visceral epithelial foot processes due to cytokine-mediated podocyte injury. Over 90% respond completely to corticosteroid therapy.',
            objective: 'Minimal change disease is the leading cause of pediatric nephrotic syndrome, showing normal light microscopy and podocyte foot process effacement on EM; highly steroid-responsive.',
            mnemonic: 'Minimal change = Normal on light microscopy, Foot process effacement on EM, Responds to Prednisone.',
          },
        ],
      },
    ],
  },

  // ----------------------------------------------------
  // OBSTETRICS & GYNECOLOGY (obg)
  // ----------------------------------------------------
  {
    id: 'obgyn',
    prefix: 'obg',
    reference: "Berek & Novak's Gynecology 16th Ed. & Williams Obstetrics 26th Ed.",
    chapters: [
      {
        id: 'antenatal-normal-pregnancy',
        seeds: [
          {
            topic: 'Physiological changes of normal pregnancy',
            stem: 'Which cardiovascular adaptation represents the normal physiological response to singleton pregnancy at 28-32 weeks gestation?',
            vignette: 'A 26-year-old primigravida presents for routine antenatal care at 30 weeks gestation. She has no complaints. Vital signs show BP 106/68 mmHg, HR 84 bpm. Hemoglobin is 11.2 g/dL.',
            options: ['Increased blood plasma volume (up to 50%) causing physiological hemodilution', 'Increased systemic vascular resistance with elevated diastolic blood pressure', 'Decreased cardiac output and stroke volume', 'Decreased glomerular filtration rate (GFR)'],
            correct: 0,
            explanation: 'Normal pregnancy induces marked physiological changes: plasma volume increases by 40-50% while red cell mass increases by only 20-30%, resulting in "physiological anemia of pregnancy" (hemodilution). Systemic vascular resistance decreases due to progesterone-mediated vasodilatation, and cardiac output increases by 30-50%.',
            objective: 'Normal pregnancy features increased plasma volume out of proportion to red cell mass (physiologic hemodilution), increased cardiac output, and decreased SVR.',
            mnemonic: 'Pregnancy: High output, High plasma volume, Low resistance (Low BP in 2nd trimester).',
          },
        ],
      },
      {
        id: 'early-pregnancy-bleeding',
        seeds: [
          {
            topic: 'Ectopic pregnancy & Methotrexate indications',
            stem: 'Which clinical profile is an ideal candidate for medical management of tubal ectopic pregnancy with systemic methotrexate?',
            vignette: 'A 28-year-old female presents at 6 weeks gestation with mild vaginal spotting and lower abdominal cramping. Transvaginal ultrasound demonstrates an empty uterine cavity and an unruptured 2.5-cm left adnexal gestational sac without fetal cardiac activity. Serum beta-hCG is 2,400 mIU/mL. The patient is hemodynamically stable.',
            options: ['Hemodynamically stable, unruptured mass < 3.5 cm, beta-hCG < 5,000 mIU/mL, no fetal cardiac activity', 'Hemodynamically unstable patient with hemoperitoneum on ultrasound', 'Presence of visible embryonic cardiac motion with beta-hCG > 10,000 mIU/mL', 'Tubal mass > 5 cm with signs of acute acute peritonitis'],
            correct: 0,
            explanation: 'Medical management of ectopic pregnancy using intramuscular methotrexate (folic acid antagonist) is indicated when the patient is hemodynamically stable, the ectopic mass is < 3.5-4.0 cm, serum beta-hCG is < 5,000 mIU/mL, there is no embryonic cardiac activity, and normal renal/hepatic function is verified.',
            objective: 'Methotrexate is indicated for unruptured ectopic pregnancy in hemodynamically stable patients with beta-hCG < 5,000 mIU/mL and mass < 3.5 cm.',
            mnemonic: 'Methotrexate for Ectopic: Stable, Small (<3.5 cm), Low hCG (<5,000).',
          },
        ],
      },
      {
        id: 'antepartum-hemorrhage',
        seeds: [
          {
            topic: 'Placental abruption (Abruptio placentae) vs Placenta previa',
            stem: 'Sudden painful, dark vaginal bleeding accompanied by continuous hypertonic uterine tenderness in the third trimester is hallmark of which condition?',
            vignette: 'A 33-year-old G3P2 female at 34 weeks gestation with chronic hypertension presents with sudden onset of severe continuous abdominal pain and dark vaginal bleeding. The uterus is firm, "woody," and tender to palpation between contractions. Fetal heart rate tracing demonstrates recurrent late decelerations.',
            options: ['Placental abruption (abruptio placentae)', 'Placenta previa', 'Uterine rupture', 'Vasa previa'],
            correct: 0,
            explanation: 'Placental abruption is the premature separation of a normally implanted placenta prior to delivery. It is characterized by painful dark vaginal bleeding, uterine hypertonicity/rigidity ("woody uterus"), and fetal distress due to compromised uteroplacental perfusion. In contrast, placenta previa presents with PAINLESS, bright red bleeding.',
            objective: 'Placental abruption presents with PAINFUL dark vaginal bleeding and a hypertonic tender uterus; placenta previa presents with PAINLESS bright red bleeding.',
            mnemonic: 'Abruptio = Painful tearing bleeding; Previa = Painless bright red bleeding.',
          },
        ],
      },
      {
        id: 'preeclampsia-medical',
        seeds: [
          {
            topic: 'Preeclampsia with severe features & Magnesium sulfate',
            stem: 'What is the primary pharmacotherapy administered to prevent and control eclamptic seizures in severe preeclampsia?',
            vignette: 'A 24-year-old primigravida at 36 weeks gestation presents with persistent severe frontal headache and right upper quadrant pain. Blood pressure is 168/112 mmHg on two checks 4 hours apart. Urinalysis shows 3+ proteinuria. Laboratory testing reveals platelets 75,000/mcL and AST 140 U/L (HELLP syndrome features).',
            options: ['Intravenous magnesium sulfate', 'Intravenous diazepam', 'Oral phenytoin', 'Immediate therapeutic dose labetalol alone without seizure prophylaxis'],
            correct: 0,
            explanation: 'Intravenous magnesium sulfate is the drug of choice for the prevention and treatment of eclamptic seizures in patients with preeclampsia with severe features. Magnesium acts as a central neuroprotective agent, NMDA receptor antagonist, and cerebral vasodilator. Antihypertensives (hydralazine, labetalol, nifedipine) control blood pressure but do NOT prevent seizures.',
            objective: 'Magnesium sulfate is the first-line medication for seizure prophylaxis in preeclampsia with severe features and treatment of eclampsia.',
            mnemonic: 'Magnesium prevents Seizures in preeclampsia; Calcium gluconate is the antidote for toxicity.',
          },
        ],
      },
      {
        id: 'labor-delivery',
        seeds: [
          {
            topic: 'Stages of labor & Postpartum hemorrhage (PPH) causes',
            stem: 'What is the single most common cause of primary postpartum hemorrhage (PPH) occurring within 24 hours of delivery?',
            vignette: 'A 29-year-old G4P4 female delivers a 4.2-kg infant vaginally following prolonged augmented labor. Ten minutes after delivery of the intact placenta, brisk continuous vaginal hemorrhage develops, totaling 750 mL. Abdominal palpation reveals a soft, boggy, poorly contracted uterus above the umbilicus.',
            options: ['Uterine atony', 'Unrecognized cervical laceration', 'Retained cotyledon of placental tissue', 'Consumptive coagulopathy'],
            correct: 0,
            explanation: 'Uterine atony (failure of the myometrium to contract and compress the intramyometrial spiral arteries) is responsible for 70-80% of primary postpartum hemorrhage cases. Physical exam reveals a soft, boggy, enlarged uterus. Management starts with bimanual uterine massage and uterotonics (oxytocin, methylergonovine, carboprost, misoprostol).',
            objective: 'Uterine atony is the most common cause of postpartum hemorrhage, presenting as a soft boggy uterus; managed with fundal massage and oxytocin.',
            mnemonic: '4 Ts of PPH: Tone (atony 70%), Trauma (lacerations 20%), Tissue (retained placenta 10%), Thrombin (coagulopathy 1%).',
          },
        ],
      },
      {
        id: 'infertility-contraception',
        seeds: [
          {
            topic: 'Oral contraceptive pills (COCs) contraindications',
            stem: 'Which clinical feature is an absolute contraindication to prescribing combined estrogen-progestin oral contraceptive pills?',
            vignette: 'A 36-year-old female presents to the gynecology clinic seeking an effective reversible contraceptive method. Her medical history is notable for smoking one pack of cigarettes per day for the past 15 years.',
            options: ['Age >= 35 years who smokes >= 15 cigarettes/day', 'History of uncomplicated iron deficiency anemia', 'Nulliparity', 'Family history of osteoporosis'],
            correct: 0,
            explanation: 'Combined hormonal contraceptives (estrogen + progestin) increase hepatic synthesis of clotting factors. Women aged 35 years or older who smoke 15 or more cigarettes per day have a dramatically elevated risk of myocardial infarction, stroke, and venous thromboembolism, making combined OCPs an absolute contraindication (WHO Category 4). Progestin-only pills or an IUD should be offered.',
            objective: 'Combined oral contraceptives are absolutely contraindicated in women age >= 35 who smoke >= 15 cigarettes daily due to severe thrombotic risk.',
            mnemonic: 'Contraindications to Estrogen: 35 & Smoke, Prior DVT/Stroke, Migraine with aura, Active liver disease, Breast cancer.',
          },
        ],
      },
      {
        id: 'gyn-oncology-pcos',
        seeds: [
          {
            topic: 'Polycystic Ovary Syndrome (PCOS) & Rotterdam criteria',
            stem: 'Which long-term gynecological malignancy risk is substantially increased in untreated patients with PCOS due to chronic unopposed estrogen exposure?',
            vignette: 'A 24-year-old female presents with oligomenorrhea (3 periods per year), severe hirsutism along the chin and lower abdomen, cystic acne, and BMI 32 kg/m2. Pelvic ultrasound reveals bilateral enlarged ovaries with multiple peripheral subcortical follicles ("string of pearls" appearance).',
            options: ['Endometrial adenocarcinoma', 'High-grade serous ovarian carcinoma', 'Cervical squamous cell carcinoma', 'Uterine leiomyosarcoma'],
            correct: 0,
            explanation: 'In PCOS, chronic anovulation results in persistent estrogen production without progesterone-mediated secretory differentiation and regular shedding. Prolonged unopposed estrogen causes continuous endometrial hyperplasia, markedly elevating the risk of endometrial adenocarcinoma. Cyclic progestins or oral contraceptives restore protective shedding.',
            objective: 'Chronic unopposed estrogen in PCOS causes endometrial hyperplasia, significantly increasing the risk of endometrial cancer.',
            mnemonic: 'PCOS = Unopposed Estrogen -> Endometrial Hyperplasia -> Endometrial Cancer risk.',
          },
        ],
      },
    ],
  },

  // ----------------------------------------------------
  // INTERNAL MEDICINE (med)
  // ----------------------------------------------------
  {
    id: 'internal-medicine',
    prefix: 'med',
    reference: "Harrison's Principles of Internal Medicine 21st Ed.",
    chapters: [
      {
        id: 'cardiology',
        seeds: [
          {
            topic: 'Acute Coronary Syndrome & STEMI management',
            stem: 'What is the guideline-recommended maximum door-to-balloon time for primary percutaneous coronary intervention (PCI) in acute STEMI?',
            vignette: 'A 58-year-old male with diabetes presents to the emergency department with 90 minutes of crushing substernal chest pain radiating to his left shoulder, diaphoresis, and nausea. ECG demonstrates 3-mm ST-segment elevations in leads V1-V4 with reciprocal depressions in leads II, III, and aVF.',
            options: ['Under 90 minutes (door-to-balloon time)', 'Under 180 minutes', 'Within 24 hours', '48 hours following fibrinolytic infusion'],
            correct: 0,
            explanation: 'In acute ST-segment elevation myocardial infarction (STEMI), emergency primary percutaneous coronary intervention (PCI) is the gold standard reperfusion modality. The guideline-mandated door-to-balloon target is within 90 minutes of hospital arrival (or within 120 minutes if transferred to a PCI-capable facility).',
            objective: 'Primary percutaneous coronary intervention (PCI) should be achieved within 90 minutes (door-to-balloon) in patients presenting with STEMI.',
            mnemonic: 'Door-to-balloon < 90 minutes; Door-to-needle (fibrinolysis) < 30 minutes.',
          },
        ],
      },
      {
        id: 'pulmonology',
        seeds: [
          {
            topic: 'COPD exacerbation & Oxygen therapy (Venturi mask)',
            stem: 'What is the target pulse oximetry (SpO2) range when administering titrated oxygen during an acute COPD exacerbation to prevent hypercapnic respiratory failure?',
            vignette: 'A 67-year-old male with severe chronic obstructive pulmonary disease (COPD, FEV1 38% predicted) presents with worsening dyspnea, increased sputum purulence, and wheezing. On room air, his SpO2 is 82%. Arterial blood gas shows pH 7.32, PaCO2 56 mmHg, PaO2 50 mmHg.',
            options: ['88% to 92% SpO2 (using controlled Venturi mask)', '98% to 100% SpO2 (via non-rebreather mask)', 'At least 96% SpO2', '75% to 80% SpO2'],
            correct: 0,
            explanation: 'In acute COPD exacerbations, excessive uncontrolled high-flow oxygen can worsen hypercapnia by blunting hypoxic pulmonary vasoconstriction (worsening V/Q mismatch) and Haldane effect (displacing CO2 from hemoglobin). Controlled oxygen via a Venturi mask targeting an SpO2 of 88-92% safely relieves tissue hypoxia while minimizing hypercapnic arrest.',
            objective: 'Target oxygen saturation in acute COPD exacerbation is 88-92% to avoid oxygen-induced hypercapnia and respiratory failure.',
            mnemonic: 'Target SpO2 for COPD = 88% to 92% (Keep it in the sweet spot).',
          },
        ],
      },
      {
        id: 'hepatology-git',
        seeds: [
          {
            topic: 'Cirrhosis & Spontaneous Bacterial Peritonitis (SBP)',
            stem: 'Which ascitic fluid analysis finding confirms the diagnosis of Spontaneous Bacterial Peritonitis (SBP)?',
            vignette: 'A 54-year-old male with decompensated alcoholic cirrhosis presents with low-grade fever, worsening abdominal distension, and subtle diffuse abdominal tenderness with altered sleep-wake cycle. Diagnostic paracentesis is performed.',
            options: ['Ascitic absolute neutrophil count (ANC) >= 250 cells/mm3', 'Total protein > 3.0 g/dL in ascitic fluid', 'Serum-ascites albumin gradient (SAAG) < 1.1 g/dL', 'Presence of visible frank blood in fluid'],
            correct: 0,
            explanation: 'Spontaneous bacterial peritonitis (SBP) is an infection of preexisting ascitic fluid without an intra-abdominal surgically treatable source. The diagnosis is confirmed when the ascitic fluid absolute polymorphonuclear neutrophil (PMN/ANC) count is >= 250 cells/mm3. Empiric treatment with IV third-generation cephalosporins (cefotaxime or ceftriaxone) should be initiated immediately.',
            objective: 'Spontaneous bacterial peritonitis (SBP) is diagnosed by an ascitic neutrophil count >= 250/mm3; treated with IV cefotaxime/ceftriaxone.',
            mnemonic: 'SBP: >= 250 Neutrophils in ascites -> Start Ceftriaxone immediately!',
          },
        ],
      },
      {
        id: 'nephrology',
        seeds: [
          {
            topic: 'Acute Kidney Injury (AKI): Prerenal vs ATN',
            stem: 'Which fractional excretion of sodium (FENa) and urine osmolality distinguish prerenal azotemia from acute tubular necrosis (ATN)?',
            vignette: 'A 70-year-old male with severe dehydration from infectious gastroenteritis has a blood pressure of 88/55 mmHg. Serum creatinine has risen from 0.9 to 2.8 mg/dL. Urinalysis reveals hyaline casts without muddy-brown granular casts.',
            options: ['FENa < 1% and urine osmolality > 500 mOsm/kg (prerenal azotemia)', 'FENa > 2% and urine osmolality < 350 mOsm/kg (prerenal azotemia)', 'FENa < 1% and BUN/creatinine ratio < 10 (acute tubular necrosis)', 'FENa > 5% with fixed urine specific gravity of 1.010 (prerenal)'],
            correct: 0,
            explanation: 'In prerenal azotemia, renal parenchymal tubular function is intact. The kidneys avidly reabsorb sodium and water under aldosterone and ADH stimulation to restore intravascular volume, resulting in FENa < 1%, urine sodium < 20 mEq/L, concentrated urine (osmolality > 500 mOsm/kg), and BUN/Cr ratio > 20. In ATN, tubular injury impairs reabsorption (FENa > 2%).',
            objective: 'Prerenal azotemia shows FENa < 1%, urine Na < 20 mEq/L, and BUN/Cr > 20:1; ATN shows FENa > 2% with muddy brown granular casts.',
            mnemonic: 'Prerenal: Kidney tries its best to save salt (FENa < 1%) and water (high osm).',
          },
        ],
      },
      {
        id: 'endocrinology-diabetes',
        seeds: [
          {
            topic: 'Diabetic Ketoacidosis (DKA) management & Potassium',
            stem: 'When should intravenous potassium replacement be initiated during the treatment of diabetic ketoacidosis (DKA)?',
            vignette: 'A 21-year-old female with Type 1 diabetes presents with nausea, vomiting, Kussmaul breathing, and fruity breath odor. Blood glucose is 480 mg/dL, arterial pH is 7.18, serum bicarbonate is 11 mEq/L, and anion gap is 24. Initial serum potassium is 4.4 mEq/L.',
            options: ['Add potassium to IV fluids once serum potassium falls below 5.2 mEq/L (prior to insulin or alongside it)', 'Only when serum potassium drops below 3.0 mEq/L', 'Never administer potassium during initial resuscitation due to hyperkalemia risk', 'Only after blood glucose normalizes to 100 mg/dL'],
            correct: 0,
            explanation: 'Although serum potassium may appear normal or elevated initially in DKA (due to extracellular shifting caused by acidosis and insulin deficiency), whole-body potassium is ALWAYS depleted through osmotic diuresis. Insulin and rehydration drive potassium back into cells. If serum potassium is < 5.2 mEq/L, potassium replacement (20-30 mEq/L) must be added immediately to prevent fatal hypokalemic cardiac arrhythmias.',
            objective: 'In DKA, total body potassium is depleted; add potassium to IV fluids once K+ is < 5.2 mEq/L to prevent fatal hypokalemia when insulin is infused.',
            mnemonic: 'DKA: Insulin drives K+ into cells; always replenish K+ before it falls dangerously low.',
          },
        ],
      },
      {
        id: 'neurology-internal',
        seeds: [
          {
            topic: 'Acute Ischemic Stroke & IV Alteplase (tPA) window',
            stem: 'What is the standard intravenous alteplase (rtPA) administration window for eligible patients with acute ischemic stroke without contraindications?',
            vignette: 'A 64-year-old male is brought to the emergency department by ambulance with sudden onset of right-sided hemiplegia and expressive aphasia that began 80 minutes ago. Non-contrast head CT demonstrates no intracranial hemorrhage or early large hypodensity.',
            options: ['Within 4.5 hours of symptom onset', 'Within 12 hours of symptom onset', 'Within 24 hours of symptom onset', 'Only after 6 hours to confirm irreversible deficit'],
            correct: 0,
            explanation: 'Intravenous recombinant tissue plasminogen activator (alteplase / rtPA) improves functional neurological recovery when administered within 3.0 to 4.5 hours of the onset of acute ischemic stroke symptoms in carefully screened patients without contraindications (such as recent surgery, active bleeding, severe hypertension >185/110, or coagulopathy).',
            objective: 'IV thrombolytic therapy (alteplase) is indicated within 4.5 hours of ischemic stroke symptom onset after excluding hemorrhage on non-contrast CT.',
            mnemonic: 'Time is Brain: tPA window is within 4.5 hours of onset.',
          },
        ],
      },
      {
        id: 'hematology-rheumatology',
        seeds: [
          {
            topic: 'Systemic Lupus Erythematosus (SLE) & Anti-dsDNA / Anti-Smith',
            stem: 'Which antibody is highly specific for SLE and correlates closely with disease activity and active lupus nephritis?',
            vignette: 'A 28-year-old female presents with a malar butterfly rash, photosensitivity, symmetric polyarthritis affecting MCP and PIP joints, and oral ulcers. Antinuclear antibody (ANA) titer is 1:640 (homogeneous pattern). Complement levels C3 and C4 are depressed.',
            options: ['Anti-double-stranded DNA (anti-dsDNA)', 'Anti-SSA (Ro) antibody', 'Anti-centromere antibody', 'Anti-topoisomerase I (Scl-70)'],
            correct: 0,
            explanation: 'While ANA is sensitive (98%) but non-specific for SLE, Anti-Smith (anti-Sm) and Anti-double-stranded DNA (anti-dsDNA) are highly specific (>95%). Crucially, anti-dsDNA levels fluctuate with disease flares and correlate strongly with the presence and activity of lupus nephritis.',
            objective: 'Anti-dsDNA antibodies are highly specific for SLE and correlate with active disease flares and lupus nephritis.',
            mnemonic: 'Anti-dsDNA = Disease Severity & Down to Nephritis; Anti-Smith = Specific for SLE.',
          },
        ],
      },
    ],
  },

  // ----------------------------------------------------
  // GENERAL SURGERY (surg)
  // ----------------------------------------------------
  {
    id: 'general-surgery',
    prefix: 'surg',
    reference: "Bailey & Love's Short Practice of Surgery 28th Ed.",
    chapters: [
      {
        id: 'surgical-principles-shock',
        seeds: [
          {
            topic: 'Hypovolemic vs Septic vs Cardiogenic Shock parameters',
            stem: 'Which hemodynamic profile differentiates early distributive (septic) shock from hypovolemic and cardiogenic shock?',
            vignette: 'A 50-year-old postoperative patient with a perforated diverticulum develops fever of 39.1°C, BP 82/45 mmHg, warm bounding peripheral pulses, and warm extremities with brisk capillary refill (< 1 second).',
            options: ['Decreased systemic vascular resistance (SVR) and high cardiac output (hyperdynamic)', 'Elevated systemic vascular resistance (SVR) and low cardiac output', 'Elevated central venous pressure (CVP) with severe pulmonary capillary wedge pressure (PCWP) elevation', 'Severe bradycardia with high peripheral vascular resistance'],
            correct: 0,
            explanation: 'Distributive shock (such as septic shock) is caused by systemic vasodilation mediated by cytokines, endotoxins, and nitric oxide. This produces a characteristic LOW systemic vascular resistance (SVR) and compensatory HIGH cardiac output (warm shock with bounding pulses and wide pulse pressure). In contrast, hypovolemic and cardiogenic shock exhibit elevated SVR (cold, clammy skin).',
            objective: 'Septic (distributive) shock uniquely presents with low SVR (warm extremities) and compensatory elevated cardiac output.',
            mnemonic: 'Septic = Warm & Low SVR; Hypovolemic/Cardiogenic = Cold & High SVR.',
          },
        ],
      },
      {
        id: 'acute-abdomen',
        seeds: [
          {
            topic: 'Acute appendicitis & Alvarado score',
            stem: 'What is the classic sequence of pain progression in acute appendicitis?',
            vignette: 'A 19-year-old male presents with 18 hours of abdominal pain that began as dull, crampy, periumbilical discomfort and has now migrated to sharp, constant pain localized to the right lower quadrant. On exam, there is tenderness and rebound guarding at McBurney point.',
            options: ['Visceral dull periumbilical pain shifting to somatic sharp right lower quadrant pain', 'Sudden severe stabbing pain in right iliac fossa from onset', 'Epigastric pain radiating to the back with relief on leaning forward', 'Left lower quadrant colicky pain radiating to the groin'],
            correct: 0,
            explanation: 'Acute appendicitis begins with luminal obstruction (fecalith/lymphoid hyperplasia). Initial visceral pain is referred via sympathetic visceral afferents (T10 dermatome) to the periumbilical region. As the inflamed appendix contacts the parietal peritoneum, somatic pain fibers are stimulated, localizing precisely to the right lower quadrant at McBurney point.',
            objective: 'Appendicitis pain begins as visceral periumbilical pain that shifts to sharp somatic pain localized at McBurney point.',
            mnemonic: 'Pain starts at Navel (visceral T10) and migrates to McBurney (parietal somatic).',
          },
        ],
      },
      {
        id: 'hernias',
        seeds: [
          {
            topic: 'Femoral hernia anatomy & Strangulation risk',
            stem: 'Why do femoral hernias carry the highest rate of incarceration and strangulation among all groin hernias?',
            vignette: 'A 74-year-old multiparous female presents with a tender, irreducible mass in her right groin inferior to the inguinal ligament, accompanied by nausea, vomiting, and abdominal distension. Radiographs reveal small bowel obstruction.',
            options: ['Narrow, rigid boundaries of the femoral ring (lacunar ligament and femoral vein)', 'Location lateral to the deep inguinal ring', 'Weakness of the conjoint tendon', 'Presence of a persistent patency of the vaginal process'],
            correct: 0,
            explanation: 'Femoral hernias protrude through the femoral ring into the femoral canal, situated inferior to the inguinal ligament and medial to the femoral vein. Because the femoral ring has unyielding, rigid fibrous margins (inguinal ligament anteriorly, pectineal ligament posteriorly, lacunar ligament medially), femoral hernias have a 30-40% risk of early strangulation and warrant prompt surgical repair.',
            objective: 'Femoral hernias lie inferior to the inguinal ligament and medial to the femoral vein; they carry the highest risk of incarceration/strangulation.',
            mnemonic: 'Femoral hernia: Female, Below inguinal ligament, High risk of strangulation.',
          },
        ],
      },
      {
        id: 'hepatobiliary-pancreas',
        seeds: [
          {
            topic: 'Charcot triad & Reynolds pentad in Acute Cholangitis',
            stem: 'Reynolds pentad indicates severe acute suppurative ascending cholangitis and is defined by Charcot triad plus which two additional signs?',
            vignette: 'A 71-year-old male with known gallstones presents with fever (39.4°C), jaundice, severe right upper quadrant pain, profound hypotension (BP 80/50 mmHg), and acute confusion.',
            options: ['Septic hypotension and altered mental status', 'Bilateral leg edema and ascites', 'Left shoulder pain and bradycardia', 'Oliguria and purpura'],
            correct: 0,
            explanation: 'Acute ascending cholangitis is an emergency caused by biliary tract obstruction (choledocholithiasis) with bacterial superinfection. Charcot triad consists of fever/chills, right upper quadrant pain, and jaundice. When biliary pressure causes bacteremia and sepsis, Reynolds pentad develops: Charcot triad + Hypotension (shock) + Altered mental status, requiring urgent biliary decompression (ERCP).',
            objective: 'Reynolds pentad (Charcot triad + hypotension + altered mental status) indicates life-threatening acute toxic cholangitis requiring emergent ERCP drainage.',
            mnemonic: 'Charcot Triad = Fever, Jaundice, RUQ pain; Reynolds Pentad = Charcot + Shock + Confusion.',
          },
        ],
      },
      {
        id: 'breast-endocrine-surgery',
        seeds: [
          {
            topic: 'Thyroid surgery & Recurrent laryngeal nerve injury',
            stem: 'Bilateral injury to the recurrent laryngeal nerves during total thyroidectomy leads to which immediate postoperative emergency?',
            vignette: 'A 45-year-old female undergoes total thyroidectomy for multinodular toxic goiter. In the recovery room immediately following extubation, she develops severe inspiratory stridor, respiratory distress, and panic.',
            options: ['Bilateral vocal cord adduction in the paramedian position causing acute upper airway obstruction', 'Loss of sensation above the vocal cords causing silent aspiration', 'Complete loss of pitch modulation only', 'Permanent aphonia with a widely abducted glottis'],
            correct: 0,
            explanation: 'The recurrent laryngeal nerve innervates all intrinsic laryngeal muscles except the cricothyroid. Bilateral injury leaves both vocal cords in the paramedian (partially adducted) position due to unopposed action of the cricothyroid muscles (innervated by the external branch of the superior laryngeal nerve), causing acute critical airway obstruction requiring immediate reintubation or tracheostomy.',
            objective: 'Bilateral recurrent laryngeal nerve injury causes bilateral vocal cord adduction in the paramedian position, resulting in acute inspiratory stridor and airway obstruction.',
            mnemonic: 'Unilateral RLN = Hoarseness; Bilateral RLN = Airway obstruction (Stridor).',
          },
        ],
      },
      {
        id: 'colorectal-surgery',
        seeds: [
          {
            topic: 'Sigmoid volvulus & "Coffee-bean" sign',
            stem: 'What is the characteristic radiographic appearance of sigmoid volvulus, and what is the preferred initial management in an uncomplicated non-gangrenous patient?',
            vignette: 'An 80-year-old nursing home resident with chronic constipation presents with massive painless abdominal distension, obstipation, and cramping. Abdominal radiograph demonstrates a hugely dilated, inverted U-shaped loop of colon rising out of the pelvis ("coffee-bean sign").',
            options: ['Coffee-bean sign on x-ray; endoscopic detorsion via rigid/flexible sigmoidoscopy and rectal tube', 'Apple-core lesion; immediate right hemicolectomy', 'Multiple air-fluid levels in central abdomen; nasogastric suction only', 'Pneumoperitoneum under the diaphragm; emergency loop ileostomy'],
            correct: 0,
            explanation: 'Sigmoid volvulus occurs when a redundant sigmoid colon twists around its mesentery, producing a closed-loop obstruction. Abdominal radiograph reveals the pathognomonic "coffee-bean" or "bent inner-tube" sign pointing toward the right upper quadrant. In stable patients without signs of ischemia or gangrene, initial management is flexible sigmoidoscopy/colonoscopy for detorsion followed by elective resection.',
            objective: 'Sigmoid volvulus shows a classic "coffee bean" sign on x-ray; initial treatment in viable bowel is endoscopic decompression/detorsion.',
            mnemonic: 'Sigmoid Volvulus = Coffee Bean pointing to RUQ; Decompress with scope.',
          },
        ],
      },
      {
        id: 'trauma-burns',
        seeds: [
          {
            topic: 'Burn resuscitation & Parkland formula',
            stem: 'According to the Parkland formula (4 mL × kg × % TBSA), what proportion of the calculated 24-hour Lactated Ringer volume should be infused within the first 8 hours after the burn injury?',
            vignette: 'A 70-kg adult male suffers 40% total body surface area (TBSA) second- and third-degree thermal burns in an industrial boiler explosion. Emergency resuscitation is initiated in the burn unit.',
            options: ['One-half (50%) of the total calculated volume in the first 8 hours', 'One-third (33%) evenly distributed every 8 hours', 'One-quarter (25%) in the first 8 hours', 'All fluid given uniformly over 24 hours'],
            correct: 0,
            explanation: 'The Parkland formula calculates 24-hour crystalloid resuscitation: Volume = 4 mL × body weight (kg) × % TBSA burned. Exactly 50% (half) of the total 24-hour fluid requirement must be infused in the FIRST 8 HOURS from the time of injury, and the remaining 50% is administered over the subsequent 16 hours. Target urine output is 0.5-1.0 mL/kg/hr.',
            objective: 'The Parkland formula (4 mL × kg × % TBSA) mandates administering 50% of the calculated volume in the first 8 hours from the time of the burn.',
            mnemonic: 'Parkland: 4 × kg × %TBSA; 50% in first 8 hours, 50% in next 16 hours.',
          },
        ],
      },
    ],
  },
];
