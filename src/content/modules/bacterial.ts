import type { ModuleContent } from '../types'

const content: ModuleContent = {
  id: 'bacterial',
  objectives: [
    'Name the leading bacterial causes of meningitis for each age band in the conjugate-vaccine era — including the preterm and Indigenous-community exceptions.',
    'Describe the evolution of purulent leptomeningitis and its complications: ventriculitis, vasculitis and infarction, venous thrombosis, cerebritis, effusion/empyema and hydrocephalus.',
    'Identify each major organism on Gram stain and avoid the classic misreads.',
    'Link virulence factors to pathology (K1 capsule, CC17/HvgA, capsule and pneumolysin, type IV pili and endotoxin).',
    'Recognize neonatal Gram-negative organisms that form abscesses (Citrobacter koseri, Cronobacter, Proteus, Serratia).',
  ],
  sections: [
    {
      id: 'age',
      title: 'Who gets what: age, era and exposure',
      blocks: [
        {
          kind: 'p',
          text: 'Conjugate vaccines against *H. influenzae* type b and pneumococcus cut US bacterial meningitis incidence by 31% between 1998 and 2007 and shifted the burden toward young infants and older adults — but case fatality remained 14.8%. Globally, roughly one in five survivors of bacterial meningitis has long-term sequelae.',
          cite: ['thigpen2011', 'who2025'],
        },
        {
          kind: 'p',
          text: 'Worldwide, *S. pneumoniae* and *N. meningitidis* remain the leading causes in every WHO region; pneumococcus is the commonest cause in children overall, from 22.5% of cases in Europe to 41.1% in Africa. In US early-onset sepsis (2005–2014), GBS fell from 0.27 to 0.22 per 1,000 live births while *E. coli* stayed stable — prophylaxis did not simply swap one pathogen for the other.',
          cite: ['oordt2018', 'schrag2016'],
        },
        { kind: 'tool', tool: 'age-pathogen' },
        {
          kind: 'stats',
          items: [
            { value: '0.15 / 1,000', label: 'US early-onset GBS disease (0–6 days), 2024', cite: ['cdcGbs2024'] },
            { value: '0.20 / 1,000', label: 'US late-onset GBS disease (7–89 days), 2024 — now higher than early-onset', cite: ['cdcGbs2024', 'nanduri2019'] },
            { value: '36.6% vs 30.2%', label: '*E. coli* vs GBS share of early-onset sepsis (2015–2017); *E. coli* dominates in preterm infants', cite: ['stoll2020'] },
            { value: '33% / 31%', label: '*E. coli* / GBS among proven or suspected meningitis in infants <90 days', cite: ['ouchenir2017'] },
          ],
        },
        {
          kind: 'callout',
          tone: 'update',
          title: 'What has changed',
          text: [
            'Intrapartum antibiotic prophylaxis lowered early-onset GBS disease (0.37 → 0.23 per 1,000, 2006–2015), but **late-onset disease — the GBS form most likely to cause meningitis — has no prevention strategy** and now exceeds early-onset disease.',
            '**E. coli** is the leading early-onset pathogen in preterm infants; 53% of term early-onset GBS cases occurred in infants of mothers who had screened negative.',
            'After PCV13, the number of pediatric pneumococcal meningitis cases did not fall; non-vaccine serotypes made up 73% of isolates by 2011–2013.',
            'Invasive *H. influenzae* disease is now mostly **non-typeable and serotype a (Hia)**; Hia causes meningitis disproportionately in Indigenous communities.',
            'Invasive *Cronobacter* infection in infants became nationally notifiable in the US in January 2024.',
          ],
          cite: ['nanduri2019', 'stoll2020', 'olarte2015', 'soeters2018', 'tsang2017', 'cdcCronobacter'],
        },
      ],
    },
    {
      id: 'pathology',
      title: 'The neuropathology of purulent meningitis',
      blocks: [
        {
          kind: 'steps',
          items: [
            { title: 'Hours', text: 'Neutrophils and fibrin fill the subarachnoid space; leptomeningeal vessels are congested; organisms are visible on Gram stain.' },
            { title: 'Days 1–3', text: 'Thick cloudy yellow-green exudate over the convexities and base, filling sulci; inflammation tracks down Virchow–Robin spaces; arteries and veins crossing the exudate become inflamed (arteritis, phlebitis) and thrombose.' },
            { title: 'End of week 1', text: 'Lymphocytes, plasma cells and macrophages join; fibrin begins to organize; subpial cerebritis, edema and infarcts evolve.' },
            { title: 'Weeks later', text: 'Arachnoid fibrosis blocks CSF flow → hydrocephalus; healed ependymitis leaves granular ependymal scarring; infarcts become {{cystic encephalomalacia}}.' },
          ],
          cite: ['kim2010', 'nau2002', 'mook2011'],
        },
        { kind: 'figure', figure: 'meninges-purulent', caption: 'Purulent leptomeningitis: neutrophil- and fibrin-rich exudate in the subarachnoid space, arteritis with thrombosis, and spread along Virchow–Robin spaces into the cortex.', cite: ['kim2010'] },
        {
          kind: 'p',
          text: '**Ventriculitis is the neonatal signature.** In classic autopsy series of fatal neonatal meningitis, inflammation of the choroid plexus and ventricular exudate were usually present; the glycogen-rich choroid plexus may act as a bacterial reservoir partly shielded from antibiotics. Ventriculitis explains the high rates of hydrocephalus, loculated ventricles and periventricular white-matter injury after neonatal meningitis.',
          cite: ['berman1966', 'gilles1977'],
        },
        { kind: 'figure', figure: 'ventriculitis', caption: 'Ventriculitis: pus in the ventricle, ulcerated ependyma with adherent exudate, subependymal inflammation and periventricular white-matter injury.', cite: ['gilles1977'] },
        {
          kind: 'callout',
          tone: 'key',
          title: 'Where the neurons die',
          text: 'Neuronal injury in meningitis comes from vasculitis and secondary ischemia, edema, microglial activation and direct bacterial toxins (e.g., pneumolysin). Look for cortical infarcts beneath the exudate and selective injury of the hippocampal dentate gyrus, especially after pneumococcal meningitis.',
          cite: ['nau2002', 'mook2011'],
        },
      ],
    },
    {
      id: 'organisms',
      title: 'Organism by organism',
      blocks: [
        {
          kind: 'cards',
          items: [
            {
              title: 'Group B Streptococcus',
              subtitle: '*Streptococcus agalactiae*',
              tag: 'Neonate · young infant',
              rows: [
                { label: 'Gram stain', text: 'Gram-positive cocci in pairs and short chains.' },
                { label: 'Virulence', text: 'Capsular type III and the hypervirulent CC17 clone dominate late-onset meningitis; the CC17 surface protein **HvgA** mediates meningeal tropism.' },
                { label: 'Pathology', text: 'Diffuse purulent meningitis with ventriculitis; arterial infarcts; neonatal white-matter injury.' },
                { label: 'Epidemiology', text: 'Late-onset disease (7–89 days) now exceeds early-onset and is not prevented by intrapartum prophylaxis.' },
              ],
              cite: ['tazi2010', 'nanduri2019', 'puopolo2019'],
            },
            {
              title: '*Escherichia coli* K1',
              tag: 'Neonate · preterm',
              rows: [
                { label: 'Gram stain', text: 'Plump Gram-negative bacilli, often abundant.' },
                { label: 'Virulence', text: '{{K1 capsule}} = α2,8-polysialic acid, structurally identical to polysialylated NCAM: poorly immunogenic and complement-resistant. K1 strains account for most neonatal *E. coli* meningitis.' },
                { label: 'Pathology', text: 'Severe purulent meningitis and ventriculitis; infarcts; abscesses less often than with *Citrobacter*.' },
                { label: 'Epidemiology', text: 'Leading early-onset pathogen in preterm infants; a leading cause of meningitis under 90 days.' },
              ],
              cite: ['robbins1974', 'kim2008', 'stoll2020', 'ouchenir2017'],
            },
            {
              title: '*Listeria monocytogenes*',
              tag: 'Neonate · pregnancy · immunocompromised',
              rows: [
                { label: 'Gram stain', text: 'Short Gram-positive rods/coccobacilli, palisades and V-forms, often intracellular; can look Gram-variable — mistaken for diphtheroids or pneumococci.' },
                { label: 'Pathology', text: 'Microabscesses; in-utero infection causes disseminated granulomas/microabscesses (granulomatosis infantiseptica); neurolisteriosis is mostly meningoencephalitis (84%), with brainstem involvement in 17% in a national cohort.' },
                { label: 'Pregnancy', text: 'Only 5% of maternal–neonatal infections had an uneventful outcome; 24% ended in fetal loss.' },
                { label: 'CSF', text: 'May be mononuclear-predominant — a trap for “viral” meningitis.' },
              ],
              cite: ['charlier2017'],
            },
            {
              title: '*Streptococcus pneumoniae*',
              tag: 'Infant · child',
              rows: [
                { label: 'Gram stain', text: 'Gram-positive lancet-shaped diplococci with a capsular halo; Gram-variable after antibiotics.' },
                { label: 'Virulence', text: 'Polysaccharide capsule; pneumolysin is directly neurotoxic and ototoxic.' },
                { label: 'Pathology', text: 'Thick convexity exudate, cortical infarcts, venous thrombosis, hippocampal injury, cochlear damage (labyrinthitis → deafness).' },
                { label: 'Risk', text: 'CSF leak, cochlear implant, asplenia/sickle cell disease, antibody deficiency.' },
              ],
              cite: ['mook2011', 'olarte2015', 'nau2002'],
            },
            {
              title: '*Neisseria meningitidis*',
              tag: 'Infant · adolescent',
              rows: [
                { label: 'Gram stain', text: 'Gram-negative kidney-bean diplococci, flat sides facing, often inside neutrophils.' },
                { label: 'Virulence', text: 'Capsule; type IV pili signal through endothelial receptors to open junctions; lipo-oligosaccharide endotoxin.' },
                { label: 'Pathology', text: 'Purulent meningitis — or, in fulminant meningococcemia, death before meningitis develops: purpura fulminans, DIC microthrombi and bilateral adrenal hemorrhage (Waterhouse–Friderichsen).' },
                { label: 'Risk', text: 'Terminal complement deficiency or complement-inhibitor therapy; crowding.' },
              ],
              cite: ['coureuil2017', 'kanegaye2001'],
            },
            {
              title: '*Haemophilus influenzae*',
              tag: 'Infant · child',
              rows: [
                { label: 'Gram stain', text: 'Tiny, faint, pleomorphic Gram-negative coccobacilli — scan carefully.' },
                { label: 'Epidemiology', text: 'Hib nearly eliminated where vaccinated; invasive disease is now mostly non-typeable and serotype a, with the highest burden in American Indian/Alaska Native children.' },
                { label: 'Pathology', text: 'Purulent meningitis; subdural effusions in infants; hearing loss.' },
              ],
              cite: ['peltola2000', 'soeters2018', 'tsang2017'],
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'pitfall',
          title: 'Neonatal Gram-negative meningitis + abscess: think Citrobacter or Cronobacter',
          text: [
            '*Citrobacter koseri* is best known for neonatal meningitis complicated by brain abscesses — image every infant with *Citrobacter* meningitis.',
            '*Cronobacter sakazakii* infections in young infants are linked to powdered infant formula; meningitis is complicated by infarction, abscess and cystic encephalomalacia.',
            '*Proteus mirabilis* and *Serratia marcescens* also form abscesses and cause NICU clusters.',
          ],
          cite: ['doran1999', 'strysko2020', 'cdcCronobacter'],
        },
      ],
    },
    {
      id: 'gram',
      title: 'Reading the Gram stain',
      blocks: [
        { kind: 'figure', figure: 'gram-morphologies', caption: 'Tissue Gram stain morphologies (Brown–Hopps): Gram-positive organisms blue-black, Gram-negative red, on a yellow background with red nuclei.', cite: ['woods1996'] },
        {
          kind: 'list',
          items: [
            'Report morphology, not species: “Gram-positive cocci in pairs and chains” fits GBS, other streptococci and enterococci.',
            'Over-decolorized Gram-positive organisms look Gram-negative; antibiotic-damaged organisms look Gram-variable.',
            '*Acinetobacter* and *Moraxella* can mimic Gram-negative diplococci; *Listeria* can mimic diphtheroids or pneumococci.',
            'Stain precipitate and cell debris mimic cocci — confirm that “organisms” are uniform in size and shape.',
            'In tissue, Brown–Hopps shows Gram-negative bacteria better than Brown–Brenn.',
          ],
          cite: ['woods1996', 'charlier2017'],
        },
        {
          kind: 'p',
          text: 'Try every combination in the [[Stain bench|/tools/stain-bench]] — including organisms that Gram stain misses (*M. tuberculosis*, *T. pallidum*) and fungi that stain Gram-positive (*Candida*, often *Cryptococcus*).',
        },
      ],
    },
    {
      id: 'beyond',
      title: 'Beyond the big five',
      blocks: [
        {
          kind: 'table',
          caption: 'Other bacteria that reach the pediatric CNS',
          head: ['Organism', 'Setting', 'CNS picture'],
          rows: [
            ['*Staphylococcus aureus*, coagulase-negative staphylococci', 'Shunts, neurosurgery, dermal sinus tracts, endocarditis', 'Ventriculitis, abscess, septic emboli — see [[Abscess & devices|/abscess]]'],
            ['*Streptococcus anginosus* group', 'Sinusitis, dental, otogenic (adolescents)', 'Brain abscess, subdural/epidural empyema'],
            ['*Salmonella* (non-typhoidal)', 'Infants in low-income settings; sickle cell disease', 'Meningitis with abscess and ventriculitis'],
            ['*Borrelia burgdorferi*', 'Endemic Lyme areas', 'Lymphocytic meningitis, facial palsy, radiculitis'],
            ['*Bartonella henselae*', 'Kitten scratch', 'Encephalopathy, status epilepticus; neuroretinitis'],
            ['*Rickettsia rickettsii*', 'Tick exposure (Rocky Mountain spotted fever)', 'Vasculitis with microinfarcts and glial (“typhus”) nodules'],
            ['*Nocardia*', '{{Chronic granulomatous disease}}, transplant, steroids', 'Multiloculated abscess — see [[Abscess|/abscess]]'],
            ['*Treponema pallidum*', 'Congenital infection', 'See [[Congenital infections|/torch#syphilis]]'],
            ['*Mycobacterium tuberculosis*', 'Children under 5 in endemic settings', 'Basal meningitis — see [[TB & granulomas|/mycobacterial]]'],
          ],
          cite: ['felsenstein2013', 'winkelstein2000', 'wilson2012'],
        },
      ],
    },
    {
      id: 'sequelae',
      title: 'Complications and what the brain looks like later',
      blocks: [
        {
          kind: 'table',
          caption: 'Complications with their pathologic substrate',
          head: ['Complication', 'Substrate', 'Typical setting'],
          rows: [
            ['Arterial infarction', 'Arteritis of vessels crossing the exudate; thrombosis', 'Pneumococcus, GBS, TB'],
            ['Venous infarction, hemorrhage', 'Cortical vein and sinus thrombophlebitis', 'Subdural empyema, pneumococcus'],
            ['Hydrocephalus', 'Arachnoid fibrosis (communicating) or aqueductal/ventricular obstruction', 'Neonatal ventriculitis, TB'],
            ['Subdural effusion vs empyema', 'Sterile protein-rich fluid vs pus in the subdural space', 'Infants with Hib/pneumococcus vs sinusitis in adolescents'],
            ['Abscess', 'Cerebritis → encapsulation', '*Citrobacter*, *Cronobacter*, *Proteus*, *Serratia* in neonates'],
            ['Sensorineural hearing loss', 'Suppurative labyrinthitis → cochlear ossification', 'Pneumococcus highest risk — urgent audiology'],
            ['Cystic encephalomalacia, porencephaly', 'Organized infarcts and white-matter necrosis', 'Neonatal Gram-negative meningitis'],
          ],
          cite: ['mook2011', 'kim2010', 'doran1999', 'osborn2007'],
        },
      ],
    },
  ],
  takeaways: [
    'GBS and *E. coli* dominate the first 3 months; *E. coli* leads in preterm infants; late-onset GBS now exceeds early-onset and is the meningitic form.',
    'After infancy: pneumococcus and meningococcus; non-typeable and type a *H. influenzae* replaced Hib.',
    'Ventriculitis is the neonatal signature — the choroid plexus can act as a bacterial reservoir.',
    'Vasculitis of vessels crossing the exudate causes most of the infarcts and much of the disability.',
    'Neonatal Gram-negative meningitis with abscess: *Citrobacter koseri*, *Cronobacter*, *Proteus*, *Serratia*.',
    '*Listeria* is rare now but treacherous: Gram-variable rods, mononuclear CSF, catastrophic in pregnancy.',
    'Report Gram morphology, not species; fulminant meningococcemia can kill before meningitis develops.',
  ],
  cards: [
    { id: 'bac1', front: 'Leading cause of early-onset sepsis in preterm infants?', back: '*Escherichia coli* (GBS predominates in term infants).', cite: ['stoll2020'] },
    { id: 'bac2', front: 'Which GBS form is the meningitic form, and is it prevented by intrapartum prophylaxis?', back: 'Late-onset disease (7–89 days) — not prevented by IAP; it now exceeds early-onset disease.', cite: ['nanduri2019'] },
    { id: 'bac3', front: 'GBS clone and adhesin behind late-onset meningitis?', back: 'CC17 (ST-17) with the surface protein HvgA.', cite: ['tazi2010'] },
    { id: 'bac4', front: 'What is the E. coli K1 capsule and why does it matter?', back: 'α2,8-polysialic acid — identical to polysialylated NCAM, poorly immunogenic and complement-resistant.', cite: ['robbins1974'] },
    { id: 'bac5', front: 'Neonatal meningitis complicated by brain abscesses — classic organism?', back: '*Citrobacter koseri* (also Cronobacter, Proteus, Serratia).', cite: ['doran1999'] },
    { id: 'bac6', front: 'Cronobacter infections in infants are linked to… and notifiable since…?', back: 'Powdered infant formula; nationally notifiable in the US since January 2024.', cite: ['strysko2020', 'cdcCronobacter'] },
    { id: 'bac7', front: 'Listeria Gram-stain pitfall?', back: 'Short Gram-positive (sometimes Gram-variable) rods, intracellular — dismissed as diphtheroids or misread as pneumococci.', cite: ['charlier2017'] },
    { id: 'bac8', front: 'Main invasive H. influenzae types since Hib vaccination?', back: 'Non-typeable and serotype a (Hia) — Hia especially in Indigenous communities.', cite: ['soeters2018', 'tsang2017'] },
    { id: 'bac9', front: 'Which neonatal meningitis feature did classic autopsy series find in most fatal cases?', back: 'Ventriculitis with choroid plexitis — the plexus may act as a bacterial reservoir.', cite: ['gilles1977'] },
    { id: 'bac10', front: 'Pneumococcal meningitis after PCV13 in US children?', back: 'Case numbers unchanged; non-PCV13 serotypes were 73% of isolates by 2011–2013.', cite: ['olarte2015'] },
    { id: 'bac11', front: 'Waterhouse–Friderichsen syndrome?', back: 'Fulminant meningococcemia with bilateral adrenal hemorrhage, purpura fulminans and DIC — may precede meningitis.' },
    { id: 'bac12', front: 'Most important hearing complication after pneumococcal meningitis?', back: 'Suppurative labyrinthitis with cochlear ossification → urgent audiology.', cite: ['mook2011'] },
    { id: 'bac13', front: 'Case fatality of US bacterial meningitis 1998–2007?', back: '14.8% despite a 31% fall in incidence.', cite: ['thigpen2011'] },
  ],
}

export default content
