// News articles, newest first. Text is HTML; both languages share one slug.
export interface NewsCopy { title: string; date: string; lead: string; short: string; body: string; sourceLabel: string }
export interface NewsItem { slug: string; date: string; sourceUrl?: string; en: NewsCopy; hr: NewsCopy }

export const news: NewsItem[] = [
  {
    slug: 'entrepreneur-uk-dragan-primorac',
    date: '2026-12-30',
    sourceUrl: 'https://uk.entrepreneur.com/entrepreneurs/how-dragan-primorac-is-bridging-genetics-medicine-and-the-future-of-human-health',
    en: {
      title: 'Entrepreneur UK profiles Prof. Dragan Primorac and the institutions behind personalized medicine in Croatia',
      date: 'December 30, 2026',
      lead: 'Entrepreneur UK has devoted a feature to Prof. Dragan Primorac, MD, PhD, a pediatrician, geneticist and forensic scientist whose career links laboratory research, clinical care and education. It also shows how much of that work rests on strong institutions, the International Center for Applied Biological Research (ICABS) among them.',
      short: 'A feature on Prof. Primorac’s career in genetics and medicine, and on the work of ICABS, St. Catherine Specialty Hospital, ISABS and UPMC in Croatia.',
      body: `<h2>From the laboratory to the clinic</h2>
<p>Prof. Primorac’s early research took him to the University of Connecticut, where he worked on the genetics of brittle bone disease. He then helped pioneer DNA identification of war victims in Croatia and Bosnia and Herzegovina. Today his bibliography runs to more than 30 books and almost 400 papers and abstracts, and Stanford-developed citation metrics have placed him in the top 2% of scientists for five years running.</p>
<h2>ICABS and St. Catherine: the genome in everyday care</h2>
<p>St. Catherine Specialty Hospital opened in 2011, built on Prof. Primorac’s vision of a global center of personalized medicine. Working with ICABS, the hospital has made whole genome sequencing part of routine practice. Physicians draw on the results to assess inherited disease risk and to choose medicines suited to each patient. Artificial intelligence is the next step, combining multiomics data with imaging, pathology and clinical records to sharpen diagnosis.</p>
<h2>A wider network</h2>
<p>Two more institutions feature prominently:</p>
<ul>
<li><strong>International Society for Applied Biological Sciences (ISABS):</strong> Prof. Primorac co-founded it in 1997. Its biennial conference in Croatia, organized with Mayo Clinic, the American Academy of Forensic Sciences and St. Catherine, has welcomed ten Nobel laureates and more than 7,000 participants.</li>
<li><strong>UPMC in Croatia:</strong> Prof. Primorac helped bring this advanced oncology center to the country in 2025.</li>
</ul>
<p>The goal behind all of this, he says, is that every patient should receive the best possible care “wherever they live.”</p>`,
      sourceLabel: 'Read the original article in Entrepreneur UK',
    },
    hr: {
      title: 'Entrepreneur UK o prof. dr. sc. Draganu Primorcu i ustanovama koje razvijaju personaliziranu medicinu u Hrvatskoj',
      date: '30. prosinca 2026.',
      lead: 'Britansko izdanje časopisa Entrepreneur objavilo je članak o prof. dr. sc. Draganu Primorcu, pedijatru, genetičaru i forenzičaru čiji rad povezuje laboratorijska istraživanja, kliničku praksu i obrazovanje. Članak pokazuje i koliko se taj rad oslanja na snažne ustanove, među kojima je i Međunarodni centar primijenjenih bioloških istraživanja (ICABS).',
      short: 'Članak o radu prof. Primorca u genetici i medicini te o ulozi ICABS-a, Specijalne bolnice Sv. Katarina, ISABS-a i UPMC-a u Hrvatskoj.',
      body: `<h2>Od laboratorija do klinike</h2>
<p>Prof. Primorac na početku je karijere na Sveučilištu u Connecticutu istraživao genetičku podlogu bolesti krhkih kostiju. Potom je bio među pionirima identifikacije ratnih žrtava u Hrvatskoj te Bosni i Hercegovini analizom DNA. Autor je više od 30 knjiga i gotovo 400 znanstvenih radova i sažetaka, a prema metrici citiranosti razvijenoj na Sveučilištu Stanford već je pet godina zaredom među 2 % najutjecajnijih znanstvenika svijeta.</p>
<h2>ICABS i Sv. Katarina: genom u svakodnevnoj skrbi</h2>
<p>Specijalna bolnica Sv. Katarina otvorena je 2011. godine, a nastala je iz vizije prof. Primorca o globalnom centru personalizirane medicine. U suradnji s ICABS-om bolnica je sekvenciranje cijelog genoma uvela u rutinsku kliničku praksu. Nalazi liječnicima pomažu procijeniti rizik za nasljedne bolesti i odabrati lijekove prilagođene pojedinom pacijentu. Sljedeći je korak umjetna inteligencija, koja multiomičke podatke povezuje sa slikovnim pretragama, patološkim nalazima i medicinskom dokumentacijom radi točnije dijagnoze.</p>
<h2>Šira mreža</h2>
<p>U članku se ističu još dvije ustanove:</p>
<ul>
<li><strong>Međunarodno društvo primijenjenih bioloških znanosti (ISABS):</strong> prof. Primorac suosnovao ga je 1997. godine. Konferencija koju ISABS svake dvije godine održava u Hrvatskoj, u suradnji s klinikom Mayo, Američkom akademijom forenzičnih znanosti i Sv. Katarinom, dosad je ugostila deset nobelovaca i više od 7.000 sudionika.</li>
<li><strong>UPMC u Hrvatskoj:</strong> prof. Primorac pomogao je 2025. godine pokrenuti ovaj napredni onkološki centar.</li>
</ul>
<p>Zajednički je cilj, poručuje prof. Primorac, da svaki pacijent dobije najbolju moguću skrb, bez obzira na to gdje živi.</p>`,
      sourceLabel: 'Pročitajte izvorni članak na stranicama Entrepreneur UK (na engleskom)',
    },
  },
];
