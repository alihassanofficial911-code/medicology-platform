import { SubjectDefinition } from './defs_year1';

export const YEAR2_SUBJECTS: SubjectDefinition[] = [
  // ----------------------------------------------------
  // PATHOLOGY (path)
  // ----------------------------------------------------
  {
    id: 'pathology',
    prefix: 'path',
    reference: 'Robbins & Cotran Pathologic Basis of Disease 10th Ed.',
    chapters: [
      {
        id: 'cell-injury',
        seeds: [
          {
            topic: 'Coagulative necrosis vs Liquefactive necrosis',
            stem: 'Which type of necrosis is characteristic of ischemic infarction in solid organs (heart, kidney, spleen) versus brain tissue?',
            vignette: 'An autopsy is performed on a 68-year-old male who died of an acute wedge-shaped myocardial infarct. Histology of the affected myocardium demonstrates ghost-like cell outlines with loss of nuclei and preserved tissue architecture.',
            options: ['Coagulative necrosis in myocardium; liquefactive necrosis in brain tissue', 'Liquefactive necrosis in myocardium; fat necrosis in brain', 'Caseous necrosis in myocardium; fibrinoid necrosis in brain', 'Gangrenous necrosis in myocardium; coagulative necrosis in brain'],
            correct: 0,
            explanation: 'Ischemia in solid organs (except the brain) causes coagulative necrosis, where protein denaturation predominates over enzymatic lysis, preserving the basic structural outline of dead cells for several days. In contrast, CNS hypoxic injury produces liquefactive necrosis due to abundant hydrolytic lysosomal enzymes.',
            objective: 'Coagulative necrosis preserves cellular outlines in solid organ infarcts; liquefactive necrosis occurs in brain infarcts and bacterial abscesses.',
            mnemonic: 'Coagulative = Cardiac/Solid organs; Liquefactive = Liquid brain & Abscess.',
          },
        ],
      },
      {
        id: 'inflammation-repair',
        seeds: [
          {
            topic: 'Granulomatous inflammation & Langhans giant cells',
            stem: 'Which cytokine released by antigen-stimulated CD4+ Th1 lymphocytes is the principal mediator of macrophage activation and epithelioid cell transformation?',
            vignette: 'A lung biopsy from a 34-year-old immigrant with chronic cough, night sweats, and weight loss demonstrates caseating granulomas with central amorphous eosinophilic debris surrounded by rimmed lymphocytes and multinucleated Langhans giant cells.',
            options: ['Interferon-gamma (IFN-γ)', 'Interleukin-4 (IL-4)', 'Interleukin-10 (IL-10)', 'Transforming growth factor-beta (TGF-β)'],
            correct: 0,
            explanation: 'In granulomatous inflammation, antigen-presenting macrophages secrete IL-12, inducing naive T cells to differentiate into Th1 cells. Th1 cells release interferon-gamma (IFN-γ), which potently activates macrophages into epithelioid histiocytes and multinucleated giant cells.',
            objective: 'Interferon-gamma (IFN-γ) secreted by Th1 cells is the key cytokine driving granuloma formation and macrophage activation.',
            mnemonic: 'Th1 makes IFN-γ to turn ordinary Macrophages into Super Epithelioid cells.',
          },
        ],
      },
      {
        id: 'hemodynamic-disorders',
        seeds: [
          {
            topic: 'Virchow triad & Thromboembolism',
            stem: 'Which factor of Virchow triad is primarily responsible for the development of deep venous thrombosis in this patient?',
            vignette: 'A 72-year-old male who underwent total knee arthroplasty 5 days ago and remained bedridden suddenly develops tachypnea, pleuritic chest pain, and hemoptysis. Right calf examination shows unilateral edema and tenderness.',
            options: ['Stasis of blood flow', 'Endothelial denudation and shear stress', 'Inherited antithrombin III deficiency', 'Arterial turbulent jet flow'],
            correct: 0,
            explanation: 'Virchow triad consists of endothelial injury, stasis or turbulent blood flow, and hypercoagulability. Prolonged postoperative immobilization causes venous stasis in the deep veins of the lower extremities, the most critical factor initiating deep venous thrombosis.',
            objective: 'Virchow triad components are endothelial injury, venous stasis, and hypercoagulability, predisposing to venous thromboembolism.',
            mnemonic: 'Virchow Triad: SHE (Stasis, Hypercoagulability, Endothelial damage).',
          },
        ],
      },
      {
        id: 'neoplasia',
        seeds: [
          {
            topic: 'Tumor suppressor genes (TP53 & Rb)',
            stem: 'The p53 protein normally arrests the cell cycle at which phase transition in response to DNA damage?',
            vignette: 'Genetic analysis of a resected colon adenocarcinoma demonstrates loss-of-heterozygosity with a missense mutation in the TP53 gene on chromosome 17p.',
            options: ['G1 to S phase checkpoint', 'G2 to M phase checkpoint', 'Metaphase to anaphase transition', 'S phase to G2 phase checkpoint'],
            correct: 0,
            explanation: 'The TP53 tumor suppressor gene encodes p53, the "guardian of the genome." When DNA damage occurs, p53 accumulates and upregulates p21 (a cyclin-dependent kinase inhibitor), which inhibits cyclin D/CDK4 and cyclin E/CDK2 complexes, arresting cells at the G1/S checkpoint to allow DNA repair or induce apoptosis via BAX.',
            objective: 'p53 arrests the cell cycle at the G1/S transition via p21 induction to enable DNA repair or trigger apoptosis.',
            mnemonic: 'p53 = Guardian of the genome at the G1/S gate.',
          },
        ],
      },
      {
        id: 'infectious-pathology',
        seeds: [
          {
            topic: 'Rheumatic heart disease & Aschoff bodies',
            stem: 'Which pathognomonic histological lesion is diagnostic of acute rheumatic myocarditis?',
            vignette: 'An 11-year-old child presents with migratory polyarthritis, chorea, and a new holosystolic murmur 3 weeks following an untreated sore throat. Myocardial biopsy demonstrates focal interstitial granulomatous nodules with plump macrophages containing wavy chromatin (Anitschkow cells).',
            options: ['Aschoff bodies containing Anitschkow "caterpillar" cells', 'Ghon focus with pleural fibrotic capping', 'Councilman eosinophilic apoptotic bodies', 'Psammoma calcification bodies'],
            correct: 0,
            explanation: 'Acute rheumatic carditis is characterized by pathognomonic Aschoff bodies within the myocardium. These granulomatous structures contain T lymphocytes, plasma cells, and plump reactive histiocytes with distinct wavy, slender chromatin ribbons known as Anitschkow cells ("caterpillar cells").',
            objective: 'Aschoff bodies with Anitschkow caterpillar cells are pathognomonic for acute rheumatic myocarditis.',
            mnemonic: 'JONES criteria for Rheumatic fever; Aschoff nodules with Caterpillar cells.',
          },
        ],
      },
      {
        id: 'systemic-pathology',
        seeds: [
          {
            topic: 'Atherosclerosis pathogenesis & Foam cells',
            stem: 'Foam cells in early atheromatous fatty streaks are primarily derived from which cell lineage after engulfing oxidized LDL?',
            vignette: 'Autopsy of a 45-year-old with coronary artery disease reveals aortic intimal fatty streaks. Microscopic examination of the intima demonstrates lipid-laden foamy macrophages.',
            options: ['Circulating blood monocytes transforming into tissue macrophages', 'Vascular adventitial fibroblasts', 'Circulating platelets', 'Perivascular mast cells'],
            correct: 0,
            explanation: 'The earliest lesion of atherosclerosis (fatty streak) begins with endothelial injury followed by entry of circulating monocytes into the subendothelial space. These monocytes differentiate into macrophages, express scavenger receptors, and phagocytose oxidized low-density lipoproteins (oxLDL), becoming lipid-engorged foam cells.',
            objective: 'Atherosclerotic foam cells arise primarily from circulating monocytes/macrophages that ingest oxidized LDL in the subendothelial space.',
            mnemonic: 'Monocytes migrate, eat oxidized LDL, and become Foam cells.',
          },
        ],
      },
    ],
  },

  // ----------------------------------------------------
  // PHARMACOLOGY (pharm)
  // ----------------------------------------------------
  {
    id: 'pharmacology',
    prefix: 'pharm',
    reference: 'Katzung Basic & Clinical Pharmacology 15th Ed.',
    chapters: [
      {
        id: 'general-pharmacology',
        seeds: [
          {
            topic: 'Competitive vs Non-competitive Antagonism',
            stem: 'How does a competitive antagonist alter the dose-response curve of a full agonist on a Lineweaver-Burk or log-dose curve?',
            vignette: 'In an isolated organ bath pharmacological assay, the addition of increasing concentrations of drug X shifts the agonist concentration-response curve to the right without reducing the maximal achievable response (Emax).',
            options: ['Increases EC50 (shifts curve right) without changing Emax', 'Decreases Emax without changing EC50', 'Decreases both EC50 and Emax', 'Increases Emax and decreases EC50'],
            correct: 0,
            explanation: 'A competitive antagonist binds reversibly to the same active receptor site as the agonist. High concentrations of the agonist can overcome the block; therefore, Emax is maintained, but a higher agonist concentration is required, which increases the EC50 (shifts the log-concentration curve to the right).',
            objective: 'Competitive antagonists increase the EC50 (shift curve right) without altering the maximal response (Emax).',
            mnemonic: 'Competitive = Competing for same spot; can be overcome with more agonist (Emax preserved).',
          },
        ],
      },
      {
        id: 'ans-pharmacology',
        seeds: [
          {
            topic: 'Organophosphate toxicity & Pralidoxime (2-PAM)',
            stem: 'Which antidote should be administered immediately alongside atropine to reactivate acetylcholinesterase at the neuromuscular junction?',
            vignette: 'A 38-year-old agricultural worker is brought to the emergency department after accidental exposure to an organophosphate insecticide. He presents with pinpoint pupils, hypersalivation, lacrimation, diarrhea, wheezing, and generalized muscle fasciculations followed by flaccid weakness.',
            options: ['Pralidoxime (2-PAM)', 'Neostigmine', 'Physostigmine', 'Naloxone'],
            correct: 0,
            explanation: 'Organophosphates irreversibly inhibit acetylcholinesterase, leading to acetylcholine accumulation at muscarinic and nicotinic receptors. While atropine blocks muscarinic manifestations, pralidoxime (2-PAM) hydrolyzes the organophosphate-enzyme bond before "aging" occurs, regenerating active AChE at nicotinic neuromuscular junctions.',
            objective: 'Pralidoxime (2-PAM) regenerates acetylcholinesterase at nicotinic sites, reversing muscle weakness in organophosphate poisoning.',
            mnemonic: 'DUMBBELLS for cholinergic excess; Atropine for muscarinic, Pralidoxime for nicotinic.',
          },
        ],
      },
      {
        id: 'cvs-pharmacology',
        seeds: [
          {
            topic: 'ACE inhibitors & Bradykinin cough / Angioedema',
            stem: 'Accumulation of which endogenous peptide is responsible for the dry cough and angioedema associated with lisinopril?',
            vignette: 'A 55-year-old hypertensive patient started on lisinopril 3 weeks ago presents with an intractable, nonproductive dry cough and facial lip swelling. Chest radiography is clear.',
            options: ['Bradykinin and Substance P', 'Angiotensin II', 'Endothelin-1', 'Thromboxane A2'],
            correct: 0,
            explanation: 'Angiotensin-converting enzyme (ACE) is identical to kininase II, which degrades bradykinin and substance P. Inhibition of ACE leads to the pulmonary accumulation of bradykinin and substance P, stimulating bronchial irritation (cough) and increased capillary permeability (angioedema).',
            objective: 'ACE inhibitor-induced cough and angioedema are mediated by elevated levels of bradykinin and substance P due to blocked degradation.',
            mnemonic: 'ACEi = Bradykinin cough; ARBs (losartan) do not cause bradykinin accumulation.',
          },
        ],
      },
      {
        id: 'cns-pharmacology',
        seeds: [
          {
            topic: 'Benzodiazepines mechanism & Flumazenil antidote',
            stem: 'Benzodiazepines exert their sedative and anxiolytic actions primarily by increasing which electrophysiological property of GABA-A receptors?',
            vignette: 'A 30-year-old female presents to the ED with stupor and slurred speech following an acute overdose of alprazolam. Her respirations are 10/min and pupils are normal.',
            options: ['Frequency of chloride channel opening', 'Duration of chloride channel opening', 'Sodium channel inactivation', 'NMDA receptor blockade'],
            correct: 0,
            explanation: 'Benzodiazepines bind allosterically to the GABA-A receptor, facilitating GABA binding and increasing the FREQUENCY of chloride channel opening, causing hyperpolarization. (Barbiturates increase the DURATION of opening). The specific competitive antagonist is flumazenil.',
            objective: 'Benzodiazepines increase the frequency of GABA-A chloride channel opening; barbiturates increase the duration of opening.',
            mnemonic: 'Frenzy with Benzos (Frequency); BaDurate with Barbiturates (Duration).',
          },
        ],
      },
      {
        id: 'antimicrobials',
        seeds: [
          {
            topic: 'Aminoglycosides nephrotoxicity and ototoxicity',
            stem: 'Aminoglycosides bind to which ribosomal subunit, and what are their two classic dose-limiting toxicities?',
            vignette: 'A 64-year-old male with Pseudomonas aeruginosa bacteremia is treated with gentamicin. After 8 days of therapy, his serum creatinine rises from 1.0 to 2.8 mg/dL and he complains of bilateral high-frequency hearing loss and vertigo.',
            options: ['30S ribosomal subunit; nephrotoxicity and ototoxicity', '50S ribosomal subunit; bone marrow suppression', '50S ribosomal subunit; red man syndrome', 'DNA topoisomerase II; tendon rupture'],
            correct: 0,
            explanation: 'Aminoglycosides (gentamicin, amikacin) inhibit bacterial protein synthesis by binding irreversibly to the 30S ribosomal subunit, causing mRNA misreading. Their primary dose-limiting adverse effects are acute tubular necrosis (nephrotoxicity) and vestibular/cochlear hair cell damage (ototoxicity).',
            objective: 'Aminoglycosides bind the 30S ribosomal subunit and cause ototoxicity (auditory/vestibular) and nephrotoxicity.',
            mnemonic: 'Buy AT 30, CCEeLL at 50 (Aminoglycosides, Tetracyclines bind 30S).',
          },
        ],
      },
      {
        id: 'analgesics',
        seeds: [
          {
            topic: 'Acetaminophen toxicity & N-acetylcysteine (NAC)',
            stem: 'N-acetylcysteine (NAC) prevents hepatic necrosis in acetaminophen overdose primarily through which biochemical mechanism?',
            vignette: 'A 24-year-old female is brought to the emergency room 6 hours after ingesting 25 tablets of 500 mg paracetamol (acetaminophen). Serum AST and ALT levels are beginning to rise.',
            options: ['Replenishing intrahepatic glutathione stores to conjugate NAPQI', 'Direct competitive inhibition of CYP2E1 enzymes', 'Chelation of circulating free acetaminophen', 'Induction of renal tubular excretion via urinary alkalinization'],
            correct: 0,
            explanation: 'In acetaminophen overdose, normal glucuronidation and sulfation pathways are saturated. CYP2E1 metabolizes excess drug into the toxic intermediate N-acetyl-p-benzoquinone imine (NAPQI). When glutathione stores drop below 30%, NAPQI binds covalently to hepatic proteins causing centrilobular necrosis. NAC restores hepatic glutathione.',
            objective: 'N-acetylcysteine acts as a glutathione substitute and precursor to neutralize toxic NAPQI in acetaminophen overdose.',
            mnemonic: 'NAC Neutralizes Acetaminophen by Conjugating NAPQI with Glutathione.',
          },
        ],
      },
    ],
  },

  // ----------------------------------------------------
  // MICROBIOLOGY (micro)
  // ----------------------------------------------------
  {
    id: 'microbiology',
    prefix: 'micro',
    reference: "Jawetz, Melnick & Adelberg's Medical Microbiology 28th Ed.",
    chapters: [
      {
        id: 'general-bacteriology',
        seeds: [
          {
            topic: 'Endotoxin (LPS) vs Exotoxin',
            stem: 'Which chemical moiety of lipopolysaccharide (LPS) is the active toxic component responsible for septic shock?',
            vignette: 'A hospitalized patient with Escherichia coli urosepsis develops profound hypotension (BP 75/40 mmHg), fever (39.5°C), and disseminated intravascular coagulation (DIC) mediated by macrophage activation and cytokine release (TNF-α and IL-1).',
            options: ['Lipid A', 'O-antigen polysaccharide', 'Core oligosaccharide', 'Peptidoglycan cross-links'],
            correct: 0,
            explanation: 'Lipopolysaccharide (endotoxin) is found in the outer membrane of gram-negative bacteria. Lipid A is the toxic, hydrophobic anchor that binds TLR4/CD14 complexes on monocytes and macrophages, triggering the massive release of TNF-alpha, IL-1, and nitric oxide responsible for septic shock.',
            objective: 'Lipid A is the toxic component of gram-negative endotoxin (LPS) that triggers macrophage activation and septic shock.',
            mnemonic: 'Lipid A = Activates macrophages; O-antigen = Outer polysaccharide.',
          },
        ],
      },
      {
        id: 'systemic-bacteriology',
        seeds: [
          {
            topic: 'Streptococcus pneumoniae characteristics',
            stem: 'Which microbiological triad identifies Streptococcus pneumoniae on laboratory culture?',
            vignette: 'A 67-year-old male presents with sudden onset of shaking chills, high fever, productive cough with rust-colored sputum, and right middle lobe consolidation. Sputum Gram stain reveals lancet-shaped gram-positive diplococci.',
            options: ['Alpha-hemolytic, optochin-sensitive, bile-soluble', 'Beta-hemolytic, bacitracin-sensitive, PYR-positive', 'Gamma-hemolytic, grows in 6.5% NaCl, bile-esculin positive', 'Alpha-hemolytic, optochin-resistant, insoluble in bile'],
            correct: 0,
            explanation: 'Streptococcus pneumoniae is a gram-positive, lancet-shaped diplococcus that produces alpha-hemolysis (greenish discoloration on blood agar). It is uniquely sensitive to optochin (ethylhydrocupreine) and soluble in bile salts, which differentiates it from viridans streptococci.',
            objective: 'Streptococcus pneumoniae is alpha-hemolytic, optochin-sensitive, and bile-soluble, with a prominent polysaccharide capsule.',
            mnemonic: 'OVRPS: Optochin Viridans Resistant, Pneumococci Sensitive.',
          },
        ],
      },
      {
        id: 'immunology',
        seeds: [
          {
            topic: 'Type I vs Type II vs Type III vs Type IV Hypersensitivity',
            stem: 'Post-streptococcal glomerulonephritis and serum sickness represent which type of hypersensitivity reaction?',
            vignette: 'A 9-year-old boy develops facial puffiness, dark cola-colored urine, and hypertension 2 weeks following a cutaneous impetigo infection. Serum complement C3 is markedly decreased, and renal biopsy reveals subepithelial immune complex humps.',
            options: ['Type III hypersensitivity (immune complex-mediated)', 'Type I hypersensitivity (IgE-mediated mast cell degranulation)', 'Type II hypersensitivity (antibody-dependent cellular cytotoxicity)', 'Type IV hypersensitivity (T-cell-mediated delayed type)'],
            correct: 0,
            explanation: 'Post-streptococcal glomerulonephritis (PSGN) is a classic Type III hypersensitivity reaction. Circulating antigen-antibody complexes deposit in the glomerular basement membrane, activating the classic complement cascade (consuming C3) and attracting neutrophils.',
            objective: 'Type III hypersensitivity involves circulating immune complexes depositing in tissues and consuming complement (PSGN, SLE, serum sickness).',
            mnemonic: 'ACID: Type I (Allergy), Type II (Cytotoxic), Type III (Immune complex), Type IV (Delayed).',
          },
        ],
      },
      {
        id: 'virology',
        seeds: [
          {
            topic: 'Hepatitis B serology interpretation',
            stem: 'Which serological profile confirms that this patient has achieved successful immunity via vaccination rather than natural recovery?',
            vignette: 'A 24-year-old medical student undergoes baseline occupational health screening prior to clinical rotations. Serum testing is conducted for Hepatitis B virus markers.',
            options: ['Positive anti-HBs only; negative anti-HBc and HBsAg', 'Positive anti-HBs and positive anti-HBc IgG; negative HBsAg', 'Positive HBsAg and positive HBeAg', 'Positive anti-HBc IgM only'],
            correct: 0,
            explanation: 'The Hepatitis B vaccine contains recombinant surface antigen (HBsAg) only. Therefore, successful vaccination produces antibodies against HBsAg (positive anti-HBs) without antibodies to the core antigen (negative anti-HBc). Natural resolved infection produces both anti-HBs and anti-HBc IgG.',
            objective: 'Hepatitis B vaccination results in positive anti-HBs with negative anti-HBc; resolved natural infection shows positive anti-HBs AND anti-HBc IgG.',
            mnemonic: 'Vaccinated = anti-HBs ONLY; Natural cure = anti-HBs AND anti-HBc IgG.',
          },
        ],
      },
      {
        id: 'mycology-infection',
        seeds: [
          {
            topic: 'Cryptococcus neoformans & India ink',
            stem: 'Which microbiological diagnostic test rapidly demonstrates the wide gelatinous capsule of this yeast?',
            vignette: 'A 38-year-old HIV-infected male with a CD4 count of 45 cells/mcL presents with progressive headache, low-grade fever, and mild neck stiffness. Lumbar puncture demonstrates elevated opening pressure and clear cerebrospinal fluid.',
            options: ['India ink preparation showing round budding yeast with halos', 'KOH mount showing pseudohyphae and blastoconidia', 'Silver stain showing branching septate hyphae at 45 degrees', 'Acid-fast stain showing filamentous branching rods'],
            correct: 0,
            explanation: 'Cryptococcus neoformans is an opportunistic encapsulated yeast transmitted by pigeon droppings. On India ink examination of CSF, the thick polysaccharide capsule excludes the carbon particles, appearing as a clear halo surrounding round budding yeasts.',
            objective: 'Cryptococcus neoformans is an encapsulated budding yeast identified by India ink (clear halo) and mucicarmine staining (red capsule).',
            mnemonic: 'Cryptococcus = Capsule clear on India ink, causes meningitis in AIDS.',
          },
        ],
      },
    ],
  },

  // ----------------------------------------------------
  // PARASITOLOGY (para)
  // ----------------------------------------------------
  {
    id: 'parasitology',
    prefix: 'para',
    reference: "Markell and Voge's Medical Parasitology 9th Ed.",
    chapters: [
      {
        id: 'trematodes',
        seeds: [
          {
            topic: 'Schistosoma haematobium & Bladder cancer',
            stem: 'Chronic infection with this parasite predisposes to which specific histological type of bladder malignancy?',
            vignette: 'A 50-year-old farmer from Upper Egypt presents with terminal hematuria, dysuria, and pelvic discomfort. Urine microscopy reveals large oval eggs with a prominent terminal spine. Cystoscopy demonstrates sandy patches and a large exophytic mass on the posterior bladder wall.',
            options: ['Squamous cell carcinoma of the bladder', 'Transitional cell (urothelial) carcinoma', 'Bladder adenocarcinoma', 'Small cell neuroendocrine carcinoma'],
            correct: 0,
            explanation: 'Schistosoma haematobium flukes inhabit the vesical and pelvic venous plexuses. Chronic deposition of terminal-spined eggs in the bladder wall induces chronic inflammation, squamous metaplasia, and a markedly increased risk of squamous cell carcinoma of the urinary bladder.',
            objective: 'Schistosoma haematobium (terminal-spined eggs) causes chronic cystitis and is a major risk factor for squamous cell carcinoma of the bladder.',
            mnemonic: 'Schistosoma Haematobium = Terminal spine, Hematuria, Squamous cell cancer.',
          },
        ],
      },
      {
        id: 'cestodes',
        seeds: [
          {
            topic: 'Echinococcus granulosus (Hydatid cyst)',
            stem: 'What is the most dreaded acute complication of accidental needle puncture or intraoperative spillage of hydatid cyst fluid?',
            vignette: 'A 42-year-old shepherd presents with dull right upper quadrant abdominal pain. Abdominal CT demonstrates a large, well-defined, calcified unilocular cystic lesion in the right hepatic lobe containing multiple internal daughter cysts.',
            options: ['Severe life-threatening anaphylactic shock', 'Acute Budd-Chiari syndrome', 'Rapid malignant transformation to cholangiocarcinoma', 'Fulminant amebic liver abscess'],
            correct: 0,
            explanation: 'Hydatid disease is caused by Echinococcus granulosus (dog tapeworm, sheep intermediate host). The cyst fluid contains highly antigenic larval proteins. Rupture or accidental percutaneous aspiration can release these antigens, triggering acute severe anaphylaxis and secondary peritoneal seeding.',
            objective: 'Echinococcus granulosus causes liver hydatid cysts; leakage of cyst contents carries a high risk of fatal anaphylactic shock.',
            mnemonic: 'Hydatid cyst = Do not spill fluid! Causes anaphylaxis.',
          },
        ],
      },
      {
        id: 'nematodes',
        seeds: [
          {
            topic: 'Enterobius vermicularis (Pinworm)',
            stem: 'Which simple diagnostic test is the method of choice to detect this parasitic infection?',
            vignette: 'A 5-year-old child presents with intense nocturnal perianal pruritus and restless sleep. Several classmates in his preschool have similar symptoms. Inspection reveals excoriated perianal skin.',
            options: ['Cellulose acetate tape (Scotch tape) test applied to perianal skin in the morning', 'Standard stool concentration for ova and parasites', 'Serum eosinophil cationic protein', 'Enzyme-linked immunosorbent assay (ELISA) for anti-nematode IgG'],
            correct: 0,
            explanation: 'Enterobius vermicularis (pinworm) female worms migrate to the perianal area at night to deposit asymmetric, D-shaped eggs. Stool O&P is insensitive because eggs are deposited outside the bowel lumen. The cellophane tape test applied in the early morning recovers eggs for microscopic identification.',
            objective: 'Enterobius vermicularis is diagnosed via the Scotch tape test showing asymmetric D-shaped eggs; treated with mebendazole or pyrantel pamoate.',
            mnemonic: 'Pinworm = Perianal itching at night; diagnosed by Pinning tape to skin.',
          },
        ],
      },
      {
        id: 'protozoa',
        seeds: [
          {
            topic: 'Entamoeba histolytica & Amebic liver abscess',
            stem: 'What is the classic description of the aspirated fluid from this liver lesion, and how does it differ from a pyogenic abscess?',
            vignette: 'A 35-year-old traveler returns from an endemic region with fever, right upper quadrant pain, and leukocytosis. Liver ultrasound shows a solitary hypoechoic abscess in the superior right lobe. Diagnostic aspiration yields thick, reddish-brown fluid without foul odor.',
            options: ['"Anchovy paste" odorless reddish-brown fluid; negative for bacterial growth', 'Creamy foul-smelling yellow pus containing gram-negative rods', 'Clear serous fluid with hydatid sand', 'Milky chylous fluid with high triglyceride content'],
            correct: 0,
            explanation: 'Entamoeba histolytica causes amebic colitis (flask-shaped ulcers) and trophozoites can ascend via the portal vein to form an amebic liver abscess. The fluid consists of necrotic liquefied hepatocytes resembling "anchovy paste" or chocolate sauce, typically sterile on routine bacterial culture.',
            objective: 'Amebic liver abscess produces sterile "anchovy paste" fluid; treated with metronidazole followed by a luminal agent (paromomycin).',
            mnemonic: 'Ameba = Anchovy paste liver abscess, Flask-shaped ulcers, Metronidazole.',
          },
        ],
      },
      {
        id: 'entomology',
        seeds: [
          {
            topic: 'Arthropod vectors: Anopheles, Phlebotomus, Glossina',
            stem: 'Which insect vector transmits Leishmania donovani, the causative agent of visceral leishmaniasis (Kala-azar)?',
            vignette: 'A 29-year-old archaeologist working in the Middle East presents with spiking fevers, massive hepatosplenomegaly, pancytopenia, and hypergammaglobulinemia. Bone marrow biopsy demonstrates intracellular amastigotes inside macrophages.',
            options: ['Female sandfly (Phlebotomus species)', 'Female Anopheles mosquito', 'Tsetse fly (Glossina species)', 'Blackfly (Simulium species)'],
            correct: 0,
            explanation: 'Visceral leishmaniasis (Kala-azar) is transmitted by the bite of the female phlebotomine sandfly (Phlebotomus in the Old World, Lutzomyia in the New World). The promastigote form is injected and transforms into amastigotes inside host reticuloendothelial macrophages.',
            objective: 'Leishmaniasis is transmitted by the sandfly (Phlebotomus), presenting as intracellular amastigotes within macrophages.',
            mnemonic: 'Sandfly transmits Leishmania; Anopheles transmits Malaria; Tsetse transmits Trypanosoma.',
          },
        ],
      },
    ],
  },
];
