import type { ModuleContent } from '../types'

const content: ModuleContent = {
  id: 'parasitic',
  objectives: [
    'Recognize the protozoa (Toxoplasma, free-living amebae, Plasmodium) and helminths (Taenia solium, Baylisascaris, Angiostrongylus, Echinococcus) that injure the pediatric CNS.',
    'Separate primary amebic meningoencephalitis from granulomatous amebic encephalitis — clinically, in the CSF and on the slide.',
    'Stage neurocysticercosis and identify cestode tissue even without a scolex.',
    'Describe the pathology of pediatric cerebral malaria and its diagnostic pitfalls.',
    'Use eosinophilic meningitis as a pointer to helminths.',
  ],
  sections: [
    {
      id: 'overview',
      title: 'Overview: who, where, how',
      blocks: [
        {
          kind: 'table',
          caption: 'CNS parasites in children',
          head: ['Parasite', 'Acquisition', 'Host', 'CNS lesion', 'Key histology'],
          rows: [
            ['*Toxoplasma gondii*', 'Cat oocysts (soil, water, produce) or tissue cysts in meat; transplacental', 'Fetus; immunocompromised child', 'Necrotizing encephalitis, abscesses', 'Tachyzoites at necrotic edge, tissue cysts'],
            ['*Naegleria fowleri*', 'Warm freshwater entering the nose', 'Healthy children and young adults', 'Fulminant hemorrhagic meningoencephalitis (PAM)', 'Perivascular trophozoites; no cysts in tissue'],
            ['*Acanthamoeba*', 'Environment; hematogenous from skin/lung', 'Immunocompromised', '{{Granulomatous amebic encephalitis}} ({{GAE}})', 'Trophozoites + double-walled cysts; angiitis'],
            ['*Balamuthia mandrillaris*', 'Soil; skin or lung entry', 'Immunocompetent and immunocompromised', 'GAE, often after a skin lesion', 'Trophozoites + cysts; necrotizing granulomatous angiitis'],
            ['*Taenia solium* (cysticercosis)', 'Eggs from a human tapeworm carrier (fecal–oral)', 'Endemic regions, travelers, immigrants', 'Parenchymal, ventricular or subarachnoid cysts', 'Scolex, {{tegument}}, {{calcareous corpuscles}}'],
            ['*Plasmodium falciparum*', 'Mosquito bite', 'Young children in endemic Africa', 'Cerebral malaria', 'Sequestered parasitized RBCs with hemozoin'],
            ['*Baylisascaris procyonis*', 'Raccoon-feces eggs (pica, geophagia)', 'Infants and toddlers', 'Eosinophilic meningoencephalitis', 'Large migrating larvae, eosinophilic granulomas'],
            ['*Angiostrongylus cantonensis*', 'Raw snails/slugs, paratenic hosts, contaminated produce', 'Any age; outbreaks', 'Eosinophilic meningitis', 'Larvae rarely seen; eosinophils'],
          ],
          cite: ['montoya2004', 'capewell2015', 'visvesvara2007', 'cope2019', 'garcia2014', 'milner2014', 'gavin2005', 'wang2008'],
        },
      ],
    },
    {
      id: 'toxoplasma',
      title: 'Toxoplasma in the immunocompromised child',
      blocks: [
        {
          kind: 'p',
          text: '*T. gondii* infects up to a third of humans; reactivation of latent tissue cysts in children after HSCT, during leukemia therapy or with advanced HIV causes multifocal necrotizing encephalitis — ring-enhancing lesions often in the basal ganglia and corticomedullary junction. Congenital disease is covered in [[Congenital infections|/torch#toxo]].',
          cite: ['montoya2004'],
        },
        {
          kind: 'list',
          items: [
            '**Tachyzoites** (4–8 × 2–3 µm crescents) at the edge of necrosis — easy to miss on H&E.',
            '**Tissue cysts** with bradyzoites in adjacent viable brain, with little inflammation.',
            '**Toxoplasma IHC** is the best confirmation, especially when organisms are scarce; bradyzoites are PAS-positive, tachyzoites are not; GMS is negative.',
            '**Differential**: primary CNS lymphoma (EBV), bacterial or fungal abscess, *Histoplasma* and *Leishmania* (small intracellular forms).',
          ],
          cite: ['montoya2004', 'eyzaguirre2008'],
        },
      ],
    },
    {
      id: 'amebae',
      title: 'Free-living amebae',
      blocks: [
        { kind: 'figure', figure: 'amebae-compare', caption: 'Naegleria trophozoites cluster around vessels and show a large central karyosome; Acanthamoeba/Balamuthia add double-walled cysts; macrophages have bean-shaped nuclei without a karyosome.', cite: ['visvesvara2007'] },
        {
          kind: 'table',
          caption: 'PAM versus GAE',
          head: ['Feature', 'Naegleria fowleri (PAM)', 'Acanthamoeba / Balamuthia (GAE)'],
          rows: [
            ['Host', 'Healthy children and young adults (median age 12; 76% male)', 'Acanthamoeba: immunocompromised. Balamuthia: also immunocompetent (median age 36, range 4 months–91 years)'],
            ['Exposure', 'Swimming/diving in warm freshwater; nasal irrigation with untreated water', 'Soil and dust; often a preceding skin lesion (Balamuthia)'],
            ['Route', 'Olfactory nerve through the cribriform plate', 'Hematogenous from skin or lung'],
            ['Course', 'Fulminant — days', 'Subacute — weeks to months'],
            ['CSF', 'Neutrophilic (median 2,400/µL), glucose median 23 mg/dL, protein median 365 mg/dL; Gram stain negative; motile amebae on wet mount', 'Lymphocytic, modest; amebae rarely seen'],
            ['Pathology', 'Hemorrhagic necrotizing meningoencephalitis of the olfactory bulbs and base; perivascular trophozoites', 'Necrotizing granulomatous encephalitis with angiitis; granulomas may be absent in severe immunosuppression'],
            ['Forms in tissue', 'Trophozoites only (8–15 µm, large central {{karyosome}})', 'Trophozoites and double-walled cysts'],
            ['Outcome', '4 survivors among ~167 US cases since 1962; diagnosed before death in only 27%', '90% fatal (Balamuthia, US 1974–2016)'],
          ],
          cite: ['capewell2015', 'cdcNaegleria', 'cope2019', 'visvesvara2007'],
        },
        {
          kind: 'callout',
          tone: 'pitfall',
          title: 'Amebae masquerade as macrophages',
          text: 'On H&E and CSF cytospin, trophozoites resemble foamy macrophages. Look for the **nucleus with a large central karyosome**, remember that amebae are CD68/CD163-negative, and request immunofluorescence/IHC or PCR from a reference laboratory. Acanthamoeba cyst walls are GMS- and PAS-positive and can be misread as yeasts.',
          cite: ['visvesvara2007', 'capewell2015'],
        },
        {
          kind: 'callout',
          tone: 'key',
          title: 'Neutrophilic CSF, negative Gram stain, history of freshwater',
          text: 'Examine fresh CSF as a wet mount immediately and call the laboratory — {{PAM}} is diagnosed before death in a minority of patients. Metagenomic sequencing increasingly makes the first diagnosis of *Balamuthia*.',
          cite: ['capewell2015', 'wilson2019'],
        },
      ],
    },
    {
      id: 'ncc',
      title: 'Neurocysticercosis',
      blocks: [
        {
          kind: 'p',
          text: 'Neurocysticercosis is a leading cause of acquired epilepsy in endemic regions: in a systematic review, **29%** of people with epilepsy in endemic areas had NCC. Humans acquire it by swallowing *T. solium* **eggs shed by a human tapeworm carrier** — through fecal–oral contamination, not by eating pork (undercooked pork gives intestinal taeniasis). Vegetarians and travelers can therefore get NCC.',
          cite: ['ndimubanzi2010', 'garcia2014'],
        },
        { kind: 'figure', figure: 'cysticercus', caption: 'The cysticercus and its four stages. Cestode identity can be made without a scolex from the tegument and calcareous corpuscles.', cite: ['garcia2014', 'delbrutto2017'] },
        {
          kind: 'table',
          caption: 'Forms of neurocysticercosis',
          head: ['Form', 'Pathology', 'Consequence'],
          rows: [
            ['Parenchymal', 'Single or multiple cysts at the gray–white junction, evolving through four stages', 'Seizures — a single enhancing lesion is a common pediatric presentation'],
            ['Intraventricular', 'Free or attached cysts, ependymitis', 'Obstructive hydrocephalus'],
            ['Subarachnoid (racemose)', 'Grape-like proliferating membranes in basal cisterns, usually without a scolex', 'Arachnoiditis, vasculitis, hydrocephalus — the most dangerous form'],
            ['Spinal and ocular', 'Cysts in spinal subarachnoid space or eye', 'Myelopathy; visual loss'],
          ],
          cite: ['garcia2014', 'white2018'],
        },
        {
          kind: 'callout',
          tone: 'key',
          title: 'Absolute diagnostic criteria',
          text: 'Histologic confirmation of the parasite, a subretinal cyst on fundoscopy, or a scolex visible within a cyst on imaging. Everything else — imaging patterns, serology, exposure — is supportive.',
          cite: ['delbrutto2017'],
        },
        {
          kind: 'callout',
          tone: 'pitfall',
          title: 'Differential of a cyst with a nodule',
          text: 'Tuberculoma, pyogenic abscess, tumor and hydatid cyst. *Echinococcus* cysts (2–3% of hydatid disease involves the CNS) have an acellular, laminated PAS-positive layer, a germinal layer and brood capsules with protoscolices (“hydatid sand”).',
          cite: ['padayachy2018'],
        },
      ],
    },
    {
      id: 'malaria',
      title: 'Cerebral malaria',
      blocks: [
        {
          kind: 'stats',
          items: [
            { value: '610,000', label: 'malaria deaths in 2024; 95% in the WHO African Region', cite: ['wmr2025'] },
            { value: '75%', label: 'of malaria deaths in the African Region were children under 5', cite: ['wmr2025'] },
            { value: '23%', label: 'of Malawian children clinically diagnosed with cerebral malaria had died of something else at autopsy', cite: ['taylor2004'] },
            { value: '84% vs 27%', label: 'severe brain swelling on admission MRI in children who died vs survivors', cite: ['seydel2015'] },
          ],
        },
        { kind: 'figure', figure: 'malaria-capillary', caption: 'Sequestration of parasitized red cells with hemozoin, ring hemorrhages and Dürck granulomas.', cite: ['milner2014'] },
        {
          kind: 'p',
          text: 'Autopsy studies of African children show two patterns when parasites are sequestered in the brain: a **classic** pattern (dense sequestration, ring hemorrhages, extra-erythrocytic pigment, coagulation activation) and a **sequestration-only** pattern with shorter illness. Malarial **retinopathy** was the only clinical sign that separated malarial from non-malarial coma.',
          cite: ['milner2014', 'taylor2004'],
        },
        {
          kind: 'callout',
          tone: 'pitfall',
          title: 'Formalin pigment is not hemozoin',
          text: 'Acid formaldehyde hematin forms brown-black, birefringent granules lying over tissue and outside cells; hemozoin sits inside parasitized RBCs and phagocytes. Check the location before calling malaria pigment.',
        },
      ],
    },
    {
      id: 'eosinophilic',
      title: 'Eosinophilic meningitis and helminths',
      blocks: [
        {
          kind: 'p',
          text: '{{Eosinophilic meningitis}} (≥10 eosinophils/µL or ≥10% of CSF leukocytes) points to helminths: angiostrongyliasis, gnathostomiasis, toxocariasis, cysticercosis, schistosomiasis, baylisascariasis and paragonimiasis. Non-parasitic causes include coccidioidomycosis, shunts and foreign material, drugs and lymphoma.',
          cite: ['graeff2009'],
        },
        {
          kind: 'cards',
          items: [
            {
              title: '*Baylisascaris procyonis*',
              tag: 'Infants and toddlers',
              rows: [
                { label: 'Exposure', text: 'Eggs from raccoon latrines — pica and geophagia.' },
                { label: 'Disease', text: 'Fulminant eosinophilic meningoencephalitis; larvae migrate aggressively and keep growing in the CNS, causing deep white-matter destruction.' },
                { label: 'Histology', text: 'Large larvae with lateral alae in eosinophilic granulomas and migration tracks.' },
              ],
              cite: ['gavin2005'],
            },
            {
              title: '*Angiostrongylus cantonensis*',
              tag: 'Most common infectious cause',
              rows: [
                { label: 'Exposure', text: 'Raw or undercooked snails and slugs, paratenic hosts such as prawns, contaminated vegetables; outbreaks in Asia, the Pacific and the USA (Hawaii).' },
                { label: 'Disease', text: 'Eosinophilic meningitis with headache and paresthesias; at least 2,827 cases documented worldwide by 2008.' },
              ],
              cite: ['wang2008'],
            },
          ],
        },
      ],
    },
  ],
  takeaways: [
    'Toxoplasma reactivation: tachyzoites at the necrotic edge, cysts in viable brain; confirm with IHC (GMS-negative).',
    'PAM: freshwater exposure, neutrophilic CSF with negative Gram stain — wet mount fresh CSF; >97% fatal.',
    'GAE: subacute granulomatous angiitis with trophozoites and cysts; Balamuthia strikes immunocompetent people too.',
    'Amebae look like macrophages: find the karyosome; they are CD68-negative.',
    'NCC comes from tapeworm-carrier eggs, not pork; racemose subarachnoid disease is the dangerous form.',
    'Cerebral malaria kills young African children; 23% of clinically diagnosed cases had another cause of death — retinopathy helps.',
    'Eosinophilic meningitis = helminths until proven otherwise (Angiostrongylus, Baylisascaris, Gnathostoma).',
  ],
  cards: [
    { id: 'par1', front: 'PAM vs GAE — host and tempo?', back: 'PAM (Naegleria): healthy young people, fulminant over days. GAE (Acanthamoeba/Balamuthia): subacute over weeks–months; Acanthamoeba mostly immunocompromised.', cite: ['visvesvara2007'] },
    { id: 'par2', front: 'Naegleria in tissue: which forms?', back: 'Trophozoites only (no cysts), with a large central karyosome, clustered around vessels.', cite: ['visvesvara2007'] },
    { id: 'par3', front: 'Typical PAM CSF?', back: 'Neutrophilic (median 2,400/µL), glucose ~23 mg/dL, protein ~365 mg/dL, Gram negative — wet mount shows amebae.', cite: ['capewell2015'] },
    { id: 'par4', front: 'Balamuthia — who and how often fatal (US)?', back: 'Immunocompetent and immunocompromised people (4 months–91 years); 90% fatal; Hispanic patients over-represented.', cite: ['cope2019'] },
    { id: 'par5', front: 'How do humans acquire neurocysticercosis?', back: 'Ingesting T. solium eggs from a human tapeworm carrier (fecal–oral) — not from eating pork.', cite: ['garcia2014'] },
    { id: 'par6', front: 'Absolute criteria for neurocysticercosis?', back: 'Histologic confirmation, subretinal cyst, or scolex within a cyst on imaging.', cite: ['delbrutto2017'] },
    { id: 'par7', front: 'Identify cestode tissue without a scolex by…', back: 'Undulating eosinophilic tegument with microtriches and calcareous corpuscles.', cite: ['garcia2014'] },
    { id: 'par8', front: 'Most dangerous form of NCC?', back: 'Subarachnoid (racemose) — grape-like membranes, arachnoiditis, vasculitis, hydrocephalus.', cite: ['garcia2014'] },
    { id: 'par9', front: 'Proportion of people with epilepsy in endemic regions who have NCC?', back: 'About 29%.', cite: ['ndimubanzi2010'] },
    { id: 'par10', front: 'Cerebral malaria misdiagnosis rate at autopsy (Malawi)?', back: '23% died of other causes; retinopathy distinguished malarial coma.', cite: ['taylor2004'] },
    { id: 'par11', front: 'Brain swelling and death in pediatric cerebral malaria?', back: 'Severe swelling on MRI in 84% of children who died vs 27% of survivors.', cite: ['seydel2015'] },
    { id: 'par12', front: 'Raccoon exposure + toddler + eosinophilic meningoencephalitis?', back: 'Baylisascaris procyonis neural larva migrans.', cite: ['gavin2005'] },
    { id: 'par13', front: 'Define eosinophilic meningitis and name the top infectious cause.', back: '≥10 eosinophils/µL or ≥10%; Angiostrongylus cantonensis.', cite: ['graeff2009', 'wang2008'] },
  ],
}

export default content
