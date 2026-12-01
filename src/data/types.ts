export type Block =
  | { type: 'sand'; label?: string; title?: string; html: string }
  | { type: 'quote'; label?: string; title?: string; html: string }
  | { type: 'table'; label?: string; title?: string; head: string[]; rows: (string | number)[][]; note?: string; numCols?: number[] }
  | { type: 'figure'; src: string; alt: string; caption?: string; dark?: boolean }
  | { type: 'colon'; label: string; caption: string; stages: string[]; mutations: string[]; arrow: string }
  | { type: 'inheritance'; ar: InheritanceCopy; xl: InheritanceCopy }
  | { type: 'mtgenome'; label: string; center: string; legend: string[]; note: string }
  | { type: 'concept'; label: string; title: string; html: string }
  | { type: 'steps'; label: string; items: { title: string; text: string }[] }
  | { type: 'panels3'; label: string; title: string; total: string; totalLabel: string; items: { count: string; unit: string; name: string; sub: string; desc: string; slug: string }[] };

export interface InheritanceCopy {
  label: string;
  father: string;
  mother: string;
  children: string[];
  note: string;
}

export interface PanelGroup { name: string; genes: string }

export interface Panel {
  count: string;
  countLabel: string;
  count2?: string;
  count2Label?: string;
  heading?: string;
  groups?: PanelGroup[];
  chips?: string[];
  chipGroups?: { name: string; chips: string[] }[];
  note?: string;
}

export interface ServiceCopy {
  title: string;
  short: string;
  kicker: string;
  tag?: string;
  lead: string;
  introLabel: string;
  intro: string;
  significance: string;
  when: string[];
  whenCols?: boolean;
  aside?: { label: string; html: string };
  panel?: Panel;
  blocks?: Block[];
  afterPanel?: Block[];
  heroImg?: { src: string; alt: string };
}

export interface Service {
  slug: string;
  area: 'proactive' | 'diagnostic' | 'reproductive' | 'oncology';
  related: string[];
  en: ServiceCopy;
  hr: ServiceCopy;
}
