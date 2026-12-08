// Reference text is identical in English and Croatian; only section headings are translated.
export interface Publication { ref: string; doi?: string }
export interface PubGroup { year: number; items: Publication[] }
export interface PubType { key: 'articles' | 'books'; label: { en: string; hr: string }; years: PubGroup[] }

export const publications: PubType[] = [
  {
    key: 'articles',
    label: { en: 'Journal Articles', hr: 'Znanstveni članci' },
    years: [
      { year: 2026, items: [
        { ref: 'Škaro V, Brlek P, Bulić L, Projić P, Primorac D, Erceg Ivkošić I. Genomic surveillance and clonal tracking after gene and engineered cell therapy: a specimen-banking and attribution framework for autologous haematopoietic and lymphoid products. Biologics. 2026;6(4):38.', doi: '10.3390/biologics6040038' },
        { ref: 'Brlek P, Kolić J, Bulić L, Škaro V, Primorac D. Artificial intelligence in peptide cancer vaccine design: from neoantigen discovery to immunogenicity prediction. Front Genet. 2026;17:1875066.', doi: '10.3389/fgene.2026.1875066' },
        { ref: 'Primorac D, Brlek P, Bulić L, et al. Therapeutic potential of extracellular vesicles: from biogenesis, isolation and molecular characterization to addressing translational gaps and regulatory barriers. Int J Mol Sci. 2026;27(4):1676.', doi: '10.3390/ijms27041676' },
        { ref: 'Primorac D, Brlek P, Bulić L, et al. Clinical applications of extracellular vesicles: promises and pitfalls. Int J Mol Sci. 2026;27(3):1509.', doi: '10.3390/ijms27031509' },
        { ref: 'Šnajdar I, Bulić L, Skelin A, et al. Multi-omics analysis of morbid obesity using a patented unsupervised machine learning platform: genomic, biochemical, and glycan insights. Int J Mol Sci. 2026;27(3):1551.', doi: '10.3390/ijms27031551' },
        { ref: 'Bulić L, Brlek P, Hrvatin N, Brenner E, Škaro V, Projić P, et al. AI-driven advances in precision oncology: toward optimizing cancer diagnostics and personalized treatment. AI. 2026;7(1):11.', doi: '10.3390/ai7010011' },
        { ref: 'Primorac D, Südhof TC. Artificial intelligence in medicine: from molecular data analysis to clinical decision-making. Croat Med J. 2026;67(3):135-143.', doi: '10.3325/cmj.2026.67.135' },
      ] },
      { year: 2025, items: [
        { ref: 'Brlek P, Škaro V, Hrvatin N, et al. Advances in precision oncology: from molecular profiling to regulatory-approved targeted therapies. Cancers (Basel). 2025;17(21):3500.', doi: '10.3390/cancers17213500' },
        { ref: 'Brlek P, Bulić L, Shah N, Shah P, Primorac D. In silico validation of OncoOrigin: an integrative AI tool for primary cancer site prediction with graphical user interface to facilitate clinical application. Int J Mol Sci. 2025;26(6):2568.', doi: '10.3390/ijms26062568' },
        { ref: 'Brlek P, Bulić L, Mršić L, et al. Exploring the pharmacogenomic map of Croatia: PGx clustering of 522-patient cohort based on UMAP + HDBSCAN algorithm. Int J Mol Sci. 2025;26(2):589.', doi: '10.3390/ijms26020589' },
      ] },
      { year: 2024, items: [
        { ref: 'Brlek P, Bulić L, Bračić M, et al. Implementing whole genome sequencing (WGS) in clinical practice: advantages, challenges, and future perspectives. Cells. 2024;13(6):504.', doi: '10.3390/cells13060504' },
        { ref: 'Shah N, Brlek P, Bulić L, et al. Genomic sequencing for newborn screening: current perspectives and challenges. Croat Med J. 2024;65(3):261-267.', doi: '10.3325/cmj.2024.65.261' },
        { ref: 'Sedlić F, Sertić J, Markotić A, et al. The Applied Genomics Development Strategy by the Croatian Academy of Sciences and Arts paves the way for the future development of applied genomics in Croatia. Croat Med J. 2024;65(3):297-302.', doi: '10.3325/cmj.2024.65.297' },
        { ref: 'Primorac D, Ciechanover A. Personalized medicine: the future is here. Croat Med J. 2024;65(3):169-173.', doi: '10.3325/cmj.2024.65.169' },
        { ref: 'McCrary JM, Van Valckenborgh E, Poirel HA, et al. Genetic counselling legislation and practice in cancer in EU Member States. Eur J Public Health. 2024;34(4):666-675.', doi: '10.1093/eurpub/ckae093' },
      ] },
      { year: 2023, items: [
        { ref: 'Matišić V, Brlek P, Bulić L, Molnar V, Dasović M, Primorac D. Population pharmacogenomics in Croatia: evaluating the PGx allele frequency and the impact of treatment efficiency. Int J Mol Sci. 2023;24(17):13498.', doi: '10.3390/ijms241713498' },
      ] },
      { year: 2022, items: [
        { ref: 'Matišić V, Brlek P, Molnar V, et al. Experience with comprehensive pharmacogenomic multi-gene panel in clinical practice: a retrospective single-center study. Croat Med J. 2022;63(3):257-264.', doi: '10.3325/cmj.2022.63.257' },
      ] },
    ],
  },
  {
    key: 'books',
    label: { en: 'Books', hr: 'Knjige' },
    years: [
      { year: 2026, items: [
        { ref: 'Primorac D, editor. Medicinska genetika u kliničkoj praksi, prva knjiga [Medical genetics in clinical practice, book 1]. Medicinska naklada; 2026.' },
        { ref: 'Primorac D, editor. Medicinska genetika u kliničkoj praksi, druga knjiga [Medical genetics in clinical practice, book 2]. Medicinska naklada; 2026.' },
      ] },
      { year: 2025, items: [
        { ref: 'Topić E, Primorac D, Janković S, Štefanović M, Nikolac Gabaj N, Bach Rojecky L, editors. Medicinska biokemija i laboratorijska medicina u kliničkoj praksi [Medical biochemistry and laboratory medicine in clinical practice]. 3rd ed. Medicinska naklada; 2025.' },
      ] },
      { year: 2024, items: [
        { ref: 'Primorac D, Höppner W, Bach-Rojecky L, editors. Pharmacogenomics in clinical practice. Springer; 2024.', doi: '10.1007/978-3-031-45903-0' },
      ] },
    ],
  },
];
