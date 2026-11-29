import type { Reference } from './types'
import { journalRefs } from './references.generated'

/** Guidelines, surveillance reports and agency pages (checked November 2026). */
const webRefs: Record<string, Reference> = {
  who2025: {
    id: 'who2025',
    authors: 'World Health Organization',
    title: 'WHO guidelines on meningitis diagnosis, treatment and care',
    source: 'Geneva: WHO; 2025 (first global meningitis guideline, released 10 April 2025)',
    year: 2025,
    pmid: '40393410',
    url: 'https://www.who.int/publications/i/item/9789240108042',
  },
  cdcSti2024: {
    id: 'cdcSti2024',
    authors: 'Centers for Disease Control and Prevention',
    title: 'Sexually Transmitted Infections Surveillance, 2024 (Provisional): congenital syphilis',
    source: 'CDC; released September 2025',
    year: 2025,
    url: 'https://www.cdc.gov/sti-statistics/annual/index.html',
  },
  cdcMeasles: {
    id: 'cdcMeasles',
    authors: 'Centers for Disease Control and Prevention',
    title: 'Measles cases and outbreaks (2025 full-year and 2026 year-to-date data)',
    source: 'CDC; accessed November 2026',
    year: 2026,
    url: 'https://www.cdc.gov/measles/data-research/index.html',
  },
  pahoMeasles: {
    id: 'pahoMeasles',
    authors: 'Pan American Health Organization',
    title: 'Re-establishment of endemic measles transmission in Canada (10 Nov 2025) and in the United States, Mexico and Bolivia (Nov 2026)',
    source: 'PAHO press briefings, 2025–2026',
    year: 2026,
    url: 'https://www.paho.org/en/topics/measles',
  },
  cdcAfm2026: {
    id: 'cdcAfm2026',
    authors: 'Centers for Disease Control and Prevention',
    title: 'Acute Flaccid Myelitis Surveillance — United States, January 2020–December 2025',
    source: 'MMWR Morb Mortal Wkly Rep. 2026;75(26)',
    year: 2026,
    url: 'https://www.cdc.gov/mmwr/volumes/75/wr/mm7526a1.htm',
  },
  wmr2025: {
    id: 'wmr2025',
    authors: 'World Health Organization',
    title: 'World malaria report 2025',
    source: 'Geneva: WHO; December 2025',
    year: 2025,
    url: 'https://www.who.int/teams/global-malaria-programme/reports/world-malaria-report-2025',
  },
  cdcGbs2024: {
    id: 'cdcGbs2024',
    authors: 'Centers for Disease Control and Prevention',
    title: 'Active Bacterial Core surveillance report: group B Streptococcus, 2024',
    source: 'CDC ABCs; 2026',
    year: 2026,
    url: 'https://www.cdc.gov/abcs/media/pdfs/2026/04/GBS_Surveillance_Report_2024.pdf',
  },
  cdcCronobacter: {
    id: 'cdcCronobacter',
    authors: 'Centers for Disease Control and Prevention',
    title: 'Reporting Cronobacter infection (nationally notifiable in infants since January 2024)',
    source: 'CDC; accessed November 2026',
    year: 2024,
    url: 'https://www.cdc.gov/cronobacter/php/surveillance/index.html',
  },
  cdcNaegleria: {
    id: 'cdcNaegleria',
    authors: 'Centers for Disease Control and Prevention',
    title: 'Data on Naegleria fowleri infection (US case counts and survivors)',
    source: 'CDC; accessed November 2026',
    year: 2026,
    url: 'https://www.cdc.gov/naegleria/data/index.html',
  },
  cdcOropouche: {
    id: 'cdcOropouche',
    authors: 'Centers for Disease Control and Prevention',
    title: 'Interim clinical considerations for pregnant women with confirmed or probable Oropouche virus disease',
    source: 'CDC; accessed November 2026',
    year: 2025,
    url: 'https://www.cdc.gov/oropouche/hcp/clinical-care/pregnancy.html',
  },
  ncjdrsu: {
    id: 'ncjdrsu',
    authors: 'National CJD Research & Surveillance Unit',
    title: 'Creutzfeldt–Jakob disease in the UK: surveillance data and annual report (vCJD cases to 31 December 2023)',
    source: 'University of Edinburgh; 2025',
    year: 2025,
    url: 'https://www.cjd.ed.ac.uk/surveillance/data-and-reports',
  },
  mmwrCmvMn: {
    id: 'mmwrCmvMn',
    authors: 'Centers for Disease Control and Prevention',
    title: 'Notes from the Field: Universal newborn screening and surveillance for congenital cytomegalovirus — Minnesota, 2023–2024',
    source: 'MMWR Morb Mortal Wkly Rep. 2024;73(32)',
    year: 2024,
    url: 'https://www.cdc.gov/mmwr/volumes/73/wr/mm7332a2.htm',
  },
}

export const references: Record<string, Reference> = { ...journalRefs, ...webRefs }

export function refUrl(r: Reference): string {
  if (r.url) return r.url
  if (r.pmid) return `https://pubmed.ncbi.nlm.nih.gov/${r.pmid}/`
  if (r.doi) return `https://doi.org/${r.doi}`
  return '#'
}

export function formatRef(r: Reference): string {
  return `${r.authors} ${r.title}. ${r.source}.`
}
