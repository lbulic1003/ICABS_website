export interface ProjectCopy {
  title: string;
  kicker: string;
  lead: string;
  short: string;
  background: string;
  approachLabel: string;
  approachTitle: string;
  approach: { title: string; text: string }[];
  innovation: string;
  goalLabel: string;
  goal: string;
  partnersLabel: string;
  leadLabel: string;
  partners: { name: string; url: string }[];
  fundingLabel: string;
  funding: [string, string][];
  acknowledgement: string;
  linksLabel: string;
  links: { label: string; url: string }[];
  status: string;
  euLine: string;
}

export interface Project {
  slug: string;
  acronym: string;
  logo?: string;
  en: ProjectCopy;
  hr: ProjectCopy;
}

export const projects: Project[] = [
  {
    slug: 'aclomics',
    acronym: 'aclomics',
    logo: '/img/project-aclomics.webp',
    en: {
      title: 'Biochemical and Genetic Pathways to Anterior Cruciate Ligament Injuries',
      kicker: 'Research project · Sports medicine and multi-omics',
      lead: 'Predicting ACL injuries before they happen: a multidisciplinary project developing a clinical-molecular algorithm that predicts an individual’s susceptibility to anterior cruciate ligament (ACL) injury, so that prevention can come before treatment.',
      short: 'Clinical, biomechanical, biomarker, glycomic and whole genome data combined into a model that predicts ACL injury risk.',
      background:
        '<p>ACL injuries are among the most frequent and challenging conditions in sports medicine, often resulting in long recovery periods and a considerable risk of reinjury. Despite their prevalence, current clinical approaches remain largely reactive, focusing on treatment rather than prevention.</p><p>A key limitation has been the insufficient understanding of the underlying biological mechanisms, particularly the interplay between genetic predisposition, biochemical processes and biomechanical factors. This project addresses that challenge with a comprehensive multi-omics research strategy.</p>',
      approachLabel: 'Approach',
      approachTitle: 'Four layers of data, one model',
      approach: [
        { title: 'Clinical and biomechanical testing', text: 'Detailed clinical assessments with functional and biomechanical evaluations of each participant.' },
        { title: 'Biochemical biomarkers', text: 'Analysis of blood and urine samples, focused on biomarkers of collagen metabolism and tissue remodeling, key processes in ligament strength and resilience.' },
        { title: 'Glycomics', text: 'Glycan analysis, which captures both genetic and environmental influences on biological systems.' },
        { title: 'Whole genome sequencing', text: 'Genomic profiling with next-generation sequencing to identify genetic variants associated with connective tissue properties and susceptibility to injury.' },
      ],
      innovation:
        'Integrating glycan analysis is a particularly innovative aspect of the project. This multi-layered approach shows how intrinsic and extrinsic factors interact in the development of ACL injuries, moving beyond traditional single-factor models.',
      goalLabel: 'Goal',
      goal:
        '<p>The ultimate goal is to develop and validate a predictive clinical-molecular algorithm that can be applied in real-world settings. Such a tool would enable early identification of individuals at increased risk of ACL injury, allowing targeted preventive strategies, personalized training adaptations and better long-term outcomes for both professional and recreational athletes.</p><p>Beyond its clinical use, the project shows the value of integrating multi-omics data into predictive models of disease and injury, and moves musculoskeletal health toward an approach in which prevention, rather than treatment, is the central focus.</p>',
      partnersLabel: 'Project partners',
      leadLabel: 'Lead partner',
      partners: [
        { name: 'St. Catherine Specialty Hospital', url: 'https://www.svkatarina.hr/' },
        { name: 'International Center for Applied Biological Research (ICABS)', url: 'https://icabs.eu/' },
        { name: 'Genos', url: 'https://genos.hr/' },
        { name: 'University of Zagreb Faculty of Kinesiology', url: 'https://www.kif.unizg.hr/' },
      ],
      fundingLabel: 'Funding',
      funding: [
        ['Program', 'National Recovery and Resilience Plan (NRRP) 2021–2026'],
        ['Grant', 'Targeted Scientific Research'],
        ['Competent body', 'Ministry of Science, Education and Youth of the Republic of Croatia'],
        ['Total value of project', 'EUR 816,668.79'],
        ['Financing from project applicant', 'EUR 101,600.35'],
        ['Project period', 'December 17, 2023 – July 31, 2026'],
      ],
      acknowledgement:
        'The project is funded through the “Targeted Scientific Research” call issued by the Ministry of Science, Education and Youth of the Republic of Croatia under the National Recovery and Resilience Plan (NRRP).',
      linksLabel: 'More about the project',
      links: [
        { label: 'Project website', url: 'https://aclomics.wordpress.com/' },
        { label: 'Project conference program (PDF)', url: 'https://aclomics.wordpress.com/wp-content/uploads/2026/06/program-biochemical-and-genetic-pathways.pdf' },
      ],
      status: '2023–2026',
      euLine: 'Funded by the European Union',
    },
    hr: {
      title: 'Biokemijski i genetički putovi ozljeda prednje ukrižene sveze',
      kicker: 'Istraživački projekt · Sportska medicina i multiomika',
      lead: 'Predviđanje ozljeda prednje ukrižene sveze prije nego što se dogode: multidisciplinarni projekt u kojem se razvija kliničko-molekularni algoritam za predviđanje individualne sklonosti ozljedi prednje ukrižene sveze (engl. anterior cruciate ligament, ACL), kako bi prevencija došla prije liječenja.',
      short: 'Klinički, biomehanički, biokemijski, glikomski i genomski podatci objedinjeni u model koji predviđa rizik od ozljede prednje ukrižene sveze.',
      background:
        '<p>Ozljede prednje ukrižene sveze među najčešćim su i najzahtjevnijim stanjima u sportskoj medicini, a često dovode do dugog oporavka i znatnog rizika od ponovne ozljede. Unatoč njihovoj učestalosti, današnji su klinički pristupi uglavnom reaktivni i usmjereni na liječenje, a ne na prevenciju.</p><p>Ključno ograničenje dosad je bilo nedovoljno razumijevanje bioloških mehanizama u podlozi tih ozljeda, osobito međudjelovanja genetičke predispozicije, biokemijskih procesa i biomehaničkih čimbenika. Projekt se tim izazovom bavi sveobuhvatnom multiomičkom istraživačkom strategijom.</p>',
      approachLabel: 'Pristup',
      approachTitle: 'Četiri razine podataka, jedan model',
      approach: [
        { title: 'Kliničko i biomehaničko testiranje', text: 'Detaljna klinička procjena uz funkcionalna i biomehanička ispitivanja svakog sudionika.' },
        { title: 'Biokemijski biljezi', text: 'Analiza uzoraka krvi i urina usmjerena na biljege metabolizma kolagena i pregradnje tkiva, ključnih procesa za čvrstoću i otpornost sveza.' },
        { title: 'Glikomika', text: 'Analiza glikana, koja obuhvaća i genetičke i okolišne utjecaje na biološke sustave.' },
        { title: 'Sekvenciranje cijelog genoma', text: 'Genomsko profiliranje sekvenciranjem sljedeće generacije radi identifikacije genetičkih varijanti povezanih sa svojstvima vezivnog tkiva i sklonošću ozljedi.' },
      ],
      innovation:
        'Uključivanje analize glikana osobito je inovativan dio projekta. Takav višeslojni pristup pokazuje kako unutarnji i vanjski čimbenici zajedno djeluju u nastanku ozljeda prednje ukrižene sveze, nadilazeći tradicionalne modele koji se oslanjaju na jedan čimbenik.',
      goalLabel: 'Cilj',
      goal:
        '<p>Krajnji je cilj razviti i validirati prediktivni kliničko-molekularni algoritam primjenjiv u stvarnoj kliničkoj praksi. Takav bi alat omogućio rano prepoznavanje osoba s povećanim rizikom od ozljede prednje ukrižene sveze, a time i ciljane preventivne mjere, individualno prilagođen trening te bolje dugoročne ishode za profesionalne i rekreativne sportaše.</p><p>Osim kliničke primjene, projekt pokazuje vrijednost objedinjavanja multiomičkih podataka u prediktivne modele bolesti i ozljeda te usmjerava skrb o mišićno-koštanom sustavu prema pristupu u kojem je prevencija, a ne liječenje, u središtu.</p>',
      partnersLabel: 'Partneri na projektu',
      leadLabel: 'Nositelj projekta',
      partners: [
        { name: 'Specijalna bolnica Sv. Katarina', url: 'https://www.svkatarina.hr/' },
        { name: 'Međunarodni centar primijenjenih bioloških istraživanja (ICABS)', url: 'https://icabs.eu/hr/' },
        { name: 'Genos', url: 'https://genos.hr/' },
        { name: 'Kineziološki fakultet Sveučilišta u Zagrebu', url: 'https://www.kif.unizg.hr/' },
      ],
      fundingLabel: 'Financiranje',
      funding: [
        ['Program', 'Nacionalni plan oporavka i otpornosti (NPOO) 2021. – 2026.'],
        ['Natječaj', 'Ciljana znanstvena istraživanja'],
        ['Nadležno tijelo', 'Ministarstvo znanosti, obrazovanja i mladih Republike Hrvatske'],
        ['Ukupna vrijednost projekta', '816.668,79 EUR'],
        ['Financiranje prijavitelja projekta', '101.600,35 EUR'],
        ['Razdoblje provedbe', '17. 12. 2023. – 31. 7. 2026.'],
      ],
      acknowledgement:
        'Projekt se financira u okviru natječaja „Ciljana znanstvena istraživanja” Ministarstva znanosti, obrazovanja i mladih Republike Hrvatske, iz Nacionalnog plana oporavka i otpornosti (NPOO).',
      linksLabel: 'Više o projektu',
      links: [
        { label: 'Mrežne stranice projekta (na engleskom)', url: 'https://aclomics.wordpress.com/' },
        { label: 'Program projektne konferencije (PDF, na engleskom)', url: 'https://aclomics.wordpress.com/wp-content/uploads/2026/06/program-biochemical-and-genetic-pathways.pdf' },
      ],
      status: '2023. – 2026.',
      euLine: 'Financira Europska unija',
    },
  },
];
