export type Lang = 'en' | 'hr';

export const contact = {
  address: 'Ul. kneza Branimira 71E',
  city: '10000 Zagreb',
  phoneDisplay: '+385 1 3300 533',
  // The phone link intentionally dials the St. Catherine Specialty Hospital genetics clinic.
  phoneHref: 'tel:+38512867400',
  email: 'info@icabs.eu',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Ulica+kneza+Branimira+71E%2C+10000+Zagreb%2C+Croatia',
};

export const ui = {
  en: {
    orgName: 'International Center for Applied Biological Research',
    siteTitle: 'ICABS · International Center for Applied Biological Research',
    tagline: 'Genetic testing in clinical practice',
    skip: 'Skip to content',
    menu: 'Menu',
    nav: {
      home: 'Home',
      approach: 'Our Approach',
      services: 'Services',
      cases: 'Case Stories',
      research: 'Research',
      news: 'News',
      projects: 'Research projects',
      publications: 'Publications',
      howTo: 'How to Get Tested',
      contact: 'Contact',
    },
    cta: 'How to get tested',
    langName: 'Hrvatski',
    langShort: 'HR',
    footer: {
      contact: 'Contact',
      hours: 'Monday to Friday, 8:00 to 16:00',
      explore: 'Explore',
      areas: 'Service areas',
      disclaimer:
        'Genetic test results should always be interpreted in the context of the clinical picture by an experienced physician or a specialist in medical genetics. This website provides general information and does not replace a medical consultation.',
      privacy: 'Privacy',
      rights: 'All rights reserved.',
    },
    labels: {
      whenToTest: 'When to get tested',
      significance: 'Significance and results',
      virtualPanel: 'Virtual panel',
      keyGenes: 'Some of the most important genes in this panel:',
      goodToKnow: 'Good to know',
      keyConcept: 'Key concept',
      related: 'Related tests',
      genes: 'genes',
      readMore: 'Learn more',
      backToServices: 'All services',
      caseStory: 'Case story',
      allCases: 'All case stories',
      area: 'Area',
    },
  },
  hr: {
    orgName: 'Međunarodni centar primijenjenih bioloških istraživanja',
    siteTitle: 'ICABS · Međunarodni centar primijenjenih bioloških istraživanja',
    tagline: 'Genetičko testiranje u kliničkoj praksi',
    skip: 'Preskoči na sadržaj',
    menu: 'Izbornik',
    nav: {
      home: 'Početna',
      approach: 'Naš pristup',
      services: 'Usluge',
      cases: 'Prikazi slučajeva',
      research: 'Istraživanja',
      news: 'Novosti',
      projects: 'Istraživački projekti',
      publications: 'Publikacije',
      howTo: 'Kako se testirati',
      contact: 'Kontakt',
    },
    cta: 'Kako se testirati',
    langName: 'English',
    langShort: 'EN',
    footer: {
      contact: 'Kontakt',
      hours: 'Od ponedjeljka do petka, 8:00 – 16:00',
      explore: 'Istražite',
      areas: 'Područja testiranja',
      disclaimer:
        'Rezultate genetičkih testova uvijek treba tumačiti u kontekstu kliničke slike, a tumači ih iskusan liječnik ili specijalist medicinske genetike. Ove mrežne stranice pružaju opće informacije i ne zamjenjuju liječnički pregled.',
      privacy: 'Privatnost',
      rights: 'Sva prava pridržana.',
    },
    labels: {
      whenToTest: 'Kada učiniti testiranje',
      significance: 'Važnost i rezultati testa',
      virtualPanel: 'Virtualni panel',
      keyGenes: 'Neki od najznačajnijih gena ovog panela:',
      goodToKnow: 'Dobro je znati',
      keyConcept: 'Ključni pojam',
      related: 'Povezani testovi',
      genes: 'gena',
      readMore: 'Saznajte više',
      backToServices: 'Sve usluge',
      caseStory: 'Prikaz slučaja',
      allCases: 'Svi prikazi slučajeva',
      area: 'Područje',
    },
  },
} as const;

/** Build a localized path. EN lives at the root, HR under /hr/. */
export function href(lang: Lang, path: string): string {
  const clean = path === '/' ? '/' : `/${path.replace(/^\/|\/$/g, '')}/`;
  return lang === 'en' ? clean : clean === '/' ? '/hr/' : `/hr${clean}`;
}

/** The same page in the other language. */
export function switchPath(lang: Lang, pathname: string): string {
  if (lang === 'en') return pathname === '/' ? '/hr/' : `/hr${pathname}`;
  const stripped = pathname.replace(/^\/hr/, '');
  return stripped === '' ? '/' : stripped;
}

type NavKey = 'approach' | 'services' | 'cases' | 'research' | 'news' | 'howTo' | 'contact' | 'projects' | 'publications';
export interface NavItem { key: NavKey; path: string; children?: NavItem[] }

export const navItems: NavItem[] = [
  { key: 'approach', path: 'our-approach' },
  { key: 'services', path: 'services' },
  { key: 'cases', path: 'case-stories' },
  {
    key: 'research',
    path: 'research',
    children: [
      { key: 'projects', path: 'research/projects' },
      { key: 'publications', path: 'research/publications' },
    ],
  },
  { key: 'news', path: 'news' },
  { key: 'howTo', path: 'how-to-get-tested' },
  { key: 'contact', path: 'contact' },
];
