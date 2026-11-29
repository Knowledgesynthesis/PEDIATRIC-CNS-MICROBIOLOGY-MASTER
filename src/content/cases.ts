import type { ClinicalCase } from './types'

/** Stepwise cases: reveal one step at a time, commit to an answer, then read the teaching. */
export const cases: ClinicalCase[] = [
  /* ------------------------------------------------------------ foundations */
  {
    id: 'cgd-aspergillus',
    title: 'A mold abscess in a “healthy” boy',
    module: 'foundations',
    age: 'Child',
    level: 2,
    steps: [
      {
        label: 'Presentation',
        findings: ['6-year-old boy with 1 week of headache and a focal motor seizure.', 'Past history: *Serratia* cervical lymphadenitis at 2 years, a perianal abscess at 4.', 'Growth and vaccinations normal; no medications.'],
      },
      {
        label: 'Imaging and biopsy',
        findings: ['MRI: 2.5 cm ring-enhancing right frontal lesion with surrounding edema.', 'Stereotactic biopsy: necrotizing granulomatous inflammation; GMS shows the organisms pictured (hyphae 3–6 µm, regular septa, acute-angle branching).'],
        slide: { organism: 'aspergillus', stain: 'gms' },
        question: {
          prompt: 'How should the organism be reported?',
          options: ['Septate hyaline hyphae with acute-angle branching, consistent with a hyalohyphomycosis such as *Aspergillus*; culture and sequencing recommended', '*Aspergillus fumigatus*', 'Mucormycosis', '*Nocardia*'],
          answer: 0,
          explanation: 'Histologic “Aspergillus” is right only about 78% of the time; describe the morphology, give the most likely genus and request confirmation.',
        },
      },
      {
        label: 'The host',
        findings: ['Culture grows *Aspergillus nidulans*.', 'You add a sentence to the report about the host.'],
        question: {
          prompt: 'Which test does the report recommend?',
          options: ['Dihydrorhodamine (DHR) flow cytometry for chronic granulomatous disease', 'CH50 for complement deficiency', 'BTK sequencing', 'Sweat chloride'],
          answer: 0,
          explanation: 'Catalase-positive bacteria (*Serratia*, *S. aureus*) plus *Aspergillus* (especially *A. nidulans*) in a well child point to CGD. DHR showed absent oxidative burst; *CYBB* (X-linked) was mutated.',
        },
      },
    ],
    diagnosis: 'Cerebral aspergillosis (*A. nidulans*) revealing X-linked chronic granulomatous disease.',
    teaching: ['An unusual organism in a well child is a diagnosis about the host: recommend an inborn-error-of-immunity evaluation in the report.', 'CGD: catalase-positive bacteria, *Aspergillus*, *Nocardia*; screen with DHR.', 'Report molds descriptively and send fresh tissue for culture and sequencing.'],
    ddx: [
      { dx: 'Nocardia abscess', why: 'Also typical of CGD, but filaments are ~1 µm, beaded and modified acid-fast positive.' },
      { dx: 'Mucormycosis', why: 'Broad, pauciseptate ribbon-like hyphae with wide-angle branching.' },
      { dx: 'Glioma with necrosis', why: 'No organisms; atypical glial cells instead of granulomas.' },
    ],
    cite: ['winkelstein2000', 'shah2013'],
  },
  {
    id: 'tlr3-hse',
    title: 'HSV encephalitis — why this child?',
    module: 'foundations',
    age: 'Child',
    level: 3,
    steps: [
      {
        label: 'First episode',
        findings: ['5-year-old girl with fever, aphasia and right-sided seizures.', 'CSF: 85 WBC/µL (lymphocytes), protein 70 mg/dL; HSV-1 PCR positive.', 'MRI: left temporal and insular necrosis. She recovers with acyclovir.'],
      },
      {
        label: 'Eleven months later',
        findings: ['New fever and seizures; HSV-1 PCR positive again with new right temporal necrosis.', 'A cousin had HSV encephalitis in early childhood.'],
        question: {
          prompt: 'Which host pathway is most likely defective?',
          options: ['TLR3–UNC93B1–TRIF–IRF3 signaling (neuronal type I interferon)', 'Terminal complement', 'NADPH oxidase', 'CARD9'],
          answer: 0,
          explanation: 'Inborn errors of TLR3 signaling impair interferon production by CNS neurons and predispose to childhood HSV-1 encephalitis, sometimes recurrent or familial.',
        },
      },
      {
        label: 'A different relapse',
        findings: ['A year after the second episode, after recovery, she develops agitation, insomnia and abnormal movements. CSF HSV PCR is negative; MRI shows no new necrosis.'],
        question: {
          prompt: 'What should be sent now?',
          options: ['CSF and serum NMDA receptor antibodies', 'Another 21 days of acyclovir without testing', 'Brain biopsy for HSV IHC', 'Serum HSV IgG'],
          answer: 0,
          explanation: 'About 27% of HSE patients develop autoimmune encephalitis (mostly anti-NMDAR). Negative PCR and no new necrosis favor an autoimmune, not viral, relapse.',
        },
      },
    ],
    diagnosis: 'Recurrent HSV-1 encephalitis with a TLR3-pathway defect (UNC93B1), later anti-NMDAR encephalitis.',
    teaching: ['Recurrent or familial HSE → test the TLR3–interferon pathway.', 'Post-HSE “relapse” with negative PCR is often anti-NMDAR encephalitis.', 'HSV IHC cannot type the virus — use PCR.'],
    ddx: [
      { dx: 'Acyclovir-resistant HSV', why: 'Rare in immunocompetent hosts; PCR would be positive with new necrosis.' },
      { dx: 'ADEM', why: 'Multifocal white-matter demyelination, not recurrent temporal necrosis.' },
    ],
    cite: ['zhang2007', 'armangue2018'],
  },

  /* ------------------------------------------------------------ csf */
  {
    id: 'parechovirus-infant',
    title: 'Fever, irritability — and a normal CSF',
    module: 'csf',
    age: 'Infant',
    level: 2,
    steps: [
      {
        label: 'Presentation',
        findings: ['5-week-old with 2 days of fever to 39.4 °C, marked irritability and a red rash on the palms and soles.', 'Mother well; full-term birth.'],
      },
      {
        label: 'CSF',
        findings: ['WBC 3/µL, RBC 20/µL, protein 60 mg/dL, glucose 52 mg/dL (blood 95).', 'Gram stain negative.'],
        question: {
          prompt: 'How do you read this CSF?',
          options: ['Normal for age — but a normal count does not exclude viral encephalitis; send viral PCRs including parechovirus', 'Normal — meningitis and encephalitis are excluded', 'Abnormal protein — bacterial meningitis likely', 'Uninterpretable without RBC correction'],
          answer: 0,
          explanation: 'At 29–60 days, WBC ≤9/µL and protein ≤99 mg/dL are normal. Parechovirus (HPeV-3) typically causes encephalitis without pleocytosis.',
        },
      },
      {
        label: 'MRI',
        findings: ['Day 4: seizures. MRI shows symmetric periventricular white-matter diffusion restriction.', 'CSF enterovirus PCR negative.'],
        question: {
          prompt: 'Which test is most likely to make the diagnosis?',
          options: ['CSF parechovirus PCR', 'CSF HSV-2 PCR only', 'Serum enterovirus IgM', 'CSF VDRL'],
          answer: 0,
          explanation: 'Many enterovirus assays do not detect parechovirus; request it specifically. The periventricular white-matter pattern is characteristic.',
        },
      },
    ],
    diagnosis: 'Parechovirus-A3 encephalitis with periventricular white-matter injury.',
    teaching: ['Normal neonatal/infant CSF does not exclude HSV, parechovirus or early bacterial meningitis.', 'Ask for parechovirus PCR separately in infants <3 months.', 'Periventricular white-matter diffusion restriction in a febrile infant → parechovirus.'],
    ddx: [
      { dx: 'Neonatal HSV', why: 'Usually pleocytosis and cortical/multifocal necrosis; test anyway.' },
      { dx: 'Hypoxic–ischemic injury', why: 'No febrile illness; different distribution.' },
    ],
    cite: ['thomson2018', 'britton2016', 'verboon2008'],
  },
  {
    id: 'pam-lake',
    title: 'Meningitis after a summer swim',
    module: 'csf',
    age: 'Adolescent',
    level: 3,
    steps: [
      {
        label: 'Presentation',
        findings: ['12-year-old with severe headache, fever, vomiting and an altered sense of smell, 5 days after swimming in a warm lake.', 'Rapid decline to confusion and neck stiffness.'],
      },
      {
        label: 'CSF',
        findings: ['WBC 2,600/µL (90% neutrophils), glucose 18 mg/dL, protein 420 mg/dL.', 'Gram stain: no organisms. Multiplex PCR panel negative.'],
        question: {
          prompt: 'What is the most urgent additional test?',
          options: ['Wet mount of fresh, unrefrigerated CSF for motile amebae (and PCR through public health/CDC)', 'Repeat Gram stain', 'India ink', 'Acid-fast smear'],
          answer: 0,
          explanation: 'PAM mimics bacterial meningitis with a negative Gram stain. Motile trophozoites are seen on a warm wet mount; Giemsa-stained smears also show them.',
        },
      },
      {
        label: 'Autopsy',
        findings: ['Death on day 4 of illness. Hemorrhagic necrosis of the olfactory bulbs and orbitofrontal cortex.', 'Perivascular trophozoites with a large central karyosome; no cysts.'],
        slide: { organism: 'naegleria', stain: 'he' },
        question: {
          prompt: 'Which route of entry explains this distribution?',
          options: ['Olfactory neuroepithelium → cribriform plate → olfactory bulbs', 'Hematogenous seeding of the choroid plexus', 'Monocyte “Trojan horse”', 'Retrograde axonal transport from skin'],
          answer: 0,
          explanation: 'Naegleria fowleri enters with water forced into the nose and migrates along the olfactory nerves.',
        },
      },
    ],
    diagnosis: 'Primary amebic meningoencephalitis (*Naegleria fowleri*).',
    teaching: ['Neutrophilic CSF with very low glucose and a negative Gram stain after freshwater exposure → wet mount now.', 'Tissue shows trophozoites only — no cysts.', 'PAM is >97% fatal; survivors had early diagnosis and aggressive multimodal therapy.'],
    ddx: [
      { dx: 'Bacterial meningitis', why: 'Same CSF profile, but organisms on Gram stain or PCR.' },
      { dx: 'Granulomatous amebic encephalitis', why: 'Subacute over weeks, granulomatous angiitis, cysts in tissue.' },
    ],
    cite: ['capewell2015', 'visvesvara2007', 'cdcNaegleria'],
  },

  /* ------------------------------------------------------------ bacterial */
  {
    id: 'late-gbs',
    title: 'Meningitis at 4 weeks despite prophylaxis',
    module: 'bacterial',
    age: 'Neonate',
    level: 2,
    steps: [
      {
        label: 'Presentation',
        findings: ['26-day-old with fever, poor feeding and a bulging fontanelle.', 'Mother GBS-colonized; received penicillin 6 hours before delivery.'],
      },
      {
        label: 'CSF',
        findings: ['WBC 2,100/µL (neutrophils), glucose 10 mg/dL, protein 310 mg/dL.', 'Gram stain shown.'],
        slide: { organism: 'gbs', stain: 'gram' },
        question: {
          prompt: 'How do you report the Gram stain, and why did prophylaxis not prevent this?',
          options: ['Gram-positive cocci in pairs and chains; late-onset GBS is acquired after birth and is not prevented by intrapartum prophylaxis', 'Gram-positive cocci in clusters; prophylaxis was too short', 'Gram-negative rods; prophylaxis does not cover E. coli', 'Gram-positive diplococci; the strain is penicillin-resistant'],
          answer: 0,
          explanation: 'Late-onset GBS (7–89 days) is the meningitic form and now exceeds early-onset disease; CC17 strains with HvgA dominate.',
        },
      },
      {
        label: 'Course',
        findings: ['Day 5: new seizures. MRI: ventriculitis with debris, bilateral frontal infarcts, subdural effusions.'],
        question: {
          prompt: 'What causes the infarcts?',
          options: ['Arteritis and venous thrombosis of vessels crossing the purulent exudate', 'Direct bacterial invasion of neurons', 'Hypoglycemia', 'Antibiotic toxicity'],
          answer: 0,
          explanation: 'Vasculitis and thrombosis of vessels traversing the exudate, with edema and toxins, cause most of the parenchymal injury.',
        },
      },
    ],
    diagnosis: 'Late-onset group B streptococcal meningitis with ventriculitis and infarcts.',
    teaching: ['Intrapartum prophylaxis prevents early-onset GBS only.', 'Ventriculitis is the neonatal signature; the choroid plexus can be a bacterial reservoir.', 'Report the Gram morphology, not the species.'],
    ddx: [
      { dx: 'E. coli meningitis', why: 'Gram-negative rods; leading cause in preterm infants.' },
      { dx: 'Listeria', why: 'Short Gram-positive rods; now rare.' },
    ],
    cite: ['nanduri2019', 'tazi2010', 'gilles1977', 'nau2002'],
  },
  {
    id: 'cronobacter',
    title: 'A formula-fed neonate with cystic encephalomalacia',
    module: 'bacterial',
    age: 'Neonate',
    level: 2,
    steps: [
      {
        label: 'Presentation',
        findings: ['18-day-old born at 35 weeks, fed powdered infant formula, with fever, lethargy and seizures.'],
      },
      {
        label: 'Laboratory',
        findings: ['CSF: WBC 1,400/µL, glucose 15 mg/dL; Gram-negative rods.', 'Culture: an oxidase-negative Enterobacterales rod forming yellow-pigmented colonies.'],
        question: {
          prompt: 'Which organism, and what else must happen?',
          options: ['*Cronobacter* — report to public health (notifiable in US infants since 2024) and retain the formula', '*E. coli* K1 — no further action', '*Pseudomonas* — screen the NICU water', '*H. influenzae* — give rifampin to contacts'],
          answer: 0,
          explanation: 'Cronobacter meningitis is linked to powdered formula and causes infarction, abscess and cyst formation; it became nationally notifiable in infants in January 2024.',
        },
      },
      {
        label: 'Imaging',
        findings: ['MRI at 2 weeks: bilateral frontal infarcts evolving into cystic encephalomalacia; one abscess.'],
        question: {
          prompt: 'Which other organism classically causes neonatal Gram-negative meningitis with brain abscesses?',
          options: ['*Citrobacter koseri*', '*Neisseria meningitidis*', '*Listeria monocytogenes*', 'Group B *Streptococcus*'],
          answer: 0,
          explanation: 'Citrobacter koseri (also Proteus and Serratia) is notorious for neonatal brain abscesses.',
        },
      },
    ],
    diagnosis: '*Cronobacter sakazakii* meningitis with infarcts, abscess and cystic encephalomalacia.',
    teaching: ['Neonatal Gram-negative meningitis with abscesses or cysts → Citrobacter or Cronobacter.', 'Cronobacter in an infant is a public-health event: report and test the formula.'],
    ddx: [
      { dx: '*Citrobacter koseri*', why: 'Same pattern; identification by culture/MALDI-TOF.' },
      { dx: 'Periventricular leukomalacia', why: 'Noninfectious; no CSF pleocytosis or organisms.' },
    ],
    cite: ['strysko2020', 'cdcCronobacter', 'doran1999'],
  },

  /* ------------------------------------------------------------ viral */
  {
    id: 'neonatal-hsv',
    title: 'Seizures at 2 weeks, no vesicles',
    module: 'viral',
    age: 'Neonate',
    level: 2,
    steps: [
      {
        label: 'Presentation',
        findings: ['15-day-old with lethargy, poor feeding and focal seizures. No skin lesions. Mother has no known herpes history.'],
      },
      {
        label: 'CSF on day 1',
        findings: ['WBC 60/µL (lymphocytes), RBC 400/µL, protein 160 mg/dL. HSV PCR negative.'],
        question: {
          prompt: 'Next step?',
          options: ['Continue acyclovir; repeat CSF HSV PCR and send blood PCR and surface swabs', 'Stop acyclovir — PCR is negative', 'Stop acyclovir if bacterial cultures are negative at 48 hours', 'Switch to ganciclovir'],
          answer: 0,
          explanation: 'Neonatal HSV CNS disease presents at 2–3 weeks, often without vesicles, and early CSF PCR can be negative. Most maternal infections are unrecognized.',
        },
      },
      {
        label: 'Repeat testing',
        findings: ['Day 4: CSF HSV PCR positive. MRI: multifocal cortical and white-matter diffusion restriction including both temporal lobes.'],
        question: {
          prompt: 'The neurologist asks for a tissue diagnosis of type. What tells HSV-1 from HSV-2?',
          options: ['Type-specific PCR', 'HSV immunohistochemistry', 'The presence of Cowdry A inclusions', 'Electron microscopy'],
          answer: 0,
          explanation: 'Commercial HSV antibodies cross-react between types; PCR types the virus. Neonatal HSV is increasingly HSV-1.',
        },
      },
    ],
    diagnosis: 'Neonatal HSV CNS disease.',
    teaching: ['Repeat an early negative HSV PCR when suspicion persists — and keep acyclovir going.', 'Neonatal HSV is multifocal, not just temporal.', 'Most mothers of infected neonates have no known history.'],
    ddx: [
      { dx: 'Enterovirus or parechovirus', why: 'Common at this age; parechovirus often lacks pleocytosis.' },
      { dx: 'Bacterial meningitis', why: 'Neutrophilic CSF with low glucose.' },
    ],
    cite: ['kimberlin2004', 'weil2002', 'eyzaguirre2008'],
  },
  {
    id: 'ane-influenza',
    title: 'Influenza, then coma',
    module: 'viral',
    age: 'Child',
    level: 3,
    steps: [
      {
        label: 'Presentation',
        findings: ['4-year-old, unvaccinated against influenza, with 2 days of fever and cough; influenza A PCR positive.', 'Day 3: seizures and rapid decline to coma; shock and raised transaminases.'],
      },
      {
        label: 'Imaging and CSF',
        findings: ['MRI: symmetric bilateral thalamic lesions with hemorrhage, plus brainstem and cerebellar white-matter lesions.', 'CSF: WBC 2/µL, protein 180 mg/dL. Influenza RNA not detected in CSF.'],
        question: {
          prompt: 'Diagnosis?',
          options: ['Influenza-associated acute necrotizing encephalopathy', 'Influenza encephalitis with viral invasion of the brain', 'ADEM', 'Bilateral thalamic HSV encephalitis'],
          answer: 0,
          explanation: 'ANE is a cytokine-mediated encephalopathy: symmetric thalamic necrosis with little inflammation and no virus in the brain. In US children (2023–2025) 27% died.',
        },
      },
      {
        label: 'Family history',
        findings: ['A maternal aunt had a similar illness after a febrile infection as a child.'],
        question: {
          prompt: 'Which gene should be tested?',
          options: ['*RANBP2*', '*TREX1*', '*CYBB*', '*TLR3*'],
          answer: 0,
          explanation: 'Dominant *RANBP2* variants cause familial and recurrent ANE (ANE1); variants were found in about a third of tested US children.',
        },
      },
    ],
    diagnosis: 'Influenza-associated acute necrotizing encephalopathy (*RANBP2*-related).',
    teaching: ['Symmetric thalamic necrosis without inflammation in a febrile child → ANE.', 'Histology shows necrosis, edema and petechiae with little inflammation; virus is not in the brain.', 'Influenza vaccination and early antivirals matter; test RANBP2 when recurrent or familial.'],
    ddx: [
      { dx: 'Japanese encephalitis or EEE', why: 'Also thalamic, but inflammatory, with exposure and CSF pleocytosis.' },
      { dx: 'Leigh syndrome', why: 'Symmetric lesions, but subacute with raised lactate.' },
    ],
    cite: ['mizuguchi1995', 'neilson2009', 'silverman2025'],
  },

  /* ------------------------------------------------------------ congenital */
  {
    id: 'ccmv',
    title: 'Failed hearing screen and petechiae',
    module: 'congenital',
    age: 'Neonate',
    level: 2,
    steps: [
      {
        label: 'Presentation',
        findings: ['Term newborn, head circumference below the 3rd centile, petechiae, hepatosplenomegaly; fails the newborn hearing screen on day 2.', 'Platelets 45 × 10⁹/L; conjugated hyperbilirubinemia.'],
      },
      {
        label: 'Testing',
        findings: ['Day 3: saliva CMV PCR positive. The infant is breastfed.'],
        question: {
          prompt: 'What confirms congenital CMV?',
          options: ['Urine CMV PCR within 21 days of birth', 'Infant CMV IgG', 'Maternal CMV IgM', 'Repeat saliva PCR at 6 weeks'],
          answer: 0,
          explanation: 'Breast milk can contaminate saliva; a urine PCR before 21 days confirms congenital infection.',
        },
      },
      {
        label: 'MRI',
        findings: ['Periventricular calcification, polymicrogyria of both perisylvian regions, anterior temporal cysts and ventriculomegaly.'],
        question: {
          prompt: 'When did fetal infection most likely occur?',
          options: ['Around 18–24 weeks (polymicrogyria)', 'In the last 4 weeks of pregnancy', 'During delivery', 'Postnatally through breast milk'],
          answer: 0,
          explanation: 'Infection before ~16–18 weeks causes lissencephaly; 18–24 weeks polymicrogyria; later, white-matter disease with normal gyration.',
        },
      },
    ],
    diagnosis: 'Symptomatic congenital CMV with polymicrogyria and sensorineural hearing loss.',
    teaching: ['CMV is the commonest congenital infection (~0.64% of births) and the leading nongenetic cause of hearing loss.', 'Test saliva or urine within 21 days; confirm saliva with urine.', 'Gyral malformations date the infection.'],
    ddx: [
      { dx: 'Congenital toxoplasmosis', why: 'Hydrocephalus and scattered calcification; chorioretinitis.' },
      { dx: 'Pseudo-TORCH (Aicardi–Goutières)', why: 'Similar picture with negative infection studies.' },
    ],
    cite: ['rawlinson2017', 'barkovich1994', 'teissier2014'],
  },
  {
    id: 'congenital-syphilis',
    title: 'Snuffles, a big liver and a “barber-pole” cord',
    module: 'congenital',
    age: 'Neonate',
    level: 2,
    steps: [
      {
        label: 'Presentation',
        findings: ['Newborn of a mother with no prenatal care: hepatosplenomegaly, rhinitis, desquamation of palms and soles.', 'The placenta is large and pale; the cord shows a spiral pattern of necrotizing inflammation.'],
      },
      {
        label: 'Serology',
        findings: ['Maternal RPR 1:16. Infant serum RPR 1:128 (cord blood not used).'],
        question: {
          prompt: 'How do you interpret the infant titer?',
          options: ['Proven or highly probable congenital syphilis — fourfold or more above the maternal titer', 'Passive maternal antibody only', 'Uninterpretable without a treponemal test on the infant', 'False positive from cord contamination'],
          answer: 0,
          explanation: 'An infant serum nontreponemal titer ≥4-fold the maternal titer (or an abnormal exam) defines proven/highly probable disease. Evaluate CSF, CBC and long bones.',
        },
      },
      {
        label: 'Placenta',
        findings: ['Villi are enlarged and hypercellular with villitis; the cord shows necrotizing funisitis. The stain is shown.'],
        slide: { organism: 'treponema', stain: 'ihc' },
        question: {
          prompt: 'Which tissue stain is preferred?',
          options: ['*T. pallidum* immunohistochemistry', 'Warthin–Starry silver', 'Gram stain', 'GMS'],
          answer: 0,
          explanation: 'IHC is more sensitive and specific; silver stains also blacken reticulin and melanin.',
        },
      },
    ],
    diagnosis: 'Congenital syphilis with placental villitis and necrotizing funisitis.',
    teaching: ['US congenital syphilis cases rose for the 12th straight year (3,941 in 2024, provisional).', 'Most cases reflect missed testing or treatment in pregnancy.', 'T. pallidum crosses the placenta at any gestational age.'],
    ddx: [
      { dx: 'Congenital CMV', why: 'Lymphoplasmacytic villitis with owl-eye cells; no funisitis.' },
      { dx: 'Listeriosis', why: 'Acute villitis with microabscesses and Gram-positive rods.' },
    ],
    cite: ['workowski2021', 'cdcSti2024', 'harter1976', 'eyzaguirre2008'],
  },

  /* ------------------------------------------------------------ fungal */
  {
    id: 'mucor-dka',
    title: 'DKA, facial swelling and a black palate',
    module: 'fungal',
    age: 'Adolescent',
    level: 2,
    steps: [
      {
        label: 'Presentation',
        findings: ['15-year-old with new-onset diabetes presenting in ketoacidosis; 3 days of facial pain, periorbital swelling and a black eschar on the palate.'],
      },
      {
        label: 'Imaging and biopsy',
        findings: ['MRI: necrotic ethmoid and maxillary sinuses, orbital apex involvement, cavernous sinus thrombosis and a frontal lobe infarct.', 'Debridement H&E shown; GMS stains the organisms only weakly.'],
        slide: { organism: 'mucorales', stain: 'he' },
        question: {
          prompt: 'What is the diagnosis?',
          options: ['Mucormycosis — broad, pauciseptate ribbon-like hyphae with wide-angle branching and angioinvasion', 'Invasive aspergillosis', 'Candidiasis', 'Actinomycosis'],
          answer: 0,
          explanation: 'Mucorales hyphae are 6–25 µm wide, folded and pauciseptate; they often stain poorly with GMS, so check the H&E.',
        },
      },
      {
        label: 'Specimen handling',
        findings: ['Microbiology asks how the tissue was processed.'],
        question: {
          prompt: 'Which handling step improves culture yield?',
          options: ['Mince the tissue gently rather than grinding it; send for Mucorales PCR as well', 'Grind the tissue thoroughly', 'Refrigerate overnight before plating', 'Fix part in formalin and culture that portion'],
          answer: 0,
          explanation: 'Grinding destroys the fragile, pauciseptate hyphae; mince instead. Molecular tests rescue culture-negative cases.',
        },
      },
    ],
    diagnosis: 'Rhino-orbito-cerebral mucormycosis complicating diabetic ketoacidosis.',
    teaching: ['DKA, iron overload and deferoxamine, neutropenia and transplantation predispose to mucormycosis.', 'Angioinvasion causes infarction; perineural spread reaches the orbit and brain.', 'Report descriptively and confirm by culture or molecular testing; urgent surgery plus amphotericin B.'],
    ddx: [
      { dx: 'Aspergillosis', why: 'Narrower, regularly septate hyphae with acute branching.' },
      { dx: 'Folded Aspergillus hyphae', why: 'Can mimic broad hyphae — look for regular septa.' },
    ],
    cite: ['guarner2011', 'cornely2019'],
  },
  {
    id: 'candida-elbw',
    title: 'Apnea at day 20 in a 24-week infant',
    module: 'fungal',
    age: 'Neonate',
    level: 2,
    steps: [
      {
        label: 'Presentation',
        findings: ['Born at 24 weeks (680 g); central line and broad-spectrum antibiotics since birth.', 'Day 20: apnea, feeding intolerance, thrombocytopenia.'],
      },
      {
        label: 'Cultures',
        findings: ['Urine grows Candida albicans; two blood cultures are negative.'],
        question: {
          prompt: 'Is a lumbar puncture still needed?',
          options: ['Yes — about half of ELBW infants with Candida meningitis have negative blood cultures', 'No — negative blood cultures exclude CNS disease', 'Only if fever develops', 'Only if cranial ultrasound is abnormal'],
          answer: 0,
          explanation: '13 of 27 ELBW infants with Candida meningitis had no concurrent candidemia.',
        },
      },
      {
        label: 'Autopsy',
        findings: ['Despite therapy the infant dies at day 34. The brain shows multiple microabscesses and ventriculitis; GMS is shown.'],
        slide: { organism: 'candida', stain: 'gms' },
        question: {
          prompt: 'Which morphology confirms Candida?',
          options: ['Budding yeasts 3–5 µm with pseudohyphae constricted at the septa', 'Broad ribbon-like hyphae', 'Spherules with endospores', 'Thin beaded branching filaments'],
          answer: 0,
          explanation: 'Candida forms budding yeasts with pseudohyphae (and some true hyphae).',
        },
      },
    ],
    diagnosis: 'Neonatal Candida meningoencephalitis with microabscesses and ventriculitis.',
    teaching: ['In ELBW infants, culture the CSF even when blood cultures are negative.', 'Look for end-organ disease: eyes, kidneys, brain.', 'Candida in a well, non-premature child → think CARD9 deficiency.'],
    ddx: [
      { dx: 'Bacterial late-onset sepsis', why: 'More common; organisms on Gram stain and culture.' },
      { dx: 'Periventricular hemorrhagic infarction', why: 'No organisms; hemorrhage on ultrasound.' },
    ],
    cite: ['benjamin2006', 'guarner2011'],
  },

  /* ------------------------------------------------------------ parasitic */
  {
    id: 'ncc-seizure',
    title: 'A first seizure and a single cyst',
    module: 'parasitic',
    age: 'Child',
    level: 2,
    steps: [
      {
        label: 'Presentation',
        findings: ['9-year-old with a first focal seizure. She lived until age 7 in a rural area where Taenia solium is endemic; the family does not eat pork.'],
      },
      {
        label: 'Imaging',
        findings: ['MRI: a 1.5 cm cyst in the right parietal cortex with an eccentric 3 mm nodule, mild ring enhancement and edema.'],
        question: {
          prompt: 'Which feature makes this an absolute criterion for neurocysticercosis?',
          options: ['The scolex (eccentric nodule) within the cyst', 'The ring enhancement', 'The seizure', 'Residence in an endemic area'],
          answer: 0,
          explanation: 'A scolex within a cyst on imaging, histology, or a subretinal cyst are absolute criteria.',
        },
      },
      {
        label: 'Source',
        findings: ['The family asks how she was infected without eating pork.'],
        question: {
          prompt: 'How is neurocysticercosis acquired?',
          options: ['Ingesting T. solium eggs from a human tapeworm carrier', 'Eating undercooked pork', 'Drinking untreated water containing larvae', 'Mosquito bite'],
          answer: 0,
          explanation: 'Cysticercosis follows fecal–oral ingestion of eggs from a carrier, often a household member; screen the household for taeniasis.',
        },
      },
    ],
    diagnosis: 'Parenchymal neurocysticercosis (colloidal stage).',
    teaching: ['NCC causes about 29% of epilepsy in endemic regions.', 'Look for the scolex; without it, the cestode tegument with calcareous corpuscles identifies tissue.', 'Racemose subarachnoid disease is the dangerous form.'],
    ddx: [
      { dx: 'Tuberculoma', why: 'Solid, conglomerate enhancement without a scolex.' },
      { dx: 'Low-grade tumor', why: 'No scolex; may be cystic with a mural nodule — histology settles it.' },
    ],
    cite: ['delbrutto2017', 'garcia2014', 'ndimubanzi2010'],
  },
  {
    id: 'cerebral-malaria',
    title: 'Coma in a febrile toddler in Malawi',
    module: 'parasitic',
    age: 'Child',
    level: 3,
    steps: [
      {
        label: 'Presentation',
        findings: ['3-year-old in Malawi with 2 days of fever, then seizures and coma (Blantyre score 1).', 'Thick film: P. falciparum parasitemia.'],
      },
      {
        label: 'Bedside clue',
        findings: ['A resident notes that parasitemia is common in healthy children in this area and asks how to be confident the coma is malarial.'],
        question: {
          prompt: 'Which bedside finding best supports true cerebral malaria?',
          options: ['Malarial retinopathy on funduscopy', 'Parasite density alone', 'Fever above 39 °C', 'Splenomegaly'],
          answer: 0,
          explanation: 'In autopsy-confirmed series, 23% of children meeting the clinical definition died of other causes; retinopathy distinguished true cerebral malaria.',
        },
      },
      {
        label: 'Autopsy',
        findings: ['MRI before death showed severe brain swelling. The brain shows capillaries packed with parasitized red cells containing dark pigment (Giemsa shown), ring hemorrhages.'],
        slide: { organism: 'malaria', stain: 'giemsa' },
        question: {
          prompt: 'How do you separate the pigment from formalin artifact?',
          options: ['Hemozoin lies inside parasitized red cells and phagocytes; formalin pigment lies over tissue outside cells', 'Only hemozoin is birefringent', 'Formalin pigment is Prussian-blue positive', 'Hemozoin dissolves in water'],
          answer: 0,
          explanation: 'Both pigments are birefringent; location tells them apart.',
        },
      },
    ],
    diagnosis: 'Fatal pediatric cerebral malaria with sequestration and brain swelling.',
    teaching: ['Severe brain swelling on MRI was found in 84% of children who died versus 27% of survivors.', 'Retinopathy distinguishes malarial coma from incidental parasitemia.', 'Children under 5 in Africa carry most malaria deaths.'],
    ddx: [
      { dx: 'Bacterial meningitis with incidental parasitemia', why: 'CSF pleocytosis and organisms; retinopathy absent.' },
      { dx: 'Viral encephalitis', why: 'Inflammatory infiltrates rather than sequestration.' },
    ],
    cite: ['taylor2004', 'seydel2015', 'milner2014', 'wmr2025'],
  },

  /* ------------------------------------------------------------ mycobacterial */
  {
    id: 'tbm-toddler',
    title: 'Two weeks of fever and a sixth-nerve palsy',
    module: 'mycobacterial',
    age: 'Child',
    level: 2,
    steps: [
      {
        label: 'Presentation',
        findings: ['2-year-old with 2 weeks of low-grade fever, vomiting and irritability; now drowsy with a left sixth-nerve palsy.', 'Grandfather living in the home has had a cough for 3 months.'],
      },
      {
        label: 'CSF and imaging',
        findings: ['CSF: WBC 220/µL (70% lymphocytes), protein 240 mg/dL, glucose ratio 0.2. Xpert MTB/RIF Ultra negative.', 'CT: hydrocephalus, basal meningeal enhancement, infarcts in the caudate and anterior thalamus.'],
        question: {
          prompt: 'What do you do with the negative Ultra?',
          options: ['Treat for TBM now — Ultra detects only about half of cases; send culture', 'Withhold treatment until culture results', 'Repeat Ultra until positive', 'Treat as viral meningitis'],
          answer: 0,
          explanation: 'Ultra sensitivity for TBM is ~47%. Clinical, CSF and imaging findings meet probable TBM; delay worsens outcome.',
        },
      },
      {
        label: 'Pathology',
        findings: ['Despite treatment, the child dies. The basal cisterns are filled with gelatinous exudate; the stain of the exudate is shown.'],
        slide: { organism: 'mtb', stain: 'zn' },
        question: {
          prompt: 'Why are infarcts in the caudate and anterior thalamus?',
          options: ['Arteritis of the medial lenticulostriate and thalamoperforating arteries in the basal exudate', 'Embolism from the heart', 'Venous sinus thrombosis', 'Hypotension'],
          answer: 0,
          explanation: 'Basal exudate strangles perforating arteries; 75% of TBM infarcts fall in this “TB zone.”',
        },
      },
    ],
    diagnosis: 'Tuberculous meningitis (stage II–III) with hydrocephalus and basal ganglia infarcts.',
    teaching: ['82% of pediatric TBM occurs before age 5; find the household source.', 'Basal enhancement + hydrocephalus + infarcts is the imaging triad.', 'Negative Xpert Ultra never excludes TBM; treat on clinical grounds.'],
    ddx: [
      { dx: 'Cryptococcal or coccidioidal meningitis', why: 'Also basal and granulomatous; exposure and antigen/antibody tests separate them.' },
      { dx: 'Partially treated bacterial meningitis', why: 'Shorter history, neutrophils, no basal exudate.' },
    ],
    cite: ['donovan2020', 'vanwell2009', 'hsieh1992', 'marais2010'],
  },
  {
    id: 'tuberculoma-paradox',
    title: 'Worse on treatment',
    module: 'mycobacterial',
    age: 'Child',
    level: 3,
    steps: [
      {
        label: 'Background',
        findings: ['8-year-old in week 6 of treatment for culture-confirmed, drug-susceptible TB meningitis; adherent, improving.'],
      },
      {
        label: 'New problem',
        findings: ['New focal seizures. MRI: two new ring-enhancing lesions and enlargement of a known tuberculoma.'],
        question: {
          prompt: 'What is the most likely explanation?',
          options: ['A paradoxical reaction — immune-mediated enlargement despite effective treatment', 'Drug resistance — change all drugs', 'A second infection, most likely Nocardia', 'Non-adherence'],
          answer: 0,
          explanation: 'Paradoxical enlargement of tuberculomas or new lesions during effective therapy is well recognized; it is managed with continued therapy and corticosteroids, after excluding resistance and other causes.',
        },
      },
      {
        label: 'Biopsy',
        findings: ['Because one lesion grows further, it is biopsied: conglomerate caseating granulomas, Langhans giant cells, fibrous capsule; no acid-fast bacilli seen.'],
        question: {
          prompt: 'How should the absent bacilli be interpreted?',
          options: ['Expected — bacilli are scarce in tuberculomas; send tissue for NAAT and culture', 'Excludes tuberculosis — consider sarcoidosis', 'Proves the reaction is noninfectious', 'Indicates nontuberculous mycobacteria'],
          answer: 0,
          explanation: 'Tuberculomas are paucibacillary. Tissue NAAT and culture check for resistance and alternative diagnoses.',
        },
      },
    ],
    diagnosis: 'Paradoxical enlargement of tuberculomas during effective treatment of TB meningitis.',
    teaching: ['Paradoxical reactions are common and do not mean treatment failure.', 'Bacilli are scarce in tuberculomas — absence on stains excludes nothing.', 'Exclude resistance and alternative diagnoses before calling it paradoxical.'],
    ddx: [
      { dx: 'Drug-resistant TB', why: 'Test tissue for resistance (Xpert, culture).' },
      { dx: 'Neurocysticercosis', why: 'Cysts with a scolex; different exposure.' },
    ],
    cite: ['wilkinson2017', 'donald2005'],
  },

  /* ------------------------------------------------------------ abscess */
  {
    id: 'sinogenic-abscess',
    title: 'Sinusitis, headache and a frontal mass',
    module: 'abscess',
    age: 'Adolescent',
    level: 2,
    steps: [
      {
        label: 'Presentation',
        findings: ['13-year-old with 10 days of frontal sinusitis, now severe headache, vomiting and a soft forehead swelling. Afebrile.'],
      },
      {
        label: 'Imaging',
        findings: ['MRI: frontal sinus opacification with osteomyelitis and a subperiosteal collection; a 3 cm right frontal ring-enhancing lesion with restricted diffusion; a thin interhemispheric subdural collection.'],
        question: {
          prompt: 'Which organism group is most likely?',
          options: ['*Streptococcus anginosus* group, often with anaerobes', '*Staphylococcus epidermidis*', '*Listeria*', '*Nocardia*'],
          answer: 0,
          explanation: 'Sinogenic abscesses and subdural empyemas in children are dominated by the S. anginosus group (38% of pediatric abscesses), frequently polymicrobial.',
        },
      },
      {
        label: 'Surgery',
        findings: ['Aspirate: thick pus; Gram stain shows Gram-positive cocci in chains and Gram-negative rods. Aerobic culture grows S. intermedius; anaerobic culture grows Fusobacterium.'],
        question: {
          prompt: 'Why did the abscess extend toward the ventricle rather than the cortex?',
          options: ['The capsule is thinner on the ventricular side, where white matter is less vascular', 'CSF pressure draws pus medially', 'The cortex is resistant to infection', 'Anaerobes migrate toward CSF'],
          answer: 0,
          explanation: 'Thinner medial capsules explain daughter abscesses and intraventricular rupture — a surgical emergency.',
        },
      },
    ],
    diagnosis: 'Sinogenic frontal brain abscess with Pott’s puffy tumor and interhemispheric subdural empyema (S. intermedius and Fusobacterium).',
    teaching: ['Only 13% of children with abscess have the classic triad; fever is often absent.', 'Request anaerobic culture and 16S sequencing on aspirates (ESCMID 2024).', 'Pott’s puffy tumor signals intracranial extension until proven otherwise.'],
    ddx: [
      { dx: 'Glioblastoma', why: 'No sinusitis; MRS without amino acid, acetate or succinate peaks.' },
      { dx: 'Tumefactive demyelination', why: 'Incomplete (open) ring, macrophages and preserved axons.' },
    ],
    cite: ['felsenstein2013', 'britt1981', 'bodilsen2024', 'osborn2007'],
  },
  {
    id: 'shunt-cacnes',
    title: 'The shunt that keeps failing',
    module: 'abscess',
    age: 'Child',
    level: 2,
    steps: [
      {
        label: 'Presentation',
        findings: ['3-year-old with a VP shunt placed 4 months ago; intermittent low-grade fever, headache and shunt malfunction.'],
      },
      {
        label: 'Cultures',
        findings: ['Externalized shunt CSF: WBC 35/µL, protein 90 mg/dL. Gram stain shows rare Gram-positive rods. Aerobic cultures negative at day 3.'],
        question: {
          prompt: 'What should the laboratory do?',
          options: ['Hold anaerobic cultures for about 10 days for *Cutibacterium acnes*', 'Report as contaminant and discard', 'Switch to fungal media only', 'Repeat the Gram stain only'],
          answer: 0,
          explanation: 'C. acnes is a slow-growing anaerobe of shunt and hardware infections; extended incubation is required.',
        },
      },
      {
        label: 'Result',
        findings: ['Day 8: anaerobic culture grows C. acnes from two samples.'],
        question: {
          prompt: 'How should the isolate be interpreted?',
          options: ['True shunt infection — skin flora from hardware are real pathogens, especially when repeated', 'Skin contamination', 'Colonization needing no treatment', 'Significant only if the CSF WBC exceeds 500/µL'],
          answer: 0,
          explanation: 'Repeated isolation with a compatible picture establishes infection; shunt removal and therapy are usually required.',
        },
      },
    ],
    diagnosis: '*Cutibacterium acnes* ventriculoperitoneal shunt infection.',
    teaching: ['About 12% of children develop shunt infection within 2 years of a first shunt.', 'Skin flora are the main pathogens of hardware.', 'Tell the lab a shunt is involved so cultures are held.'],
    ddx: [
      { dx: 'Mechanical shunt failure', why: 'No pleocytosis or organisms.' },
      { dx: 'Coagulase-negative staphylococcal infection', why: 'The commonest shunt pathogen; grows quickly on aerobic media.' },
    ],
    cite: ['tunkel2017', 'simon2009'],
  },

  /* ------------------------------------------------------------ prion */
  {
    id: 'leigh-mimic',
    title: '“Spongiform” change in a toddler',
    module: 'prion',
    age: 'Infant',
    level: 3,
    steps: [
      {
        label: 'Presentation',
        findings: ['14-month-old with developmental regression after a febrile illness, nystagmus and hypotonia; blood and CSF lactate raised.'],
      },
      {
        label: 'MRI',
        findings: ['Symmetric T2 hyperintensity of the putamina, periaqueductal gray and dorsal brainstem.'],
      },
      {
        label: 'Autopsy',
        findings: ['Bilateral symmetric spongy necrosis of the basal ganglia and brainstem with capillary proliferation and relative neuronal preservation. No inflammation.'],
        question: {
          prompt: 'The family has heard “spongiform” and asks about prion disease. Diagnosis?',
          options: ['Leigh syndrome (mitochondrial disease)', 'Sporadic CJD', 'Variant CJD', 'Canavan disease'],
          answer: 0,
          explanation: 'In children, symmetric spongiform necrosis with capillary proliferation is Leigh syndrome (variants in more than 75 genes) — not prion disease.',
        },
      },
    ],
    diagnosis: 'Leigh syndrome.',
    teaching: ['In children, vacuolation is usually mitochondrial, metabolic, hypoxic-ischemic or artifact — not prion.', 'Prion disease: spongiform change, neuronal loss and gliosis without capillary proliferation; PrP IHC confirms.'],
    ddx: [
      { dx: 'Canavan disease', why: 'Subcortical white-matter spongiosis, macrocephaly, high NAA.' },
      { dx: 'Hypoxic–ischemic injury', why: 'History of a hypoxic event; neuronal necrosis rather than spongy necrosis with capillary proliferation.' },
    ],
    cite: ['lake2016', 'will1996'],
  },
  {
    id: 'vcjd-teen',
    title: 'Depression, painful feet and a pulvinar sign',
    module: 'prion',
    age: 'Adolescent',
    level: 2,
    steps: [
      {
        label: 'Presentation',
        findings: ['17-year-old with 6 months of depression and withdrawal, then painful dysesthesias of the feet, ataxia and memory loss.'],
      },
      {
        label: 'Investigations',
        findings: ['MRI: bilateral pulvinar hyperintensity on FLAIR. EEG without periodic complexes.'],
        question: {
          prompt: 'Which biopsy can support variant CJD in life?',
          options: ['Tonsil — PrPSc in lymphoreticular tissue', 'Skeletal muscle', 'Skin for Negri bodies', 'Sural nerve'],
          answer: 0,
          explanation: 'Variant CJD involves tonsil, appendix, spleen and lymph nodes. Youngest reported onset is 12 years.',
        },
      },
      {
        label: 'Laboratory safety',
        findings: ['A brain biopsy is planned to exclude treatable disease.'],
        question: {
          prompt: 'What must the laboratory know?',
          options: ['Prion disease is suspected — formalin does not inactivate prions; formic acid treatment of fixed tissue does', 'Nothing special — formalin inactivates prions', 'Freeze all tissue at −80 °C to inactivate prions', 'Use alcohol fixation instead of formalin'],
          answer: 0,
          explanation: 'Flag suspected cases before processing; a 1-hour formic acid step nearly eliminates infectivity while preserving histology.',
        },
      },
    ],
    diagnosis: 'Probable variant Creutzfeldt–Jakob disease.',
    teaching: ['Florid plaques and lymphoreticular PrPSc define vCJD.', 'Psychiatric onset and painful sensory symptoms in a young person are typical.', 'About 1 in 2,000 UK appendices carry abnormal PrP — surveillance continues.'],
    ddx: [
      { dx: 'Autoimmune encephalitis', why: 'Antibodies in CSF/serum; treatable — exclude first.' },
      { dx: 'Wilson disease', why: 'Kayser–Fleischer rings, low ceruloplasmin, liver disease.' },
    ],
    cite: ['will1996', 'verity2000', 'brown1990', 'gill2013'],
  },

  /* ------------------------------------------------------------ lab */
  {
    id: 'nocardia-transplant',
    title: 'Lung nodule and brain abscess after transplant',
    module: 'lab',
    age: 'Adolescent',
    level: 2,
    steps: [
      {
        label: 'Presentation',
        findings: ['16-year-old 1 year after kidney transplantation on tacrolimus and prednisone; cough, then headache and a left parietal multiloculated abscess.'],
      },
      {
        label: 'Biopsy',
        findings: ['H&E: suppurative inflammation; organisms not obvious.', 'Gram: thin, beaded, branching Gram-positive filaments.'],
        question: {
          prompt: 'Which stain best separates Nocardia from Actinomyces?',
          options: ['Modified acid-fast (Fite or weak-acid Kinyoun)', 'Ziehl–Neelsen', 'PAS', 'Mucicarmine'],
          answer: 0,
          explanation: 'Nocardia retains carbol fuchsin with weak-acid decolorization; Actinomyces does not. Strong-acid ZN often misses Nocardia.',
        },
      },
      {
        label: 'Modified acid-fast stain',
        findings: ['The Fite stain is shown.'],
        slide: { organism: 'nocardia', stain: 'fite' },
        question: {
          prompt: 'What should microbiology do with the aspirate?',
          options: ['Hold cultures for 2–3 weeks and identify by MALDI-TOF or 16S sequencing', 'Discard aerobic plates at 48 hours', 'Culture only on fungal media', 'Fix the aspirate in formalin'],
          answer: 0,
          explanation: 'Nocardia grows slowly; species identification guides therapy because susceptibility varies.',
        },
      },
    ],
    diagnosis: 'Disseminated nocardiosis (lung and brain) in a solid-organ transplant recipient.',
    teaching: ['Nocardia is invisible on H&E — Gram, GMS and Fite show it.', 'Image the lungs; nocardial brain abscess is often part of dissemination.', 'Split fresh tissue for culture before fixation.'],
    ddx: [
      { dx: 'Actinomycosis', why: 'Sulfur granules; modified acid-fast negative; usually contiguous spread.' },
      { dx: 'Aspergillosis', why: 'Hyphae 3–6 µm, much wider than 1 µm filaments.' },
    ],
    cite: ['woods1996', 'bodilsen2024'],
  },
  {
    id: 'culture-negative-16s',
    title: 'A culture-negative otogenic abscess',
    module: 'lab',
    age: 'Child',
    level: 2,
    steps: [
      {
        label: 'Presentation',
        findings: ['10-year-old with chronic otitis media treated for 10 days with oral antibiotics; now headache and a left temporal lobe abscess.'],
      },
      {
        label: 'Aspirate',
        findings: ['Gram stain: neutrophils, no organisms. Aerobic and anaerobic cultures negative at 5 days.'],
        question: {
          prompt: 'Which test is most likely to identify the cause?',
          options: ['Broad-range 16S rRNA PCR and sequencing of the aspirate', 'Repeat Gram stain', 'Serum procalcitonin', 'Blood cultures'],
          answer: 0,
          explanation: '16S rRNA PCR agrees with culture in over 90% of positive samples and identifies pathogens in culture-negative ones; the ESCMID guideline recommends molecular testing when cultures are negative.',
        },
      },
      {
        label: 'Result',
        findings: ['16S sequencing identifies *Streptococcus intermedius* and *Fusobacterium nucleatum* DNA.'],
        question: {
          prompt: 'What is the main limitation of a single-target 16S result?',
          options: ['Mixed infections can be missed or underestimated without deep sequencing, and susceptibility is not reported', 'It cannot detect anaerobes', 'It only detects Gram-negative bacteria', 'It requires live bacteria'],
          answer: 0,
          explanation: 'Sanger 16S can blur mixed infections and gives no susceptibilities; amplicon deep sequencing resolves mixtures.',
        },
      },
    ],
    diagnosis: 'Polymicrobial otogenic temporal lobe abscess identified by 16S rRNA sequencing.',
    teaching: ['Prior antibiotics sterilize cultures, not DNA.', 'Ask for 16S on the aspirate when cultures are negative.', 'Otogenic abscesses are temporal or cerebellar and often polymicrobial.'],
    ddx: [
      { dx: 'Tuberculoma', why: 'Granulomas with caseation; acid-fast stains and Xpert.' },
      { dx: 'Necrotic tumor', why: 'No neutrophilic pus; atypical cells.' },
    ],
    cite: ['rampini2011', 'bodilsen2024', 'felsenstein2013'],
  },

  /* ------------------------------------------------------------ pitfalls */
  {
    id: 'balamuthia-mimic',
    title: '“Histiocytes” around every vessel',
    module: 'pitfalls',
    age: 'Child',
    level: 3,
    steps: [
      {
        label: 'Presentation',
        findings: ['7-year-old, previously healthy, with 6 weeks of headache, a facial skin plaque and new hemiparesis. MRI: multiple hemorrhagic ring-enhancing lesions.'],
      },
      {
        label: 'Biopsy',
        findings: ['Necrotizing angiitis with many large perivascular cells that look like foamy histiocytes; occasional double-walled round structures. Initial impression: “granulomatous vasculitis.”'],
        slide: { organism: 'acanthamoeba', stain: 'he' },
        question: {
          prompt: 'What should you check before signing out vasculitis?',
          options: ['Whether the “histiocytes” have a large central karyosome and are CD68-negative — i.e., amebae', 'Whether the cells are GFAP-positive', 'Only a GMS for fungi', 'Only CD3/CD20 to type lymphocytes'],
          answer: 0,
          explanation: 'Amebic trophozoites impersonate macrophages. A prominent central karyosome and CD68 negativity identify them; cysts can be GMS-positive and mistaken for yeasts.',
        },
      },
      {
        label: 'Confirmation',
        findings: ['CDC immunofluorescence and PCR identify *Balamuthia mandrillaris*.'],
        question: {
          prompt: 'What does this mean for the host?',
          options: ['Balamuthia affects immunocompetent children as well as immunocompromised people; ~90% of US cases were fatal', 'An immunodeficiency is certain', 'The infection was acquired from a pet bird', 'It is a contaminant'],
          answer: 0,
          explanation: 'In the US series, patients ranged from 4 months to 91 years; many were immunocompetent, and Hispanic patients were over-represented.',
        },
      },
    ],
    diagnosis: 'Granulomatous amebic encephalitis due to *Balamuthia mandrillaris*.',
    teaching: ['Never call “vasculitis” in an infection-like lesion without excluding amebae.', 'Find the karyosome; check CD68.', 'A chronic skin plaque before encephalitis is a Balamuthia clue.'],
    ddx: [
      { dx: 'Primary CNS vasculitis', why: 'No organisms; diagnosis of exclusion.' },
      { dx: 'Fungal infection', why: 'GMS-positive cysts mimic yeasts; no karyosome-bearing trophozoites.' },
    ],
    cite: ['cope2019', 'visvesvara2007'],
  },
  {
    id: 'post-hse-relapse',
    title: 'Relapse after HSV — or not?',
    module: 'pitfalls',
    age: 'Child',
    level: 3,
    steps: [
      {
        label: 'Background',
        findings: ['2-year-old treated with 21 days of acyclovir for HSV-1 encephalitis; discharged improving.'],
      },
      {
        label: 'Four weeks later',
        findings: ['New choreoathetosis, irritability, insomnia and reduced responsiveness. CSF: 18 WBC/µL; HSV PCR negative. MRI: no new necrosis.'],
        question: {
          prompt: 'Most likely cause?',
          options: ['Anti-NMDA receptor encephalitis triggered by HSV', 'HSV relapse from acyclovir resistance', 'Acyclovir neurotoxicity', 'Hydrocephalus'],
          answer: 0,
          explanation: '27% of HSE patients develop autoimmune encephalitis, mostly anti-NMDAR; young children present with choreoathetosis.',
        },
      },
      {
        label: 'Test',
        findings: ['CSF NMDA receptor antibodies are positive.'],
        question: {
          prompt: 'What changes management?',
          options: ['Immunotherapy (steroids, IVIG/plasma exchange, then second-line agents if needed)', 'Another course of acyclovir only', 'Brain biopsy', 'No treatment — it is self-limited'],
          answer: 0,
          explanation: 'Post-HSE anti-NMDAR encephalitis responds to immunotherapy; antivirals alone do not help.',
        },
      },
    ],
    diagnosis: 'Post-herpetic anti-NMDA receptor encephalitis.',
    teaching: ['A “relapse” after HSE with negative PCR and no new necrosis is autoimmune until proven otherwise.', 'Test CSF — it is more sensitive than serum for NMDAR antibodies.'],
    ddx: [
      { dx: 'Viral relapse', why: 'PCR-positive with new necrosis.' },
      { dx: 'Post-infectious ADEM', why: 'Multifocal white-matter demyelination.' },
    ],
    cite: ['armangue2018', 'titulaer2013', 'gresa2014'],
  },
]
