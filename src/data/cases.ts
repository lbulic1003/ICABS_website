export interface CaseCopy {
  title: string;
  short: string;
  kicker: string;
  lead: string;
  body: string;
  quote?: { text: string; who: string };
  sections?: { label: string; title?: string; html: string; style?: 'sand' | 'navy' | 'plain' }[];
  stats?: { v: string; text: string }[];
  figure?: { src: string; alt: string; label: string; title: string; html: string };
  source: string;
}

export interface CaseStory {
  slug: string;
  num: number;
  services: string[];
  en: CaseCopy;
  hr: CaseCopy;
}

export const cases: CaseStory[] = [
  {
    slug: 'brugada-syndrome',
    num: 1,
    services: ['sudden-cardiac-death', 'family-testing'],
    en: {
      title: 'Before the first symptom',
      short: 'Genetic testing found Brugada syndrome in a man without any symptoms, and changed what his family knows about its own risk.',
      kicker: 'Diagnostic testing · Case story 1 · Brugada syndrome',
      lead: 'A published case from St. Catherine Specialty Hospital: genetic testing found Brugada syndrome in a man without any symptoms, and changed what his family knows about its own risk.',
      body:
        "<p>A 36-year-old man with no heart symptoms sought help because sudden deaths kept recurring in his family. His father had died suddenly at 36, his grandmother had died suddenly and unexpectedly, his father's brother had died after a cardiac arrest, and a second cousin collapsed and died at 22 while playing basketball. For years, regular cardiology checkups, including a drug provocation test with ajmaline, had not revealed the cause.</p><p>Genetic testing of 294 heart-related genes identified a pathogenic variant in the <span class=\"gene\">SCN5A</span> gene, the gene most often responsible for Brugada syndrome, an inherited disorder of the heart's electrical activity. Guided by this result, an electrocardiogram with modified lead positions confirmed the Brugada pattern. A cousin who had survived a cardiac arrest at 37 carries the same variant, as does his younger daughter.</p><p>Given the heavy family burden, his cardiologists fitted him with an implantable cardioverter-defibrillator (ICD) in 2022, a small device that can stop a malignant arrhythmia with an electrical impulse and save a life.</p>",
      quote: {
        text: 'I was burdened and afraid because of the sudden cardiac deaths in my family and I feel safer with implantable ICD now. Finally, I can lead a normal life.',
        who: 'The patient, who continues to play soccer and basketball and to train regularly',
      },
      sections: [
        {
          label: 'Variant',
          html: '<p><span class="gene">SCN5A</span> c.4222G&gt;A (p.Gly1408Arg). Published and anonymized.</p>',
          style: 'plain',
        },
      ],
      source: 'Brlek P, Pavelić ES, Mešić J, Vrdoljak K, Skelin A, Manola Š, et al. Case report: state-of-the-art risk-modifying treatment of sudden cardiac death in an asymptomatic patient with a mutation in the SCN5A gene and a review of the literature. Front Cardiovasc Med. 2023;10:1193878.',
    },
    hr: {
      title: 'Prije prvog simptoma',
      short: 'Genetičko testiranje otkrilo je Brugadin sindrom u muškarca bez ikakvih simptoma i promijenilo ono što njegova obitelj zna o vlastitom riziku.',
      kicker: 'Dijagnostičko testiranje · Prikaz slučaja 1 · Brugadin sindrom',
      lead: 'Objavljeni slučaj iz Specijalne bolnice Sv. Katarina: genetičko testiranje otkrilo je Brugadin sindrom u muškarca bez ikakvih simptoma i promijenilo ono što njegova obitelj zna o vlastitom riziku.',
      body:
        '<p>Muškarac u dobi od 36 godina, bez srčanih tegoba, zatražio je pomoć jer su se u njegovoj obitelji ponavljale iznenadne smrti. Otac mu je iznenada umro u 36. godini, baka je umrla iznenada i neočekivano, očev brat umro je nakon srčanog zastoja, a rođak u drugom koljenu srušio se i umro u 22. godini igrajući košarku. Godinama redoviti kardiološki pregledi, uključujući farmakološki provokacijski test (ajmalinom), nisu otkrili uzrok.</p><p>Genetičko testiranje 294 gena povezana sa srčanim bolestima otkrilo je patogenu varijantu u genu <span class="gene">SCN5A</span>, koji je najčešće odgovoran za Brugadin sindrom, nasljedni poremećaj električne aktivnosti srca. Vođen tim nalazom, elektrokardiogram s izmijenjenim položajem odvoda potvrdio je Brugadin uzorak. Bratić koji je u 37. godini preživio srčani zastoj nosi istu varijantu, kao i njegova mlađa kći.</p><p>S obzirom na veliko obiteljsko opterećenje, kardiolozi su mu 2022. godine ugradili kardioverter-defibrilator (ICD), mali uređaj koji električnim impulsom može zaustaviti malignu aritmiju i spasiti život.</p>',
      quote: {
        text: 'Bio sam opterećen i uplašen zbog iznenadnih srčanih smrti u obitelji, a s ugrađenim ICD-om sada se osjećam sigurnije. Napokon mogu živjeti normalnim životom.',
        who: 'Pacijent, koji i dalje igra nogomet i košarku te redovito trenira',
      },
      sections: [
        {
          label: 'Varijanta',
          html: '<p><span class="gene">SCN5A</span> c.4222G&gt;A (p.Gly1408Arg). Objavljeno i anonimizirano.</p>',
          style: 'plain',
        },
      ],
      source: 'Brlek P, Pavelić ES, Mešić J, Vrdoljak K, Skelin A, Manola Š, i sur. Case report: state-of-the-art risk-modifying treatment of sudden cardiac death in an asymptomatic patient with a mutation in the SCN5A gene and a review of the literature. Front Cardiovasc Med. 2023;10:1193878.',
    },
  },
  {
    slug: 'sudden-death-in-sport',
    num: 2,
    services: ['sudden-cardiac-death', 'family-testing'],
    en: {
      title: 'Unrecognized warning signs and the importance of molecular autopsy',
      short: 'Not every story ends with an answer. This one shows why warning signs matter, and why families should ask for genetic testing early.',
      kicker: 'Diagnostic testing · Case story 2 · Sudden death in sport',
      lead: 'Not every story ends with an answer. This one shows why warning signs matter, and why families should ask for genetic testing early.',
      body:
        "<p class=\"label\">A young professional soccer player</p><p>A 23-year-old professional soccer player lost consciousness three times in two years. Each time, a complete cardiac workup was normal and he returned to play. He died suddenly on the field; a relative had died the same way at 19. No sample was preserved after his death, so the cause could not be confirmed genetically. Testing of relatives across four generations found only variants of uncertain significance, and the family's risk could not be fully clarified.</p><p>After an unexplained sudden death, a blood or tissue sample should be preserved for genetic testing (molecular autopsy), because the answer can enable timely prevention of similar outcomes in living relatives.</p>",
      sections: [
        {
          label: 'Warning signs that deserve cardiologic and genetic evaluation',
          html: '<ul class="squares two"><li>Fainting during exercise, strong emotion or after a sudden loud noise</li><li>Sudden, unexplained death of a relative at a young age</li><li>Unexplained loss of control of a vehicle, or drowning, in a young relative</li><li>Palpitations, chest pain or breathlessness during exercise</li></ul>',
          style: 'plain',
        },
        {
          label: 'Key concept',
          title: 'What is a molecular autopsy?',
          html: '<p>When a young person dies suddenly and the conventional autopsy does not show a clear cause, genetic testing of DNA preserved from blood or tissue can reveal an inherited heart condition. A positive result allows close relatives to be tested in a targeted way and, if needed, preventive measures to be taken before any symptoms appear.</p>',
          style: 'navy',
        },
        {
          label: 'What early recognition makes possible',
          html: '<ol class="big-numbers"><li>Diagnosis before the first event, even when the heart looks normal on routine tests</li><li>Personalized prevention through an implantable cardioverter-defibrillator (ICD) when indicated, avoidance of medicines that can trigger arrhythmia, prompt treatment of fever in Brugada syndrome and tailored advice on sports</li><li>Testing of relatives, each of whom may have up to a 50% chance of carrying the same variant</li><li>Informed family planning and a normal, active life</li></ol>',
          style: 'sand',
        },
      ],
      source: 'Primorac D, Odak L, Perić V, Ćatić J, Šikić J, Radeljić V, et al. Sudden cardiac death: a new insight into potentially fatal genetic markers. Front Med (Lausanne). 2021;8:647412. Published and anonymized.',
    },
    hr: {
      title: 'Neprepoznati znakovi upozorenja i važnost molekularne obdukcije',
      short: 'Ne završava svaka priča odgovorom. Ova pokazuje zašto su znakovi upozorenja važni i zašto bi obitelji trebale rano zatražiti genetičko testiranje.',
      kicker: 'Dijagnostičko testiranje · Prikaz slučaja 2 · Iznenadna smrt u sportu',
      lead: 'Ne završava svaka priča odgovorom. Ova pokazuje zašto su znakovi upozorenja važni i zašto bi obitelji trebale rano zatražiti genetičko testiranje.',
      body:
        '<p class="label">Mladi profesionalni nogometaš</p><p>Profesionalni nogometaš u dobi od 23 godine tri je puta u dvije godine izgubio svijest. Svaki je put cjelovita kardiološka obrada bila uredna i vratio se igri. Umro je iznenada na nogometnom terenu; jedan je rođak umro na isti način u 19. godini. Nakon smrti nije sačuvan nijedan uzorak, pa uzrok nije bilo moguće genetički potvrditi. Testiranje članova obitelji kroz četiri generacije otkrilo je samo varijante nejasnog značenja, a rizik u obitelji nije bilo moguće u potpunosti razjasniti.</p><p>Nakon neobjašnjene iznenadne smrti treba sačuvati uzorak krvi ili tkiva za genetičko testiranje (molekularna obdukcija), jer odgovor može omogućiti pravovremenu prevenciju sličnih ishoda kod živih članova obitelji.</p>',
      sections: [
        {
          label: 'Znakovi upozorenja koji zahtijevaju kardiološku i genetičku procjenu',
          html: '<ul class="squares two"><li>Gubitak svijesti tijekom napora, jakih emocija ili nakon iznenadnog glasnog zvuka</li><li>Iznenadna, neobjašnjena smrt člana obitelji u mladoj dobi</li><li>Neobjašnjen gubitak kontrole nad vozilom ili utapanje mladog člana obitelji</li><li>Lupanje srca, bol u prsima ili nedostatak zraka tijekom napora</li></ul>',
          style: 'plain',
        },
        {
          label: 'Ključni pojam',
          title: 'Što je molekularna obdukcija?',
          html: '<p>Kada mlada osoba iznenada umre, a klasična obdukcija ne pokaže jasan uzrok, genetičko testiranje DNA sačuvane iz krvi ili tkiva može otkriti nasljednu bolest srca. Pozitivan nalaz omogućuje ciljano testiranje bliskih srodnika i, ako je potrebno, preventivno djelovanje prije pojave bilo kakvih simptoma.</p>',
          style: 'navy',
        },
        {
          label: 'Što omogućuje rano prepoznavanje',
          html: '<ol class="big-numbers"><li>Dijagnozu prije prvog događaja, čak i kada srce na rutinskim pretragama izgleda uredno</li><li>Personaliziranu prevenciju ugradnjom kardioverter-defibrilatora (ICD) kada je indiciran, izbjegavanjem lijekova koji mogu potaknuti aritmiju, brzim liječenjem vrućice kod Brugadina sindroma i prilagođenim savjetima o sportu</li><li>Testiranje članova obitelji, od kojih svaki može imati do 50 % vjerojatnosti da nosi istu varijantu</li><li>Informirano planiranje obitelji te normalan, aktivan život</li></ol>',
          style: 'sand',
        },
      ],
      source: 'Primorac D, Odak L, Perić V, Ćatić J, Šikić J, Radeljić V, i sur. Sudden cardiac death: a new insight into potentially fatal genetic markers. Front Med (Lausanne). 2021;8:647412. Objavljeno i anonimizirano.',
    },
  },
  {
    slug: 'ovarian-cancer',
    num: 3,
    services: ['liquid-biopsy', 'tumor-tissue-sequencing', 'hereditary-cancer'],
    en: {
      title: 'From blood to targeted therapy',
      short: 'A liquid biopsy found a BRCA1 change and opened the way to targeted treatment.',
      kicker: 'Precision oncology · Case story 3 · Ovarian cancer',
      lead: 'A liquid biopsy found a BRCA1 change and opened the way to targeted treatment.',
      body:
        '<p>The patient sought genetic counseling just as she was diagnosed with advanced, metastatic ovarian adenocarcinoma. Tumor tissue was not available for molecular analysis, so a liquid biopsy was performed: an analysis of circulating tumor DNA (ctDNA) from a blood sample, to find in time the genetic changes that could guide treatment, prognosis and follow-up.</p><p>Profiling revealed a deletion in exon 10 of the <span class="gene">BRCA1</span> gene, which causes loss of BRCA1 protein function and impairs the ability of tumor cells to repair damaged DNA. This is clinically very important: according to the U.S. Food and Drug Administration (FDA) and the European Medicines Agency (EMA), patients with somatic or germline (inherited) <span class="gene">BRCA1</span> or <span class="gene">BRCA2</span> changes are candidates for targeted therapy with poly(ADP-ribose) polymerase (PARP) inhibitors.</p>',
      quote: {
        text: 'I am truly satisfied with the team of genetic testing experts at St. Catherine, and special praise goes to Dr. Brlek, who was there for me throughout my treatment. A year and a half after testing, targeted therapy has helped my treatment, the disease has fully receded, and I currently feel truly wonderful.',
        who: 'The patient, a year and a half after testing',
      },
      stats: [
        { v: '206,000+', text: 'women worldwide died of ovarian cancer in 2022, the leading cause of death among gynecological cancers in developed countries' },
        { v: '>50%', text: 'of ovarian cancers are discovered only at an advanced, metastatic stage' },
        { v: '>45%', text: 'lifetime risk of ovarian cancer with a pathogenic BRCA1 variant (over 20% with BRCA2), compared with 1.1% in the general population' },
      ],
      figure: {
        src: '/img/parp-en.webp',
        alt: 'Diagram of synthetic lethality: normal cells with one active BRCA1/2 allele survive PARP inhibition, while tumor cells with both copies inactivated die',
        label: 'How PARP inhibitors work',
        title: 'Synthetic lethality in hereditary breast and ovarian cancer',
        html: '<p>Shown here in breast tissue; the same mechanism applies to BRCA-associated ovarian cancer, as in the patient above. Both belong to hereditary breast and ovarian cancer (HBOC) syndrome.</p><p>Normal cells keep one working BRCA copy and repair double-strand breaks by homologous recombination. Tumor cells have lost both, so blocking PARP leaves them unable to repair DNA.</p><p>Tablets: olaparib, niraparib and rucaparib in ovarian cancer (maintenance after response to platinum chemotherapy); olaparib and talazoparib in BRCA-associated breast cancer; also pancreatic and prostate cancer.</p>',
      },
      source: 'Patient details anonymized. Statistics: World Cancer Research Fund International, ovarian cancer statistics.',
    },
    hr: {
      title: 'Od krvi do ciljane terapije',
      short: 'Tekuća biopsija otkrila je promjenu u genu BRCA1 i otvorila put ciljanom liječenju.',
      kicker: 'Precizna onkologija · Prikaz slučaja 3 · Rak jajnika',
      lead: 'Tekuća biopsija otkrila je promjenu u genu BRCA1 i otvorila put ciljanom liječenju.',
      body:
        '<p>Pacijentica je zatražila genetičko savjetovanje upravo kada joj je dijagnosticiran uznapredovali, metastatski adenokarcinom jajnika. Tumorsko tkivo nije bilo dostupno za molekularnu analizu, pa je učinjena tekuća biopsija: analiza cirkulirajuće tumorske DNA (engl. circulating tumor DNA, ctDNA) iz uzorka krvi, kako bi se na vrijeme pronašle genetičke promjene koje mogu usmjeriti liječenje, prognozu i praćenje.</p><p>Profiliranje je otkrilo deleciju u 10. eksonu gena <span class="gene">BRCA1</span>, koja uzrokuje gubitak funkcije proteina BRCA1 i narušava sposobnost tumorskih stanica da poprave oštećenu DNA. To je klinički vrlo važno: prema američkoj Agenciji za hranu i lijekove (engl. Food and Drug Administration, FDA) i Europskoj agenciji za lijekove (engl. European Medicines Agency, EMA), bolesnice sa somatskim ili germinativnim (nasljednim) promjenama u genu <span class="gene">BRCA1</span> ili <span class="gene">BRCA2</span> kandidatkinje su za ciljanu terapiju inhibitorima poli(ADP-riboza)-polimeraze (engl. poly(ADP-ribose) polymerase, PARP).</p>',
      quote: {
        text: 'Zaista sam zadovoljna s timom stručnjaka za genetsko testiranje u Sv. Katarini, a posebne pohvale idu dr. Brleku, koji mi je bio na raspolaganju svo vrijeme dok je trajalo liječenje. Godinu i pol dana nakon testiranja, ciljana terapija je pomogla u mom liječenju, bolest se potpuno povukla te se trenutno osjećam zaista izvrsno.',
        who: 'Pacijentica, godinu i pol dana nakon testiranja',
      },
      stats: [
        { v: '206.000+', text: 'žena u svijetu umrlo je od raka jajnika 2022. godine; to je vodeći uzrok smrti među ginekološkim zloćudnim tumorima u razvijenim zemljama' },
        { v: '>50 %', text: 'karcinoma jajnika otkrije se tek u uznapredovalom, metastatskom stadiju' },
        { v: '>45 %', text: 'doživotni rizik raka jajnika uz patogenu varijantu u genu BRCA1 (iznad 20 % uz BRCA2), u usporedbi s 1,1 % u općoj populaciji' },
      ],
      figure: {
        src: '/img/parp-hr.webp',
        alt: 'Shema sintetske letalnosti: normalne stanice s jednim aktivnim alelom BRCA1/2 preživljavaju inhibiciju PARP-a, a tumorske stanice s obje inaktivirane kopije umiru',
        label: 'Kako djeluju inhibitori PARP-a',
        title: 'Sintetska letalnost kod nasljednog raka dojke i jajnika',
        html: '<p>Ovdje prikazano na tkivu dojke; isti mehanizam vrijedi i za rak jajnika povezan s genima BRCA, kao u opisane pacijentice. Oba pripadaju sindromu nasljednog raka dojke i jajnika (engl. hereditary breast and ovarian cancer, HBOC).</p><p>Normalne stanice zadržavaju jednu funkcionalnu kopiju gena BRCA i popravljaju dvolančane lomove homolognom rekombinacijom. Tumorske stanice izgubile su obje kopije, pa ih blokada PARP-a ostavlja bez mogućnosti popravka DNA.</p><p>Tablete: olaparib, niraparib i rukaparib kod raka jajnika (terapija održavanja nakon odgovora na kemoterapiju platinom); olaparib i talazoparib kod raka dojke povezanog s genima BRCA; također kod raka gušterače i prostate.</p>',
      },
      source: 'Podaci o pacijentici su anonimizirani. Statistika: World Cancer Research Fund International, statistika raka jajnika.',
    },
  },
];
