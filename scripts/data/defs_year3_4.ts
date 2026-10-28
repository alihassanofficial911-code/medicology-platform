import { SubjectDefinition } from './defs_year1';

export const YEAR3_4_SUBJECTS: SubjectDefinition[] = [
  // ----------------------------------------------------
  // COMMUNITY MEDICINE (comm)
  // ----------------------------------------------------
  {
    id: 'community-medicine',
    prefix: 'comm',
    reference: "Park's Textbook of Preventive and Social Medicine 26th Ed.",
    chapters: [
      {
        id: 'epidemiology',
        seeds: [
          {
            topic: 'Incidence vs Prevalence',
            stem: 'How will the introduction of this life-prolonging treatment affect the incidence and prevalence of the disease in the community?',
            vignette: 'A new therapeutic monoclonal antibody is introduced for a chronic neurodegenerative disease. The drug does not cure the disease or prevent new cases from developing, but it doubles the median survival duration of affected patients.',
            options: ['Incidence remains unchanged; prevalence increases', 'Both incidence and prevalence increase', 'Incidence increases; prevalence remains unchanged', 'Both incidence and prevalence decrease'],
            correct: 0,
            explanation: 'Incidence reflects the rate of NEW cases occurring in a population over a given period, which is unaffected by a treatment that prolongs survival without preventing disease onset. Prevalence equals Incidence × Average Duration. Because survival duration is doubled, prevalence increases.',
            objective: 'A treatment that prolongs life without curing the disease increases disease prevalence while leaving incidence unchanged.',
            mnemonic: 'Prevalence = Incidence × Duration (P = I × D).',
          },
        ],
      },
      {
        id: 'biostatistics',
        seeds: [
          {
            topic: 'Sensitivity, Specificity, and Predictive Values',
            stem: 'How do Positive Predictive Value (PPV) and Negative Predictive Value (NPV) change when a screening test is applied to a population with higher disease prevalence?',
            vignette: 'A rapid antigen screening test with 95% sensitivity and 90% specificity is utilized in two distinct populations: Community A (disease prevalence 2%) and Community B (disease prevalence 25%).',
            options: ['PPV increases in Community B; NPV decreases in Community B', 'Both PPV and NPV increase in Community B', 'PPV decreases in Community B; NPV increases in Community B', 'Sensitivity and specificity increase in Community B'],
            correct: 0,
            explanation: 'While sensitivity and specificity are intrinsic properties of a diagnostic test and remain constant, predictive values depend heavily on disease prevalence. As prevalence increases, the Positive Predictive Value (PPV) increases and the Negative Predictive Value (NPV) decreases.',
            objective: 'Higher disease prevalence increases Positive Predictive Value (PPV) and decreases Negative Predictive Value (NPV).',
            mnemonic: 'Higher Prevalence = Higher Probability of true positive (High PPV).',
          },
        ],
      },
      {
        id: 'communicable-diseases',
        seeds: [
          {
            topic: 'Herd Immunity threshold calculation',
            stem: 'What is the minimum herd immunity threshold required to stop transmission of a pathogen with an R0 of 5?',
            vignette: 'An epidemiologist investigates a measles-like viral outbreak in an unvaccinated district. Transmission dynamics indicate a basic reproduction number (R0) of 5.0.',
            options: ['80% (calculated as 1 - 1/R0)', '50%', '95%', '20%'],
            correct: 0,
            explanation: 'The herd immunity threshold (HIT) is calculated using the formula: HIT = 1 - (1 / R0). For R0 = 5.0, HIT = 1 - (1 / 5) = 1 - 0.20 = 0.80 or 80%. When at least 80% of the population is immune, each infected person transmits to fewer than 1 susceptible person on average.',
            objective: 'The herd immunity threshold is calculated as 1 - (1/R0); higher R0 requires higher immunization coverage to prevent outbreaks.',
            mnemonic: 'Herd Immunity Threshold = 1 - 1/R0.',
          },
        ],
      },
      {
        id: 'mch-nutrition',
        seeds: [
          {
            topic: 'Kwashiorkor vs Marasmus',
            stem: 'Severe hypoalbuminemia, generalized pitting edema, and fatty liver in a 2-year-old child are hallmarks of which nutritional deficiency?',
            vignette: 'A 2-year-old child in an underprivileged region is weaned from breast milk to a diet composed exclusively of diluted rice starch. Examination reveals generalized pitting edema, distended abdomen, hepatomegaly, and a "flaky-paint" dermatosis with reddish-brown hair.',
            options: ['Kwashiorkor (protein deficiency with adequate calories)', 'Marasmus (global protein-calorie malnutrition)', 'Scurvy (vitamin C deficiency)', 'Acrodermatitis enteropathica (zinc deficiency)'],
            correct: 0,
            explanation: 'Kwashiorkor results from a severe deficiency of protein in the presence of adequate caloric intake (often when a child is displaced from breastfeeding by a new baby). Lack of amino acids impairs hepatic albumin synthesis, causing decreased oncotic pressure, generalized pitting edema, and apolipoprotein synthesis failure (fatty liver).',
            objective: 'Kwashiorkor is characterized by severe protein malnutrition leading to hypoalbuminemia, edema, and fatty liver (Marasmus lacks edema).',
            mnemonic: 'Kwashiorkor = Edema, Distended belly, Fatty liver (MEAL: Malnutrition, Edema, Anemia, Liver enlarged).',
          },
        ],
      },
      {
        id: 'vaccination-schedule',
        seeds: [
          {
            topic: 'Egyptian National Childhood Immunization Schedule',
            stem: 'According to the Egyptian Ministry of Health immunization schedule, which vaccine is administered intradermally at birth?',
            vignette: 'A healthy full-term infant is born in a public hospital in Cairo. On day 1 of life, the neonatologist coordinates routine preventive newborn vaccines.',
            options: ['BCG vaccine (intradermal) and oral polio vaccine (zero dose) with Hepatitis B', 'MMR vaccine subcutaneous', 'Pentavalent vaccine intramuscular', 'Pneumococcal conjugate vaccine'],
            correct: 0,
            explanation: 'Under the Egyptian national immunization schedule, all newborns receive the BCG (Bacillus Calmette-Guérin) vaccine via intradermal injection over the left deltoid at birth, along with the zero-dose of Oral Poliovirus Vaccine (OPV) and intramuscular Hepatitis B vaccine within the first 24 hours.',
            objective: 'BCG vaccine is given intradermally at birth over the left deltoid to prevent severe disseminated tuberculosis in infants.',
            mnemonic: 'BCG = Birth, deltoid scar, protects against TB meningitis.',
          },
        ],
      },
    ],
  },

  // ----------------------------------------------------
  // FORENSIC MEDICINE & TOXICOLOGY (foren)
  // ----------------------------------------------------
  {
    id: 'forensic-toxicology',
    prefix: 'foren',
    reference: "Simpson's Forensic Medicine 14th Ed. & Goldfrank's Toxicologic Emergencies",
    chapters: [
      {
        id: 'thanatology',
        seeds: [
          {
            topic: 'Postmortem changes: Algor, Livor, and Rigor mortis',
            stem: 'Complete, fixed rigor mortis that does not break with gentle manipulation and fixed purplish hypostasis indicates a postmortem interval of approximately how long?',
            vignette: 'A deceased individual is discovered in a temperature-controlled room (21°C). Postmortem examination reveals full generalized muscular rigidity involving both small and large muscle groups, and purplish livor mortis on the dependent back that does not blanch with thumb pressure.',
            options: ['12 to 24 hours postmortem', 'Less than 2 hours postmortem', '48 to 72 hours with advanced green putrefaction', 'Over 7 days'],
            correct: 0,
            explanation: 'Rigor mortis begins 1-2 hours after death (in small muscles of the face), becomes fully established across the entire body by 12 hours, persists until roughly 24 hours, and then resolves over the subsequent 12-24 hours. Fixed (non-blanching) livor mortis also solidifies by 8-12 hours.',
            objective: 'Fully established rigor mortis and fixed non-blanching livor mortis indicate a postmortem interval of roughly 12 to 24 hours.',
            mnemonic: 'Rule of 12 for Rigor: 12 hours to appear, 12 hours to stay, 12 hours to disappear.',
          },
        ],
      },
      {
        id: 'traumatology',
        seeds: [
          {
            topic: 'Gunshot wound characteristics: Contact vs Close vs Distant',
            stem: 'Presence of a soot ring and powder tattooing (stippling) surrounding the circular entrance wound indicates which firing range?',
            vignette: 'Forensic examination of a firearm fatality victim demonstrates a neat round circular skin defect with an inverted epidermal abrasion collar surrounded by punctate red-brown abrasions (powder stippling) without muzzle imprint.',
            options: ['Close-range (intermediate) gunshot wound', 'Hard contact gunshot wound', 'Distant (long-range) gunshot wound', 'Exit gunshot wound with tissue shoring'],
            correct: 0,
            explanation: 'Gunshot wounds are classified by range: Contact wounds exhibit muzzle burns and carbon inside the wound track; close-range (intermediate) wounds display unburnt gunpowder flakes embedded into the dermis producing powder stippling (tattooing); distant wounds have only an abrasion collar without soot or stippling.',
            objective: 'Powder tattooing (stippling) around an entrance wound confirms an intermediate (close-range) discharge distance.',
            mnemonic: 'Stippling = Gunpowder particles burning skin at intermediate distance (close-range).',
          },
        ],
      },
      {
        id: 'asphyxia',
        seeds: [
          {
            topic: 'Hanging vs Manual strangulation (Throttling)',
            stem: 'Fracture of the superior horn of the thyroid cartilage and hyoid bone with circular horizontal contusions is most characteristic of which asphyxial mechanism?',
            vignette: 'An autopsy is conducted on a homicide victim found in a park. Neck dissection reveals bilateral fractures of the greater horns of the hyoid bone, thyroid cartilage fractures, extensive deep strap muscle contusions, and prominent petechial hemorrhages in the conjunctivae.',
            options: ['Manual strangulation (throttling)', 'Complete typical judicial hanging', 'Postural positional asphyxia', 'Dry drowning'],
            correct: 0,
            explanation: 'Manual strangulation (throttling) exerts intense, irregular direct focal pressure on the anterior neck, frequently producing fractures of the hyoid bone and thyroid cartilage (especially in adults over 40 where these structures are ossified) along with prominent facial/conjunctival petechiae.',
            objective: 'Hyoid bone and thyroid cartilage fractures are hallmark findings of manual strangulation (throttling) and ligature strangulation.',
            mnemonic: 'Throttling = High frequency of hyoid and thyroid cartilage fractures.',
          },
        ],
      },
      {
        id: 'general-toxicology',
        seeds: [
          {
            topic: 'Carbon monoxide (CO) poisoning & Cherry-red lividity',
            stem: 'Which toxic gas binds hemoglobin with 240 times higher affinity than oxygen, producing bright cherry-red postmortem hypostasis?',
            vignette: 'Two individuals are found deceased inside an unventilated apartment heated by a faulty kerosene stove. Postmortem examination shows bright cherry-pink discoloration of the skin, livor mortis, and internal organs.',
            options: ['Carbon monoxide (CO)', 'Cyanide gas (HCN)', 'Hydrogen sulfide (H2S)', 'Carbon dioxide (CO2)'],
            correct: 0,
            explanation: 'Carbon monoxide (CO) binds to hemoglobin with an affinity >200-240 times greater than oxygen, forming carboxyhemoglobin (COHb). This locks hemoglobin in a high-affinity R state, preventing oxygen release to tissues and causing tissue hypoxia with pathognomonic cherry-red discoloration.',
            objective: 'Carbon monoxide poisoning causes bright cherry-red skin and blood due to high-affinity carboxyhemoglobin formation.',
            mnemonic: 'Carbon monoxide = Cherry-red color, Carboxyhemoglobin, Hyperbaric O2 treatment.',
          },
        ],
      },
      {
        id: 'drugs-abuse-overdose',
        seeds: [
          {
            topic: 'Opioid toxidrome & Naloxone',
            stem: 'Which classic diagnostic triad defines the opioid overdose toxidrome?',
            vignette: 'A 26-year-old male is found unresponsive in an alleyway. Vitals show BP 90/60 mmHg, HR 52 bpm, and RR 6 breaths/min. Physical examination reveals pinpoint pupils (miosis) and multiple needle track marks along his forearms.',
            options: ['CNS depression, respiratory depression, and miosis (pinpoint pupils)', 'Agitation, hyperthermia, and mydriasis', 'Salivation, lacrimation, and bronchorrhea', 'Tremor, hyperreflexia, and clonus'],
            correct: 0,
            explanation: 'The classic opioid toxidrome consists of CNS depression (coma/lethargy), respiratory depression (RR < 12/min), and miosis (pinpoint pupils). Naloxone (an opioid receptor antagonist) rapidly reverses respiratory arrest and restores consciousness.',
            objective: 'The opioid toxidrome triad is coma, respiratory depression, and miosis; immediately treated with naloxone.',
            mnemonic: 'Opioids: 3 Cs (Coma, Constricted pupils, Collapse of breathing).',
          },
        ],
      },
    ],
  },

  // ----------------------------------------------------
  // OPHTHALMOLOGY (opht)
  // ----------------------------------------------------
  {
    id: 'ophthalmology',
    prefix: 'opht',
    reference: "Kanski's Clinical Ophthalmology: A Systematic Approach 9th Ed.",
    chapters: [
      {
        id: 'cornea-conjunctiva',
        seeds: [
          {
            topic: 'Herpes simplex keratitis & Dendritic ulcer',
            stem: 'Which corneal lesion pattern on fluorescein staining with cobalt blue light confirms Herpes Simplex Keratitis?',
            vignette: 'A 32-year-old male presents with unilateral eye redness, foreign body sensation, photophobia, and blurred vision. Slit-lamp examination with fluorescein staining reveals a branching epithelial ulcer with terminal bulbs.',
            options: ['Branching dendritic ulcer with terminal bulbs', 'Ring-shaped stromal infiltrate', 'Punctate superficial epithelial erosions only', 'Large geographic ulcer without branches'],
            correct: 0,
            explanation: 'Herpes Simplex Virus (HSV-1) keratitis characteristically presents with a branching, linear dendritic ulcer featuring terminal buds on fluorescein examination. Topical corticosteroids are strictly contraindicated because they can lead to corneal perforation or geographic ulceration; topical acyclovir or ganciclovir is indicated.',
            objective: 'Dendritic corneal ulcer with terminal bulbs on fluorescein stain is pathognomonic for Herpes Simplex keratitis; topical steroids are contraindicated.',
            mnemonic: 'Dendritic tree = Herpes Simplex; NEVER give steroids alone!',
          },
        ],
      },
      {
        id: 'cataract',
        seeds: [
          {
            topic: 'Phacoemulsification & Intraocular lens (IOL)',
            stem: 'In modern cataract surgery (phacoemulsification), where is the artificial intraocular lens (IOL) ideally implanted?',
            vignette: 'A 68-year-old retired teacher undergoes successful uncomplicated elective cataract surgery for a dense nuclear sclerotic cataract.',
            options: ['Inside the intact capsular bag (in-the-bag)', 'In the anterior chamber resting on the iris', 'In the vitreous cavity', 'Attached to the posterior corneal endothelium'],
            correct: 0,
            explanation: 'Modern phacoemulsification involves continuous curvilinear capsulorhexis, ultrasonic emulsification and aspiration of the cataractous lens nucleus and cortex, followed by insertion of a foldable intraocular lens (IOL) directly into the preserved capsular bag.',
            objective: 'Modern cataract surgery places the intraocular lens inside the preserved capsular bag for optimal physiological positioning.',
            mnemonic: 'Phaco = In-the-bag IOL implantation.',
          },
        ],
      },
      {
        id: 'glaucoma',
        seeds: [
          {
            topic: 'Acute angle-closure glaucoma',
            stem: 'Which definitive laser procedure is curative for acute angle-closure glaucoma by eliminating pupillary block?',
            vignette: 'A 60-year-old hyperopic female presents with sudden onset of excruciating right eye pain, headache, nausea, and seeing rainbow halos around lights. Exam shows a mid-dilated, non-reactive pupil, ciliary flush, steamy cloudy cornea, and intraocular pressure (IOP) of 58 mmHg.',
            options: ['Nd:YAG laser peripheral iridotomy', 'Argon laser trabeculoplasty (ALT)', 'Selective laser trabeculoplasty (SLT)', 'Panretinal photocoagulation (PRP)'],
            correct: 0,
            explanation: 'Acute angle-closure glaucoma occurs when pupillary block pushes the peripheral iris anteriorly, occluding the trabecular meshwork. After urgent medical lowering of IOP (timolol, acetazolamide, pilocarpine), definitive treatment is laser peripheral iridotomy, which creates a channel between posterior and anterior chambers.',
            objective: 'Acute angle-closure glaucoma is treated definitively with laser peripheral iridotomy to relieve pupillary block.',
            mnemonic: 'Acute glaucoma: Steamy cornea + Mid-dilated pupil -> Iridotomy cures pupillary block.',
          },
        ],
      },
      {
        id: 'uvea-retina',
        seeds: [
          {
            topic: 'Central retinal artery occlusion (CRAO)',
            stem: 'Which fundoscopic finding is classic for acute central retinal artery occlusion?',
            vignette: 'A 74-year-old male with atrial fibrillation experiences sudden, painless, complete loss of vision in his right eye ("like a curtain falling"). Visual acuity is reduced to light perception. Afferent pupillary defect is present.',
            options: ['Pale, ischemic retinal whitening with a "cherry-red spot" at the fovea', '"Blood and thunder" extensive retinal flame hemorrhages', 'Multiple cotton-wool spots and microaneurysms', 'Subretinal fluid with pigment epithelial detachment'],
            correct: 0,
            explanation: 'Central retinal artery occlusion (CRAO) is typically caused by thromboembolism. The entire retina becomes ischemic and edematous (appearing pale and white). The fovea retains its red choroidal vascular color through the thin foveal retina, producing a pathognomonic "cherry-red spot."',
            objective: 'Central retinal artery occlusion presents with sudden painless monocular vision loss and a cherry-red spot on a pale ischemic retina.',
            mnemonic: 'CRAO = Cherry-Red spot on pale retina; CRVO = Blood and thunder hemorrhages.',
          },
        ],
      },
      {
        id: 'strabismus-neuro',
        seeds: [
          {
            topic: 'Oculomotor (CN III) palsy: Pupillary involvement',
            stem: 'Pupillary dilation with complete ptosis and a "down-and-out" eye position is an emergency because it most commonly heralds which life-threatening lesion?',
            vignette: 'A 50-year-old female presents with sudden onset of severe headache, ptosis of the right upper eyelid, and diplopia. On examination, the right eye is positioned downward and outward, and the right pupil is 6 mm, fixed and non-reactive to light.',
            options: ['Posterior communicating artery (PCOM) aneurysm compression', 'Microvascular ischemic third nerve palsy (diabetic neuropathy)', 'Multiple sclerosis plaque in the medial longitudinal fasciculus', 'Myasthenia gravis crisis'],
            correct: 0,
            explanation: 'The parasympathetic pupilloconstrictor fibers course superficially along the outer surface of CN III. An expanding aneurysm of the posterior communicating artery (PCOM) compresses these outer fibers first, producing a dilated pupil (blown pupil) with "down-and-out" gaze, requiring urgent angiography to prevent fatal subarachnoid hemorrhage.',
            objective: 'A pupil-involving third nerve palsy (down-and-out with mydriasis) is an emergency due to suspected PCOM aneurysm.',
            mnemonic: 'Pupil involved = PCOM aneurysm (Pressure from outside); Pupil spared = Diabetic ischemia (interior core).',
          },
        ],
      },
    ],
  },

  // ----------------------------------------------------
  // ENT (OTORHINOLARYNGOLOGY) (ent)
  // ----------------------------------------------------
  {
    id: 'ent',
    prefix: 'ent',
    reference: "Logan Turner's Diseases of the Nose, Throat and Ear 11th Ed.",
    chapters: [
      {
        id: 'otology',
        seeds: [
          {
            topic: 'Rinne and Weber tuning fork tests',
            stem: 'What tuning fork test pattern indicates right-sided conductive hearing loss (such as in otosclerosis or otitis media)?',
            vignette: 'A 35-year-old female presents with progressive hearing loss in her right ear. Otoscopy shows an intact, normal tympanic membrane. Tuning fork testing is performed using a 512 Hz fork.',
            options: ['Bone conduction > Air conduction in right ear (Rinne negative); Weber lateralizes to the right ear', 'Air conduction > Bone conduction in right ear (Rinne positive); Weber lateralizes to the left ear', 'Rinne positive in both ears; Weber lateralizes to the right ear', 'Rinne negative in left ear; Weber lateralizes to the right ear'],
            correct: 0,
            explanation: 'In conductive hearing loss, sound conduction through the external/middle ear is impaired. Bone conduction bypasses the block, making BC > AC (negative Rinne test) in the affected ear. In the Weber test, sound lateralizes to the affected (poor) ear because environmental ambient noise is masked.',
            objective: 'Conductive hearing loss produces a negative Rinne test (BC > AC) in the affected ear and Weber lateralizing to the affected ear.',
            mnemonic: 'Weber goes to the Bad ear in Conductive loss; to the Good ear in Sensorineural loss.',
          },
        ],
      },
      {
        id: 'rhinology',
        seeds: [
          {
            topic: 'Epistaxis & Kiesselbach plexus (Little area)',
            stem: 'Kiesselbach plexus on the anterior nasal septum is formed by an anastomosis of branches from which arterial systems?',
            vignette: 'A 14-year-old boy presents with brisk anterior epistaxis from his left nostril following nose-picking in dry winter air. Anterior rhinoscopy identifies active bleeding from a vascular plexus on the anterior-inferior nasal septum.',
            options: ['Anterior ethmoidal, sphenopalatine, greater palatine, and superior labial arteries', 'Internal carotid artery, vertebral artery, and middle meningeal artery', 'Posterior ethmoidal artery and ophthalmic artery alone', 'Facial artery and transverse facial artery'],
            correct: 0,
            explanation: 'Kiesselbach plexus (Little area) is the source of >90% of anterior epistaxis episodes. It is an arterial watershed anastomosis between the internal carotid (anterior ethmoidal artery) and external carotid (sphenopalatine, greater palatine, and superior labial arteries).',
            objective: 'Kiesselbach plexus on the anterior nasal septum is the most common site of epistaxis, supplied by both internal and external carotid branches.',
            mnemonic: 'Kiesselbach anastomosis: Sphenopalatine, Anterior ethmoidal, Labial (superior), Palatine (greater).',
          },
        ],
      },
      {
        id: 'pharynx-tonsils',
        seeds: [
          {
            topic: 'Peritonsillar abscess (Quinsy)',
            stem: 'Which clinical feature is characteristic of a peritonsillar abscess (quinsy) compared to uncomplicated acute tonsillitis?',
            vignette: 'A 20-year-old male with severe sore throat and fever presents with inability to open his mouth (trismus), a "hot potato" muffled voice, and drooling. Examination shows marked unilateral left peritonsillar fullness with deviation of the uvula to the contralateral right side.',
            options: ['Severe trismus with contralateral uvular deviation; requires aspiration/drainage', 'Bilateral symmetric tonsillar enlargement with gray pseudomembrane', 'Clear oral mucosa with submandibular "woody" induration', 'Absence of fever and normal voice'],
            correct: 0,
            explanation: 'Peritonsillar abscess (quinsy) is a collection of pus in the peritonsillar space between the tonsillar capsule and superior pharyngeal constrictor. Clinical hallmarks are severe unremitting unilateral pain, trismus (due to pterygoid muscle irritation), "hot potato" voice, and contralateral uvular deviation.',
            objective: 'Peritonsillar abscess presents with unilateral tonsillar bulging, uvular deviation away from the affected side, and trismus; managed with needle aspiration/drainage and antibiotics.',
            mnemonic: 'Quinsy = Uvula pushed to the opposite side + Trismus.',
          },
        ],
      },
      {
        id: 'larynx-stridor',
        seeds: [
          {
            topic: 'Acute Epiglottitis & "Thumbprint" sign',
            stem: 'What is the most crucial initial management step in a child suspected of acute epiglottitis?',
            vignette: 'A 4-year-old unvaccinated child is brought to the ED in toxic distress, sitting in the "tripod" position (leaning forward, neck hyperextended, chin thrust forward) with high fever, drooling, dysphagia, and inspiratory stridor. Lateral neck radiography demonstrates a swollen, enlarged epiglottis ("thumbprint sign").',
            options: ['Securing the airway immediately in the operating room under controlled conditions', 'Direct inspection of the posterior pharynx with a wooden tongue blade in the triage room', 'Immediate administration of oral corticosteroids without monitoring', 'Performing emergency cricothyroidotomy in the waiting area'],
            correct: 0,
            explanation: 'Acute epiglottitis (most commonly due to Haemophilus influenzae type b) is a life-threatening airway emergency. Direct examination of the pharynx with a tongue depressor can trigger fatal reflex laryngospasm. The child must be kept calm and taken directly to the operating room for endotracheal intubation by experienced personnel.',
            objective: 'Acute epiglottitis requires immediate airway protection in a controlled operating room setting; aggressive pharyngeal examination with a tongue depressor is contraindicated.',
            mnemonic: 'Epiglottitis: Tripod position, Drooling, Thumbprint sign -> Protect Airway!',
          },
        ],
      },
      {
        id: 'head-neck-ent',
        seeds: [
          {
            topic: 'Pleomorphic adenoma of parotid gland',
            stem: 'Which histological description is characteristic of a pleomorphic adenoma (benign mixed tumor) of the parotid gland?',
            vignette: 'A 44-year-old female presents with a painless, slow-growing, mobile, non-tender mass at the angle of her right mandible. Facial nerve function is completely symmetrical and intact. Fine-needle aspiration biopsy is performed.',
            options: ['Biphasic mixture of epithelial/myoepithelial cells and chondromyxoid stroma', 'Bilayered oncocytic epithelium lining cystic spaces with lymphoid stroma', 'Infiltrative cords of mucin-secreting and squamous cells', 'Sheets of poorly differentiated atypical cells with perineural invasion'],
            correct: 0,
            explanation: 'Pleomorphic adenoma (benign mixed tumor) is the most common neoplasm of the salivary glands (accounting for 80% of parotid tumors). Histologically, it is biphasic, consisting of epithelial and myoepithelial cells embedded within a variable mesenchymal-like chondromyxoid stroma.',
            objective: 'Pleomorphic adenoma is the most common salivary tumor; histologically displays mixed epithelial and chondromyxoid stroma; facial nerve is spared in benign disease.',
            mnemonic: 'Pleomorphic = Multiple forms (epithelial + myxoid/chondroid).',
          },
        ],
      },
    ],
  },
];
