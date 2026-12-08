import type { Service } from './types';

export const areas = [
  {
    id: 'proactive',
    num: '01',
    en: { short: 'Proactive & preventive', title: 'Proactive & preventive testing', blurb: 'Know your genetic risk and your response to medicines before a problem appears.' },
    hr: { short: 'Proaktivno i preventivno', title: 'Proaktivno i preventivno testiranje', blurb: 'Upoznajte svoj genetički rizik i odgovor na lijekove prije nego što se pojavi problem.' },
  },
  {
    id: 'diagnostic',
    num: '02',
    en: { short: 'Diagnostic', title: 'Diagnostic testing', blurb: 'Find the genetic cause of symptoms, end the diagnostic odyssey and guide treatment.' },
    hr: { short: 'Dijagnostika', title: 'Dijagnostičko testiranje', blurb: 'Pronađite genetički uzrok simptoma, završite dijagnostičku odiseju i usmjerite liječenje.' },
  },
  {
    id: 'reproductive',
    num: '03',
    en: { short: 'Reproductive & family', title: 'Reproductive & family genetics', blurb: 'Plan a family with knowledge, and protect relatives once a cause is found.' },
    hr: { short: 'Reprodukcija i obitelj', title: 'Reproduktivna i obiteljska genetika', blurb: 'Planirajte obitelj informirano i zaštitite srodnike kada se uzrok pronađe.' },
  },
  {
    id: 'oncology',
    num: '04',
    en: { short: 'Precision oncology', title: 'Precision oncology', blurb: 'Profile a tumor from tissue or blood to match it with targeted therapy.' },
    hr: { short: 'Precizna onkologija', title: 'Precizna onkologija', blurb: 'Profilirajte tumor iz tkiva ili krvi kako bi se odabrala ciljana terapija.' },
  },
] as const;

export const services: Service[] = [
  // ───────────────────────── 01 PROACTIVE ─────────────────────────
  {
    slug: 'pharmacogenomics',
    area: 'proactive',
    related: ['genome4all', 'nutrigenomics', 'mitochondrial-dna'],
    en: {
      title: 'Pharmacogenomics',
      short: '22 pharmacogenes and 97 medicines with the highest level of evidence, from one lifelong result.',
      kicker: 'Proactive & preventive testing · The right medicine, at the right dose',
      tag: 'Pharmaco4All',
      lead: 'About 93% of people carry a pharmacogene variant that may change how a medicine works.',
      introLabel: 'Pharmaco4All',
      intro:
        '<p>Pharmaco4All is a pharmacogenomic test based on whole genome sequencing (WGS). It analyzes the genes that determine how your body processes and responds to medicines, and assigns each gene a phenotype, from poor to ultrarapid metabolizer.</p><p>Your genotype does not change, so the result is valid for life and can be reinterpreted as new medicines reach level 1A evidence, with no need for a new sample, that is, another blood draw.</p>',
      significance:
        '<p>The report covers every medicine with the highest level of evidence (1A) in the Pharmacogenomics Knowledge Base (PharmGKB), with dosing or drug-selection recommendations from the Clinical Pharmacogenetics Implementation Consortium (CPIC), the Dutch Pharmacogenetics Working Group (DPWG) and the European Medicines Agency (EMA).</p>',
      when: [
        'Before antidepressants, antipsychotics, opioids or anticoagulants',
        'Before fluoropyrimidines, thiopurines or general anesthesia',
        'When taking several medicines at the same time',
        'After a side effect, or when a medicine did not work',
      ],
      whenCols: true,
      heroImg: { src: '/img/pgx-en.webp', alt: 'Illustration of the liver metabolizing medicines, with poor, normal and rapid or ultrarapid metabolizer phenotypes' },
      blocks: [
        {
          type: 'sand',
          label: 'All 97 medicines currently tested with level 1A evidence',
          html:
            '<div class="med-cols"><p><strong>Nervous system drugs and anesthetics (33 drugs):</strong> amitriptyline, aripiprazole, atomoxetine, brexpiprazole, carbamazepine, citalopram, clomipramine, codeine, desflurane, desipramine, doxepin, enflurane, escitalopram, fluvoxamine, haloperidol, halothane, imipramine, isoflurane, lamotrigine, methoxyflurane, nortriptyline, oxcarbazepine, paroxetine, phenytoin/fosphenytoin, pimozide, quetiapine, risperidone, sertraline, sevoflurane, tramadol, trimipramine, venlafaxine, vortioxetine.</p><p><strong>Oncology drugs and immunomodulators (11 drugs):</strong> azathioprine, capecitabine, etrasimod, fluorouracil, irinotecan, mercaptopurine, siponimod, tacrolimus, tamoxifen, tegafur, thioguanine.</p><p><strong>Cardiovascular drugs (10 drugs):</strong> atorvastatin, flecainide, fluvastatin, lovastatin, metoprolol, pitavastatin, pravastatin, propafenone, rosuvastatin, simvastatin.</p><p><strong>Drugs affecting blood clotting (4 drugs):</strong> acenocoumarol, clopidogrel, phenprocoumon, warfarin.</p><p><strong>Gastrointestinal drugs and antiemetics (7 drugs):</strong> dexlansoprazole, eliglustat, lansoprazole, omeprazole, ondansetron, pantoprazole, tropisetron.</p><p><strong>Anti-inflammatory and musculoskeletal drugs (10 drugs):</strong> allopurinol, celecoxib, flurbiprofen, ibuprofen, lornoxicam, meloxicam, pegloticase, piroxicam, succinylcholine, tenoxicam.</p><p><strong>Anti-infective drugs (21 drugs):</strong> abacavir, atazanavir, dapsone, efavirenz, flucloxacillin, peginterferon alfa-2a/2b, primaquine, ribavirin, tafenoquine, voriconazole, and the aminoglycosides* amikacin, dibekacin, gentamicin, kanamycin, neomycin, netilmicin, paromomycin, plazomicin, ribostamycin, streptomycin, tobramycin.</p><p><strong>Other drugs (1 drug):</strong> rasburicase.</p></div><p class="small mt-1">*Aminoglycoside risk (<span class="gene">MT-RNR1</span>, hearing loss) is reported when mitochondrial DNA sequencing is added. The list follows PharmGKB and is updated as evidence grows.</p>',
        },
      ],
      panel: {
        count: '22',
        countLabel: 'pharmacogenes',
        count2: '97',
        count2Label: 'drugs',
        chips: ['CYP2A6', 'CYP2B6', 'CYP2C9', 'CYP2C19', 'CYP2D6', 'CYP3A4', 'CYP3A5', 'CYP4F2', 'DPYD', 'NUDT15', 'TPMT', 'UGT1A1', 'SLCO1B1', 'ABCG2', 'VKORC1', 'G6PD', 'HLA-A', 'HLA-B', 'IFNL3', 'RYR1', 'CACNA1S', 'MT-RNR1'],
      },
    },
    hr: {
      title: 'Farmakogenomika',
      short: '22 farmakogena i 97 lijekova s najvišom razinom dokaza, iz jednog nalaza koji vrijedi cijeli život.',
      kicker: 'Proaktivno i preventivno testiranje · Pravi lijek u pravoj dozi',
      tag: 'Pharmaco4All',
      lead: 'Oko 93 % ljudi nosi varijantu u farmakogenu koja može promijeniti djelovanje lijeka.',
      introLabel: 'Pharmaco4All',
      intro:
        '<p>Pharmaco4All farmakogenomski je test utemeljen na sekvenciranju cijelog genoma (engl. whole genome sequencing, WGS). Analizira gene koji određuju kako vaše tijelo prerađuje lijekove i kako na njih odgovara te svakom genu pridružuje fenotip, od sporog do ultrabrzog metabolizatora.</p><p>Genotip se ne mijenja, pa rezultat vrijedi cijeli život i može se ponovno interpretirati kako novi lijekovi dosegnu razinu dokaza 1A, bez potrebe za novim uzorkovanjem, tj. vađenjem krvi iz periferne vene.</p>',
      significance:
        '<p>Nalaz obuhvaća sve lijekove s najvišom razinom dokaza (1A) u bazi Pharmacogenomics Knowledge Base (PharmGKB), uz preporuke o dozi ili izboru lijeka konzorcija Clinical Pharmacogenetics Implementation Consortium (CPIC), nizozemske radne skupine Dutch Pharmacogenetics Working Group (DPWG) i Europske agencije za lijekove (engl. European Medicines Agency, EMA).</p>',
      when: [
        'Prije uvođenja antidepresiva, antipsihotika, opioida ili antikoagulansa',
        'Prije fluoropirimidina, tiopurina ili opće anestezije',
        'Pri istodobnom uzimanju više lijekova',
        'Nakon nuspojave ili kada lijek nije djelovao',
      ],
      whenCols: true,
      heroImg: { src: '/img/pgx-hr.webp', alt: 'Ilustracija jetre koja prerađuje lijekove, s fenotipovima sporog, normalnog i brzog ili ultrabrzog metabolizatora' },
      blocks: [
        {
          type: 'sand',
          label: 'Svih 97 lijekova s dokazima razine 1A koji se trenutačno analiziraju',
          html:
            '<div class="med-cols"><p><strong>Neurološki lijekovi i anestetici (33 lijeka):</strong> amitriptilin, aripiprazol, atomoksetin, breksipiprazol, citalopram, desfluran, dezipramin, doksepin, enfluran, escitalopram, fenitoin/fosfenitoin, fluvoksamin, haloperidol, halotan, imipramin, izofluran, karbamazepin, klomipramin, kodein, kvetiapin, lamotrigin, metoksifluran, nortriptilin, okskarbazepin, paroksetin, pimozid, risperidon, sertralin, sevofluran, tramadol, trimipramin, venlafaksin, vortioksetin.</p><p><strong>Onkološki lijekovi i imunomodulatori (11 lijekova):</strong> azatioprin, etrasimod, fluorouracil, irinotekan, kapecitabin, merkaptopurin, siponimod, takrolimus, tamoksifen, tegafur, tiogvanin.</p><p><strong>Lijekovi s djelovanjem na srce i krvne žile (10 lijekova):</strong> atorvastatin, flekainid, fluvastatin, lovastatin, metoprolol, pitavastatin, pravastatin, propafenon, rosuvastatin, simvastatin.</p><p><strong>Lijekovi s djelovanjem na zgrušavanje krvi (4 lijeka):</strong> acenokumarol, fenprokumon, klopidogrel, varfarin.</p><p><strong>Lijekovi s djelovanjem na probavni sustav i antiemetici (7 lijekova):</strong> dekslansoprazol, eliglustat, lansoprazol, omeprazol, ondansetron, pantoprazol, tropisetron.</p><p><strong>Protuupalni lijekovi i lijekovi s djelovanjem na mišićno-koštani sustav (10 lijekova):</strong> alopurinol, celekoksib, flurbiprofen, ibuprofen, lornoksikam, meloksikam, peglotikaza, piroksikam, sukcinilkolin, tenoksikam.</p><p><strong>Lijekovi za liječenje infekcija (21 lijek):</strong> abakavir, atazanavir, dapson, efavirenz, flukloksacilin, peginterferon alfa-2a/2b, primakin, ribavirin, tafenokin, vorikonazol te aminoglikozidi* amikacin, dibekacin, gentamicin, kanamicin, neomicin, netilmicin, paromomicin, plazomicin, ribostamicin, streptomicin, tobramicin.</p><p><strong>Ostali lijekovi (1 lijek):</strong> rasburikaza.</p></div><p class="small mt-1">*Rizik povezan s aminoglikozidima (<span class="gene">MT-RNR1</span>, gubitak sluha) navodi se kada se doda sekvenciranje mitohondrijske DNA. Popis prati PharmGKB i ažurira se kako se dokazi povećavaju.</p>',
        },
      ],
      panel: {
        count: '22',
        countLabel: 'farmakogena',
        count2: '97',
        count2Label: 'lijekova',
        chips: ['CYP2A6', 'CYP2B6', 'CYP2C9', 'CYP2C19', 'CYP2D6', 'CYP3A4', 'CYP3A5', 'CYP4F2', 'DPYD', 'NUDT15', 'TPMT', 'UGT1A1', 'SLCO1B1', 'ABCG2', 'VKORC1', 'G6PD', 'HLA-A', 'HLA-B', 'IFNL3', 'RYR1', 'CACNA1S', 'MT-RNR1'],
      },
    },
  },
  {
    slug: 'nutrigenomics',
    area: 'proactive',
    related: ['pharmacogenomics', 'genome4all'],
    en: {
      title: 'Nutrigenomics',
      short: 'More than 100 genes and non-coding regions turned into personal guidance on diet, supplements and activity.',
      kicker: 'Proactive & preventive testing · Personalized nutrition',
      tag: 'Nutri4All',
      lead: 'Nutrigenomics studies how small differences in our genes shape the way we process food, so that advice can be tailored to you.',
      introLabel: 'Nutri4All',
      intro:
        '<p>Nutri4All analyzes more than 100 genes and non-coding regions of DNA involved in the metabolism of fats, carbohydrates, vitamins and minerals, in detoxification and oxidative stress, and in sensitivity to specific substances in foods and beverages.</p>',
      significance:
        '<p>Results are translated into personal guidance on diet, supplements and physical activity, aimed at lowering the risk of obesity, type 2 diabetes, cancer, cardiovascular disease, osteoporosis and chronic inflammation. Genes describe a predisposition, not a destiny, and lifestyle is exactly the part we can change.</p>',
      when: [
        'At any age from 18 months',
        'A family history of diabetes, high cholesterol or other metabolic disorders',
        'Overweight, or difficulty losing weight',
        'Healthy people who want to improve their quality of life and lifestyle with a personalized nutrition plan',
      ],
      aside: {
        label: 'Good to know',
        html: '<p>Your genetic profile does not change over time, so testing once in a lifetime is enough. The report groups results by area and pairs each finding with practical recommendations to discuss with your physician.</p>',
      },
      heroImg: { src: '/img/nutrition.webp', alt: 'Fruit and vegetables arranged in the shape of a DNA double helix' },
      blocks: [
        {
          type: 'quote',
          label: 'Innovation at St. Catherine Specialty Hospital',
          title: 'Patent registered in Germany',
          html: '<p>Physicians and scientists at St. Catherine Specialty Hospital, Dr. Petar Brlek, MD, Assist. Prof. Andrea Skelin, PhD, and Prof. Dragan Primorac, MD, PhD, are among the holders of a patent registered with the German Patent and Trade Mark Office (Deutsches Patent- und Markenamt, DPMA) under number 20 2025 101 197. It covers a digital support system for personalized nutrition based on genetic, medical and lifestyle data. The system relies on a nutrigenomic knowledge base and artificial intelligence, and identifies a nutrigenetic cluster from analysis of the whole human genome.</p>',
        },
      ],
      panel: {
        count: '100+',
        countLabel: 'genes and non-coding regions',
        groups: [
          { name: 'Body weight and metabolic syndrome', genes: 'FTO, ADIPOQ, FABP2, BDNF, SH2B1, ADRB2' },
          { name: 'Glucose and circadian rhythm', genes: 'TCF7L2, MTNR1B, CLOCK, SLC2A2, GHRL' },
          { name: 'Lipids and coronary risk', genes: 'APOE, APOA5, PCSK9, HMGCR, FADS1, PPARG' },
          { name: 'Vitamins A, B9, B12, D and iron', genes: 'BCO1, MTHFR, MTRR, FUT2, CYP2R1, VDR, TMPRSS6' },
          { name: 'Lactose, caffeine, histamine and salt', genes: 'MCM6, ADORA2A, HNMT, DAO, AGT, ADD1' },
          { name: 'Detoxification and oxidative stress', genes: 'COMT, CYP1B1, NQO1, CAT, GPX1, SOD2' },
        ],
        note: 'Also: bone mineral density, connective tissue injury and myopia (<span class="gene">DKK2, COL1A1, COL5A1, ZBTB38</span>).',
      },
    },
    hr: {
      title: 'Nutrigenomika',
      short: 'Više od 100 gena i nekodirajućih regija pretvorenih u osobne smjernice o prehrani, suplementaciji i aktivnosti.',
      kicker: 'Proaktivno i preventivno testiranje · Personalizirana prehrana',
      tag: 'Nutri4All',
      lead: 'Nutrigenomika proučava kako male razlike u našim genima oblikuju način na koji prerađujemo hranu, kako bi savjeti bili prilagođeni vama.',
      introLabel: 'Nutri4All',
      intro:
        '<p>Nutri4All analizira više od 100 gena i nekodirajućih regija DNA uključenih u metabolizam masti, ugljikohidrata, vitamina i minerala, u detoksikaciju i oksidacijski stres te u osjetljivost na pojedine tvari iz namirnica i pića.</p>',
      significance:
        '<p>Rezultati se pretvaraju u osobne smjernice o prehrani, suplementaciji i tjelesnoj aktivnosti, s ciljem smanjenja rizika od pretilosti, šećerne bolesti tipa 2, onkoloških bolesti, kardiovaskularnih bolesti, osteoporoze i kronične upale. Geni opisuju sklonost, a ne sudbinu, a način života upravo je dio koji možemo promijeniti.</p>',
      when: [
        'U bilo kojoj dobi od 18. mjeseca života',
        'Šećerna bolest, povišeni kolesterol ili drugi metabolički poremećaji u obitelji',
        'Prekomjerna tjelesna masa ili teškoće s mršavljenjem',
        'Zdrave osobe koje žele unaprijediti kvalitetu i stil života putem personaliziranog plana prehrane',
      ],
      aside: {
        label: 'Dobro je znati',
        html: '<p>Vaš se genetički profil ne mijenja tijekom vremena, pa je testiranje dovoljno obaviti jednom u životu. Nalaz grupira rezultate po područjima i uz svaki rezultat donosi praktične preporuke o kojima možete razgovarati sa svojim liječnikom.</p>',
      },
      heroImg: { src: '/img/nutrition.webp', alt: 'Voće i povrće složeno u obliku dvostruke uzvojnice DNA' },
      blocks: [
        {
          type: 'quote',
          label: 'Inovacija Specijalne bolnice Sv. Katarina',
          title: 'Patent registriran u Njemačkoj',
          html: '<p>Liječnici i znanstvenici Specijalne bolnice Sv. Katarina, dr. Petar Brlek, doc. dr. sc. Andrea Skelin i prof. dr. sc. Dragan Primorac, među nositeljima su patenta registriranog pri Njemačkom uredu za patente i žigove (njem. Deutsches Patent- und Markenamt, DPMA) pod brojem 20 2025 101 197. Riječ je o digitalnom sustavu podrške personaliziranoj prehrani na temelju genetičkih i medicinskih podataka te podataka o načinu života. Sustav se oslanja na nutrigenomsku bazu znanja i umjetnu inteligenciju te omogućuje identifikaciju nutrigenetičkog klastera na temelju analize cijelog ljudskog genoma.</p>',
        },
      ],
      panel: {
        count: '100+',
        countLabel: 'gena i nekodirajućih regija',
        groups: [
          { name: 'Tjelesna masa i metabolički sindrom', genes: 'FTO, ADIPOQ, FABP2, BDNF, SH2B1, ADRB2' },
          { name: 'Glukoza i cirkadijalni ritam', genes: 'TCF7L2, MTNR1B, CLOCK, SLC2A2, GHRL' },
          { name: 'Lipidi i koronarni rizik', genes: 'APOE, APOA5, PCSK9, HMGCR, FADS1, PPARG' },
          { name: 'Vitamini A, B9, B12, D i željezo', genes: 'BCO1, MTHFR, MTRR, FUT2, CYP2R1, VDR, TMPRSS6' },
          { name: 'Laktoza, kofein, histamin i sol', genes: 'MCM6, ADORA2A, HNMT, DAO, AGT, ADD1' },
          { name: 'Detoksikacija i oksidacijski stres', genes: 'COMT, CYP1B1, NQO1, CAT, GPX1, SOD2' },
        ],
        note: 'Također: mineralna gustoća kostiju, ozljede vezivnog tkiva i kratkovidnost (<span class="gene">DKK2, COL1A1, COL5A1, ZBTB38</span>).',
      },
    },
  },
  {
    slug: 'genome4all',
    area: 'proactive',
    related: ['carrier-screening', 'hereditary-cancer', 'sudden-cardiac-death'],
    en: {
      title: 'The Genome4All proactive package',
      short: 'One whole genome, three virtual panels: carrier screening, cancer risk and cardiometabolic risk, 1,211 genes in all.',
      kicker: 'Proactive & preventive testing · One sample, three virtual panels',
      tag: 'Genome4All',
      lead: 'A single whole genome sequencing run supports three comprehensive virtual panels that assess genetic risk, for you and your children, now and in the future.',
      introLabel: 'Genome4All',
      intro:
        '<p>The core Genome4All package includes three comprehensive virtual panels that together cover 1,211 unique genes. All three virtual panels are analyzed from the same peripheral venous blood sample and the same whole genome sequencing data.</p>',
      significance:
        '<p>The results support timely preventive checkups, targeted referral to a specialist and informed family planning. Because the genome is sequenced only once, the same data can later be analyzed with other virtual panels, with no need for a new sample.</p>',
      when: [
        'Healthy adults who want a proactive assessment of their genetic risk',
        'Couples planning a pregnancy, ideally before conception',
        'Cancer in several family members, especially at a younger age',
        'Early heart disease or sudden death of a younger family member',
      ],
      whenCols: true,
      blocks: [
        {
          type: 'steps',
          label: 'How it works',
          items: [
            { title: 'One blood sample', text: 'A peripheral venous blood draw, with no special preparation.' },
            { title: 'Whole genome sequencing', text: 'The entire genome is analyzed at once.' },
            { title: 'Three virtual panels', text: '303 + 524 + 523 genes, bioinformatic analysis and clinical interpretation.' },
            { title: 'Report and genetic counseling', text: 'A written report, explained during genetic counseling.' },
          ],
        },
        {
          type: 'panels3',
          label: 'Proactive package',
          title: 'Three virtual panels from one sample',
          total: '1,211',
          totalLabel: 'unique genes across three virtual panels',
          items: [
            { count: '303', unit: 'genes', name: 'Carrier screening', sub: 'Carrier Screening Panel', desc: 'Estimates the likelihood that a genetic disease could be passed from parents to a future child.', slug: 'carrier-screening' },
            { count: '524', unit: 'genes', name: 'Cancer risk', sub: 'Hereditary Cancer Panel', desc: 'Genes linked to the risk of hereditary cancer.', slug: 'hereditary-cancer' },
            { count: '523', unit: 'genes', name: 'Cardiometabolic risk', sub: 'Cardiometabolic Disorders Panel', desc: 'Genes linked to cardiac and cardiometabolic disease.', slug: 'sudden-cardiac-death' },
          ],
        },
      ],
    },
    hr: {
      title: 'Proaktivni paket Genome4All',
      short: 'Jedan cijeli genom, tri virtualna panela: probir nositelja, rizik za tumore i kardiometabolički rizik, ukupno 1.211 gena.',
      kicker: 'Proaktivno i preventivno testiranje · Jedan uzorak, tri virtualna panela',
      tag: 'Genome4All',
      lead: 'Jednim sekvenciranjem cijelog genoma analiziraju se tri sveobuhvatna virtualna panela za procjenu genetičkog rizika, za vas i vaše potomstvo.',
      introLabel: 'Genome4All',
      intro:
        '<p>Osnovni paket Genome4All testa sastoji se od tri sveobuhvatna virtualna panela koji zajedno obuhvaćaju 1.211 jedinstvenih gena. Sva tri virtualna panela analiziraju se iz istog uzorka periferne venske krvi i istih podataka sekvenciranja cijelog genoma.</p>',
      significance:
        '<p>Rezultati omogućuju pravodobne preventivne preglede, ciljano upućivanje specijalistu i informirano planiranje obitelji. Budući da se genom sekvencira jednom, isti se podaci poslije mogu analizirati i drugim virtualnim panelima, bez potrebe za novim uzorkovanjem.</p>',
      when: [
        'Zdrave odrasle osobe koje žele proaktivno procijeniti svoj genetički rizik',
        'Parovi koji planiraju trudnoću, idealno prije začeća',
        'Rak, osobito u mlađoj dobi, u više članova obitelji',
        'Rane srčane bolesti ili iznenadna smrt mlađeg člana obitelji',
      ],
      whenCols: true,
      blocks: [
        {
          type: 'steps',
          label: 'Kako izgleda postupak',
          items: [
            { title: 'Jedan uzorak krvi', text: 'Vađenje periferne venske krvi, bez posebne pripreme.' },
            { title: 'Sekvenciranje cijelog genoma', text: 'Genom se analizira odjednom, u cijelosti.' },
            { title: 'Tri virtualna panela', text: '303 + 524 + 523 gena, bioinformatička analiza i klinička interpretacija.' },
            { title: 'Nalaz i genetičko savjetovanje', text: 'Pisani nalaz koji se objašnjava tijekom genetičkog savjetovanja.' },
          ],
        },
        {
          type: 'panels3',
          label: 'Proaktivni paket',
          title: 'Tri virtualna panela iz jednog uzorka',
          total: '1.211',
          totalLabel: 'jedinstvenih gena u tri virtualna panela',
          items: [
            { count: '303', unit: 'gena', name: 'Probir nositelja', sub: 'engl. Carrier Screening Panel', desc: 'Procjenjuje vjerojatnost prijenosa genetičke bolesti s roditelja na buduće dijete.', slug: 'carrier-screening' },
            { count: '524', unit: 'gena', name: 'Rizik za razvoj tumora', sub: 'engl. Hereditary Cancer Panel', desc: 'Geni povezani s rizikom za razvoj nasljednih tumora.', slug: 'hereditary-cancer' },
            { count: '523', unit: 'gena', name: 'Rizik za kardiometaboličke poremećaje', sub: 'engl. Cardiometabolic Disorders Panel', desc: 'Geni povezani s kardiološkim i kardiometaboličkim bolestima.', slug: 'sudden-cardiac-death' },
          ],
        },
      ],
    },
  },

  // ───────────────────────── 02 DIAGNOSTIC ─────────────────────────
  {
    slug: 'rare-disease-diagnostics',
    area: 'diagnostic',
    related: ['family-testing', 'mitochondrial-dna', 'reproductive-genetics'],
    en: {
      title: 'Rare disease diagnostics',
      short: 'Whole genome analysis of about 19,000 genes and the non-coding genome, focused by 33 specialist virtual panels.',
      kicker: 'Diagnostic testing · Ending the diagnostic odyssey',
      tag: 'Diagnostic Genome4All',
      lead: 'A rare disease affects fewer than 1 in 2,000 people. Although each disease is rare, together rare diseases affect millions of people worldwide. More than 7,000 rare diseases are known, and around 70 to 80% have a genetic basis.',
      introLabel: 'Genome4All',
      intro:
        '<p>The diagnostic Genome4All test includes whole genome sequencing and allows analysis of about 19,000 genes and the non-coding regions of the entire human genome. The focus of the analysis is set by your signs and symptoms, biochemical results and family history, gathered during clinical examination and genetic counseling.</p>',
      significance:
        '<p>A precise molecular diagnosis ends uncertainty, explains the cause of symptoms, can open the way to targeted or personalized treatment, and guides prognosis and follow-up. It also gives relatives accurate information about their own risk and their options for family planning.</p>',
      when: [
        'A suspected genetic syndrome in a child or an adult',
        'Developmental delay, intellectual disability or congenital anomalies',
        'Unexplained neurological, muscular, metabolic or other organ disease, especially with early onset or in several relatives',
        'Earlier genetic tests (single gene, panel, exome or microarray) were inconclusive',
      ],
      aside: {
        label: 'Genome4All detects several types of changes at once',
        html: '<ol class="numbered"><li>Single-nucleotide changes in the genetic code</li><li>Small insertions and deletions</li><li>Larger deletions and duplications (copy number changes)</li><li>Changes in non-coding regulatory regions and deep intronic variants, beyond the reach of exome sequencing</li></ol>',
      },
      blocks: [
        {
          type: 'concept',
          label: 'Key concept',
          title: 'What is a variant of uncertain significance?',
          html: '<p>A variant of uncertain significance (VUS) is a change in DNA for which there is not yet enough evidence to tell whether it causes disease or is harmless. It is not used for clinical decisions, but it can be reassessed as new evidence emerges.</p><p class="label mt-2">The role of parental testing</p><p>Targeted testing of the parents for a variant found in an affected child shows whether the variant was inherited or arose anew (de novo). A de novo variant in a child with a matching clinical picture supports pathogenicity, while a variant inherited from a healthy parent points toward a benign significance in dominant conditions with complete penetrance. In recessive conditions, testing shows whether two variants lie on different copies of the gene. In this way, a VUS can often be reclassified.</p>',
        },
        {
          type: 'table',
          label: '≈19,000 genes available for analysis',
          title: 'Specialist virtual panels',
          head: ['Panel', 'Genes'],
          numCols: [1],
          rows: [
            ['Panel for the diagnosis of musculoskeletal disorders', 1248],
            ['Comprehensive neurology panel', 887],
            ['Leukodystrophy and leukoencephalopathy panel', 728],
            ['Immune and cytopenia panel', 642],
            ['Pediatric panel', 613],
            ['Comprehensive epilepsy panel', 591],
            ['Comprehensive ophthalmology panel', 438],
            ['Immunodeficiency panel', 429],
            ['Skeletal and connective tissue disorders panel', 418],
            ['Comprehensive metabolism disorders panel', 404],
            ['Comprehensive nephrology panel', 402],
            ['Comprehensive hematology panel', 298],
            ['Hearing loss and deafness panel', 262],
            ['Neurodevelopmental disorders panel', 241],
            ['Endocrinology disorder panel', 233],
            ['Female and male infertility panel', 219],
            ['Limb and digital malformations panel', 177],
            ['Autoinflammatory and autoimmunity syndromes panel', 156],
            ['Gastroenterology panel', 146],
            ['Bile flow disorder (cholestasis) panel', 138],
            ['Dermatology panel', 129],
            ['Mitochondrial panel', 129],
            ['Inflammatory bowel disease (IBD) panel', 125],
            ['Overgrowth syndrome panel', 116],
            ['Hereditary lung disease panel', 114],
            ['Comprehensive lysosomal storage disorders panel', 58],
            ['Neurocutaneous disorders panel', 48],
            ['ALS and hereditary dementia panel', 44],
            ['Polycystic ovary syndrome panel', 43],
            ['Congenital anomalies of the kidney and urinary tract (CAKUT) panel', 41],
            ['Alopecia panel', 32],
            ['Hereditary parkinsonism panel', 29],
            ['Panel for thrombophilias', 12],
          ],
          note: "Panels are selected to match each patient's clinical picture. If a focused panel does not provide an answer, the same data can be analyzed more broadly, with no need for a new sample.",
        },
      ],
    },
    hr: {
      title: 'Dijagnostika rijetkih bolesti',
      short: 'Analiza cijelog genoma, oko 19.000 gena i nekodirajućih regija, usmjerena s 33 specijalizirana virtualna panela.',
      kicker: 'Dijagnostičko testiranje · Kraj dijagnostičke odiseje',
      tag: 'Dijagnostički Genome4All',
      lead: 'Rijetka bolest pogađa manje od 1 na 2.000 osoba. Iako je svaka od njih rijetka, rijetke bolesti zajedno pogađaju milijune ljudi u svijetu. Poznato je više od 7.000 rijetkih bolesti, a oko 70 do 80 % njih ima genetičku podlogu.',
      introLabel: 'Genome4All',
      intro:
        '<p>Dijagnostički Genome4All test obuhvaća sekvenciranje cijelog genoma te omogućuje analizu oko 19.000 gena i nekodirajućih regija cijelog ljudskog genoma. Usmjerenje analize određuju vaši znakovi i simptomi, biokemijski nalazi i obiteljska anamneza, prikupljeni tijekom kliničkog pregleda i genetičkog savjetovanja.</p>',
      significance:
        '<p>Precizna molekularna dijagnoza završava neizvjesnost, objašnjava uzrok simptoma, može otvoriti put ciljanom ili personaliziranom liječenju te usmjerava prognozu i praćenje. Članovima obitelji daje i točne podatke o njihovu vlastitom riziku i mogućnostima planiranja obitelji.</p>',
      when: [
        'Sumnja na genetički sindrom u djeteta ili odrasle osobe',
        'Zaostajanje u razvoju, intelektualne teškoće ili prirođene anomalije',
        'Neobjašnjena neurološka, mišićna, metabolička ili druga bolest organa, osobito s ranim početkom ili u više članova obitelji',
        'Prethodni genetički testovi (jednog gena, panel, eksom ili mikročip) nisu dali odgovor',
      ],
      aside: {
        label: 'Genome4All istovremeno otkriva više vrsta promjena',
        html: '<ol class="numbered"><li>Promjene jednog nukleotida u genetičkom kodu</li><li>Male insercije i delecije</li><li>Veće delecije i duplikacije (promjene broja kopija)</li><li>Promjene u nekodirajućim regulacijskim regijama te duboke intronske varijante izvan dosega sekvenciranja eksoma</li></ol>',
      },
      blocks: [
        {
          type: 'concept',
          label: 'Ključni pojam',
          title: 'Što je varijanta nejasnog značenja?',
          html: '<p>Varijanta nejasnog značenja (engl. variant of uncertain significance, VUS) promjena je u DNA za koju zasad nema dovoljno dokaza da bi se odredilo uzrokuje li bolest ili je bezopasna. Ne upotrebljava se za kliničke odluke, ali se s novim spoznajama može ponovno procijeniti.</p><p class="label mt-2">Uloga testiranja roditelja</p><p>Ciljanim testiranjem roditelja na varijantu pronađenu u oboljelog djeteta utvrđuje se je li ona naslijeđena ili novonastala (de novo). Novonastala varijanta uz odgovarajuću kliničku sliku podupire patogenost, a varijanta naslijeđena od zdravog roditelja kod dominantnih bolesti s potpunom penetrantnošću upućuje na benigni značaj. Kod recesivnih bolesti testiranje pokazuje nalaze li se dvije varijante na različitim kopijama gena. Tako se VUS često može reklasificirati.</p>',
        },
        {
          type: 'table',
          label: '≈19.000 gena dostupnih za analizu',
          title: 'Specijalizirani virtualni paneli',
          head: ['Panel', 'Broj gena'],
          numCols: [1],
          rows: [
            ['Panel za dijagnostiku mišićno-koštanih poremećaja', 1248],
            ['Sveobuhvatni neurološki panel', 887],
            ['Panel za leukodistrofije i leukoencefalopatije', 728],
            ['Panel za imunosne poremećaje i citopenije', 642],
            ['Pedijatrijski panel', 613],
            ['Sveobuhvatni panel za epilepsije', 591],
            ['Sveobuhvatni oftalmološki panel', 438],
            ['Panel za imunodeficijencije', 429],
            ['Panel za poremećaje koštanog i vezivnog tkiva', 418],
            ['Sveobuhvatni panel za metaboličke poremećaje', 404],
            ['Sveobuhvatni nefrološki panel', 402],
            ['Sveobuhvatni hematološki panel', 298],
            ['Panel za nagluhost i gluhoću', 262],
            ['Panel za neurorazvojne poremećaje', 241],
            ['Panel za endokrinološke poremećaje', 233],
            ['Panel za žensku i mušku neplodnost', 219],
            ['Panel za malformacije udova i prstiju', 177],
            ['Panel za autoinflamatorne i autoimune sindrome', 156],
            ['Gastroenterološki panel', 146],
            ['Panel za poremećaje otjecanja žuči (kolestaza)', 138],
            ['Dermatološki panel', 129],
            ['Mitohondrijski panel', 129],
            ['Panel za upalne bolesti crijeva (IBD)', 125],
            ['Panel za sindrome prekomjernog rasta', 116],
            ['Panel za nasljedne bolesti pluća', 114],
            ['Sveobuhvatni panel za lizosomske bolesti nakupljanja', 58],
            ['Panel za neurokutane poremećaje', 48],
            ['Panel za ALS i nasljedne demencije', 44],
            ['Panel za sindrom policističnih jajnika', 43],
            ['Panel za prirođene anomalije bubrega i mokraćnog sustava (CAKUT)', 41],
            ['Panel za alopecije', 32],
            ['Panel za nasljedni parkinsonizam', 29],
            ['Panel za trombofilije', 12],
          ],
          note: 'Paneli se odabiru prema kliničkoj slici svakog pacijenta. Ako ciljani panel ne da odgovor, isti se podaci mogu analizirati šire, bez potrebe za novim uzorkovanjem.',
        },
      ],
    },
  },
  {
    slug: 'sudden-cardiac-death',
    area: 'diagnostic',
    related: ['genome4all', 'family-testing', 'hereditary-cancer'],
    en: {
      title: 'Sudden cardiac death',
      short: 'A 523-gene cardiometabolic panel for inherited arrhythmias, cardiomyopathies and other heart disease.',
      kicker: 'Diagnostics & prevention · Cardiogenetics',
      lead: 'It often strikes young, apparently healthy people, and the first sign may be the event itself.',
      introLabel: 'Cardiometabolic virtual panel',
      intro:
        '<p>The Genome4All cardiometabolic panel analyzes 523 genes linked to inherited heart and metabolic disease: electrical disorders such as long QT syndrome and Brugada syndrome, heart muscle diseases (cardiomyopathies), and other inherited cardiovascular, metabolic and endocrine conditions.</p>',
      significance:
        '<p>A routine checkup is not always enough to identify people at risk in time. Finding the cause enables targeted prevention: regular cardiology follow-up, advice on sports and on medicines to avoid, treatment and, in high-risk individuals, an implantable cardioverter-defibrillator (ICD), as well as testing of relatives, each of whom may have up to a 50% chance of carrying the same variant.</p>',
      when: [
        'Sudden unexplained death or cardiac arrest in a young relative',
        'Fainting during exercise or strong emotion',
        'A cardiomyopathy, or an electrocardiogram (ECG) with a long QT interval or Brugada pattern',
        'Very high cholesterol or an early heart attack in the family',
        'Athletes, whose risk of sudden cardiac death is about 2.8 times higher',
      ],
      aside: {
        label: 'Genetics completes the cardiology work-up',
        html: '<p>Results are interpreted together with the ECG, cardiac ultrasound (echocardiography), exercise stress testing, 24-hour Holter monitoring and, when needed, cardiac magnetic resonance imaging (MRI).</p>',
      },
      heroImg: { src: '/img/heart-dna.webp', alt: 'Anatomical heart between an ECG trace and a DNA double helix' },
      blocks: [
        {
          type: 'sand',
          label: 'Since 2021 · The Croatian model for preventing sudden cardiac death in athletes',
          html: "<p>St. Catherine Specialty Hospital, the official hospital of the Croatian Football Federation, has been running the Croatian model for preventing sudden cardiac death in athletes since 2021. The model was presented by the then President of the Croatian Football Federation and the Chair of the Federation's Medical Commission, and the Presidents of FIFA and UEFA have been briefed on it. It is based on targeted analysis of 294 genes linked to inherited heart disease, the largest number of genes analyzed at the time, and has been published in <em>Frontiers in Medicine</em>.</p>",
        },
      ],
      panel: {
        count: '523',
        countLabel: 'genes in the panel',
        groups: [
          { name: 'Arrhythmia syndromes (channelopathies)', genes: 'KCNQ1, KCNH2, SCN5A, RYR2, CASQ2, CALM1' },
          { name: 'Cardiomyopathies', genes: 'MYH7, MYBPC3, TNNT2, LMNA, TTN, PKP2, DSP, FLNC' },
          { name: 'Familial hypercholesterolemia', genes: 'LDLR, APOB, PCSK9' },
          { name: 'Marfan syndrome and aortic disease', genes: 'FBN1' },
        ],
      },
    },
    hr: {
      title: 'Iznenadna srčana smrt',
      short: 'Kardiometabolički panel od 523 gena za nasljedne aritmije, kardiomiopatije i druge bolesti srca.',
      kicker: 'Dijagnostika i prevencija · Kardiogenetika',
      lead: 'Često pogađa mlade, naizgled zdrave osobe, a prvi znak može biti sam događaj.',
      introLabel: 'Virtualni kardiometabolički panel',
      intro:
        '<p>Kardiometabolički panel Genome4All analizira 523 gena povezana s nasljednim bolestima srca i metabolizma: električnim poremećajima kao što su sindrom dugog QT intervala i Brugadin sindrom, bolestima srčanog mišića (kardiomiopatijama) te drugim nasljednim kardiovaskularnim, metaboličkim te endokrinološkim bolestima.</p>',
      significance:
        '<p>Rutinski pregled nije uvijek dovoljan da se osobe pod rizikom prepoznaju na vrijeme. Pronalazak uzroka omogućuje ciljanu prevenciju: redovito kardiološko praćenje, savjete o sportu i lijekovima koje treba izbjegavati, liječenje i, u osoba s visokim rizikom, ugradnju kardioverter-defibrilatora (engl. implantable cardioverter-defibrillator, ICD), kao i testiranje članova obitelji, od kojih svaki može imati do 50 % vjerojatnosti da nosi istu varijantu.</p>',
      when: [
        'Iznenadna neobjašnjena smrt ili srčani zastoj u mlađeg člana obitelji',
        'Gubitak svijesti tijekom tjelesnog napora ili jakih emocija',
        'Kardiomiopatija ili elektrokardiogram (EKG) s produljenim QT intervalom ili Brugadinim uzorkom',
        'Vrlo visok kolesterol ili rani srčani udar u obitelji',
        'Sportaši, u kojih je rizik od iznenadne srčane smrti oko 2,8 puta veći',
      ],
      aside: {
        label: 'Genetika upotpunjuje kardiološku obradu',
        html: '<p>Rezultati se tumače zajedno s EKG-om, ultrazvukom srca (ehokardiografijom), testom opterećenja, 24-satnim holterom i, prema potrebi, magnetskom rezonancijom srca (MR).</p>',
      },
      heroImg: { src: '/img/heart-dna.webp', alt: 'Anatomski prikaz srca između zapisa EKG-a i dvostruke uzvojnice DNA' },
      blocks: [
        {
          type: 'sand',
          label: 'Od 2021. · Hrvatski model prevencije iznenadne srčane smrti u sportaša',
          html: '<p>Specijalna bolnica Sv. Katarina, službena bolnica Hrvatskoga nogometnog saveza, od 2021. godine provodi Hrvatski model prevencije iznenadne srčane smrti u sportaša, s kojim su upoznati predsjednici FIFA-e i UEFA-e, a koji su predstavili tadašnji predsjednik Hrvatskoga nogometnog saveza i predsjednik Zdravstvene komisije saveza. Model se temelji na ciljanoj analizi 294 gena povezanih s nasljednim bolestima srca, u to vrijeme najvećeg broja analiziranih gena, a objavljen je u časopisu <em>Frontiers in Medicine</em>.</p>',
        },
      ],
      panel: {
        count: '523',
        countLabel: 'gena u panelu',
        groups: [
          { name: 'Aritmijski sindromi (kanalopatije)', genes: 'KCNQ1, KCNH2, SCN5A, RYR2, CASQ2, CALM1' },
          { name: 'Kardiomiopatije', genes: 'MYH7, MYBPC3, TNNT2, LMNA, TTN, PKP2, DSP, FLNC' },
          { name: 'Obiteljska hiperkolesterolemija', genes: 'LDLR, APOB, PCSK9' },
          { name: 'Marfanov sindrom i bolesti aorte', genes: 'FBN1' },
        ],
      },
    },
  },
  {
    slug: 'hereditary-cancer',
    area: 'diagnostic',
    related: ['genome4all', 'tumor-tissue-sequencing', 'family-testing'],
    en: {
      title: 'Hereditary cancer syndromes',
      short: 'A 524-gene panel for inherited predisposition to benign and malignant tumors of all organ systems.',
      kicker: 'Diagnostics & prevention · Hereditary cancer',
      lead: 'Cancer itself is not inherited, but a higher risk of it can be. Up to 10% of cancers arise in people born with a variant in a predisposition gene.',
      introLabel: 'Hereditary cancer syndromes virtual panel',
      intro:
        '<p>The Genome4All hereditary cancer panel analyzes 524 genes associated with predisposition to benign and malignant tumors of all organ systems, including changes in non-coding regions that regulate gene activity.</p>',
      significance:
        '<p>Knowing the risk changes care. Women with a pathogenic <span class="gene">BRCA1</span> or <span class="gene">BRCA2</span> variant, for example, have a breast cancer risk of about 70% by age 80, compared with about 12% in the general population. Earlier screening, risk-reducing options and, for patients, targeted therapies can follow from one result.</p>',
      when: [
        'Cancer diagnosed at a young age, or more than one primary cancer',
        'Several relatives with the same or related cancers',
        'Rare cancers, such as male breast, ovarian or pancreatic cancer',
        'A known pathogenic variant in the family',
        'Healthy people who want a proactive assessment of their risk',
      ],
      aside: {
        label: '1 in 8',
        html: '<p>In a study of 2,984 patients with solid tumors published in <em>JAMA Oncology</em> (Journal of the American Medical Association), 13.3% carried a pathogenic germline variant in a cancer predisposition gene.</p>',
      },
      blocks: [
        {
          type: 'colon',
          label: 'Multistep model of colorectal cancer development',
          caption: 'On top of an inherited mutation present in every cell, the gradual accumulation of additional mutations (APC, KRAS, TP53) over several years leads to a malignant tumor.',
          arrow: 'Mutations accumulate over many years',
          stages: ['Normal mucosa with an inherited mutation in every cell', 'Benign polyp', 'Benign tumor (adenoma)', 'Further accumulation of mutations (carcinogens and mutagens from food and the environment)', 'Malignant tumor (carcinoma)'],
          mutations: ['Mutation in both copies of APC', 'Mutation in the KRAS oncogene', 'Genomic instability and mutations in other oncogenes and tumor suppressor genes', 'Mutation in the tumor suppressor gene TP53'],
        },
      ],
      panel: {
        count: '524',
        countLabel: 'genes in the panel',
        heading: 'Key hereditary cancer syndromes and their associated genes:',
        groups: [
          { name: 'Hereditary breast and ovarian cancer', genes: 'BRCA1, BRCA2, PALB2, ATM, CHEK2, RAD51C, RAD51D' },
          { name: 'Lynch syndrome', genes: 'MLH1, MSH2, MSH6, PMS2, EPCAM' },
          { name: 'Polyposis syndromes', genes: 'APC, MUTYH' },
          { name: 'Li-Fraumeni syndrome', genes: 'TP53' },
          { name: 'PTEN hamartoma tumor syndrome', genes: 'PTEN' },
          { name: 'Hereditary diffuse gastric cancer', genes: 'CDH1' },
          { name: 'Endocrine tumor syndromes', genes: 'MEN1, RET, VHL' },
          { name: 'Neurofibromatosis type 1', genes: 'NF1' },
        ],
      },
    },
    hr: {
      title: 'Nasljedni tumorski sindromi',
      short: 'Panel od 524 gena za nasljednu predispoziciju za dobroćudne i zloćudne tumore svih organskih sustava.',
      kicker: 'Dijagnostika i prevencija · Nasljedni tumori',
      lead: 'Sam se rak ne nasljeđuje, ali povećani rizik od njega može se naslijediti. Do 10 % karcinoma javlja se u osoba rođenih s varijantom u genu za predispoziciju.',
      introLabel: 'Virtualni panel za nasljedne tumorske sindrome',
      intro:
        '<p>Panel Genome4All za nasljedne tumore analizira 524 gena povezanih s predispozicijom za dobroćudne i zloćudne tumore svih organskih sustava, uključujući promjene u nekodirajućim regijama koje reguliraju aktivnost gena.</p>',
      significance:
        '<p>Poznavanje rizika mijenja skrb. Žene s patogenom varijantom u genu <span class="gene">BRCA1</span> ili <span class="gene">BRCA2</span>, primjerice, imaju rizik od raka dojke od oko 70 % do 80. godine života, u usporedbi s oko 12 % u općoj populaciji. Iz jednog nalaza mogu proizaći raniji probir, mogućnosti smanjenja rizika i, za oboljele, ciljane terapije.</p>',
      when: [
        'Rak dijagnosticiran u mladoj dobi ili više od jednog primarnog tumora',
        'Više članova obitelji s istim ili srodnim vrstama raka',
        'Rijetki tumori, kao što su rak dojke u muškarca, rak jajnika ili gušterače',
        'Poznata patogena varijanta u obitelji',
        'Zdrave osobe koje žele proaktivno procijeniti svoj rizik',
      ],
      aside: {
        label: '1 od 8',
        html: '<p>U studiji 2.984 bolesnika sa solidnim tumorima objavljenoj u časopisu <em>JAMA Oncology</em> (Journal of the American Medical Association), 13,3 % bolesnika nosilo je patogenu germinativnu varijantu u genu za predispoziciju za rak.</p>',
      },
      blocks: [
        {
          type: 'colon',
          label: 'Model višestupanjskog nastanka karcinoma debelog crijeva',
          caption: 'Uz naslijeđenu mutaciju prisutnu u svim stanicama, postupno nakupljanje dodatnih mutacija (APC, KRAS, TP53) tijekom više godina dovodi do razvoja zloćudnog tumora.',
          arrow: 'Višegodišnje nakupljanje mutacija',
          stages: ['Normalna sluznica s naslijeđenom mutacijom u svim stanicama', 'Dobroćudni polip', 'Dobroćudni tumor (adenom)', 'Daljnje nakupljanje mutacija (karcinogeni i mutageni iz hrane i okoliša)', 'Zloćudni tumor (karcinom)'],
          mutations: ['Mutacija u obje kopije gena APC', 'Mutacija onkogena KRAS', 'Nestabilnost genoma i mutacije u drugim onkogenima i tumor-supresorskim genima', 'Mutacija tumor-supresorskog gena TP53'],
        },
      ],
      panel: {
        count: '524',
        countLabel: 'gena u panelu',
        heading: 'Najvažniji nasljedni tumorski sindromi i njima pridruženi geni:',
        groups: [
          { name: 'Nasljedni rak dojke i jajnika', genes: 'BRCA1, BRCA2, PALB2, ATM, CHEK2, RAD51C, RAD51D' },
          { name: 'Lynchev sindrom', genes: 'MLH1, MSH2, MSH6, PMS2, EPCAM' },
          { name: 'Sindromi polipoze', genes: 'APC, MUTYH' },
          { name: 'Li-Fraumenijev sindrom', genes: 'TP53' },
          { name: 'PTEN sindrom hamartomskih tumora', genes: 'PTEN' },
          { name: 'Nasljedni difuzni rak želuca', genes: 'CDH1' },
          { name: 'Sindromi endokrinih tumora', genes: 'MEN1, RET, VHL' },
          { name: 'Neurofibromatoza tipa 1', genes: 'NF1' },
        ],
      },
    },
  },
  {
    slug: 'mitochondrial-dna',
    area: 'diagnostic',
    related: ['rare-disease-diagnostics', 'pharmacogenomics'],
    en: {
      title: 'Mitochondrial DNA sequencing',
      short: 'All 37 mitochondrial genes read in full, with heteroplasmy, as an addition to whole genome sequencing.',
      kicker: "Diagnostic testing · The genome of the cell's power stations",
      tag: 'mtDNA',
      lead: 'Mitochondria produce the energy our cells live on. They carry their own small genome, which is passed on only from the mother.',
      introLabel: 'Mitochondrial DNA',
      intro:
        '<p>Mitochondrial DNA (mtDNA) is a circular molecule of 16,569 base pairs carrying 37 genes essential for energy production. Sequencing reads the entire mtDNA and estimates the share of mitochondria that carry a variant (heteroplasmy), which helps explain why severity can differ even within one family.</p>',
      significance:
        '<p>Variants in mtDNA cause disorders that most often affect organs with high energy needs: brain, muscles, heart, eyes, ears and endocrine glands. A diagnosis guides monitoring, the avoidance of certain medicines, and counseling about maternal transmission. The analysis is available as an addition to whole genome sequencing.</p>',
      when: ['Muscle weakness', 'Exercise intolerance', 'Seizures', 'Heart problems', 'Drooping eyelids', 'Vision or hearing loss', 'Balance problems', 'Diabetes', 'Unexplained symptoms affecting multiple organs, especially with a pattern of maternal inheritance'],
      whenCols: true,
      blocks: [
        {
          type: 'mtgenome',
          label: 'The mitochondrial genome',
          center: 'base pairs',
          legend: ['protein-coding genes', 'transfer RNA (ribonucleic acid) genes', 'ribosomal RNA genes'],
          note: 'Segment sizes reflect the number of genes (37 in total).',
        },
      ],
      panel: {
        count: '37',
        countLabel: 'mitochondrial genes, read in full',
        chipGroups: [
          { name: '13 protein-coding genes', chips: ['MT-ND1', 'MT-ND2', 'MT-ND3', 'MT-ND4', 'MT-ND4L', 'MT-ND5', 'MT-ND6', 'MT-CO1', 'MT-CO2', 'MT-CO3', 'MT-ATP6', 'MT-ATP8', 'MT-CYB'] },
          { name: '22 transfer RNA genes', chips: ['MT-TF', 'MT-TV', 'MT-TL1', 'MT-TI', 'MT-TQ', 'MT-TM', 'MT-TW', 'MT-TA', 'MT-TN', 'MT-TC', 'MT-TY', 'MT-TS1', 'MT-TD', 'MT-TK', 'MT-TG', 'MT-TR', 'MT-TH', 'MT-TS2', 'MT-TL2', 'MT-TE', 'MT-TT', 'MT-TP'] },
          { name: '2 ribosomal RNA genes', chips: ['MT-RNR1', 'MT-RNR2'] },
        ],
        note: 'Examples of conditions: MELAS (mitochondrial encephalomyopathy, lactic acidosis and stroke-like episodes), MERRF (myoclonic epilepsy with ragged-red fibers), LHON (Leber hereditary optic neuropathy), NARP (neuropathy, ataxia and retinitis pigmentosa), Kearns-Sayre syndrome and maternally inherited Leigh syndrome.',
      },
    },
    hr: {
      title: 'Sekvenciranje mitohondrijske DNA',
      short: 'Svih 37 mitohondrijskih gena pročitanih u cijelosti, uz procjenu heteroplazmije, kao dodatak sekvenciranju cijelog genoma.',
      kicker: 'Dijagnostičko testiranje · Genom staničnih elektrana',
      tag: 'mtDNA',
      lead: 'Mitohondriji proizvode energiju od koje žive naše stanice. Imaju vlastiti mali genom, koji se nasljeđuje isključivo od majke.',
      introLabel: 'Mitohondrijska DNA',
      intro:
        '<p>Mitohondrijska DNA (engl. mitochondrial DNA, mtDNA) kružna je molekula od 16.569 parova baza koja nosi 37 gena ključnih za proizvodnju energije. Sekvenciranjem se čita cijela mtDNA i procjenjuje udio mitohondrija koji nose varijantu (heteroplazmija), što pomaže objasniti zašto se težina bolesti može razlikovati čak i unutar iste obitelji.</p>',
      significance:
        '<p>Varijante u mtDNA uzrokuju bolesti koje najčešće zahvaćaju organe s velikim energetskim potrebama: mozak, mišiće, srce, oči, uši i endokrine žlijezde. Dijagnoza usmjerava praćenje, izbjegavanje određenih lijekova i savjetovanje o prijenosu s majke na djecu. Analiza je dostupna kao dodatak sekvenciranju cijelog genoma.</p>',
      when: ['Mišićna slabost', 'Nepodnošenje tjelesnog napora', 'Epileptički napadaji', 'Srčane tegobe', 'Spuštene vjeđe', 'Gubitak vida ili sluha', 'Problemi s ravnotežom', 'Šećerna bolest', 'Neobjašnjeni simptomi koji zahvaćaju više organa, osobito uz obrazac nasljeđivanja po majci'],
      whenCols: true,
      blocks: [
        {
          type: 'mtgenome',
          label: 'Mitohondrijski genom',
          center: 'parova baza',
          legend: ['gena koji kodiraju proteine', 'gena za transportnu RNA (ribonukleinska kiselina)', 'gena za ribosomsku RNA'],
          note: 'Udjeli u krugu odgovaraju broju gena (ukupno 37).',
        },
      ],
      panel: {
        count: '37',
        countLabel: 'mitohondrijskih gena, pročitanih u cijelosti',
        chipGroups: [
          { name: '13 gena koji kodiraju proteine', chips: ['MT-ND1', 'MT-ND2', 'MT-ND3', 'MT-ND4', 'MT-ND4L', 'MT-ND5', 'MT-ND6', 'MT-CO1', 'MT-CO2', 'MT-CO3', 'MT-ATP6', 'MT-ATP8', 'MT-CYB'] },
          { name: '22 gena za transportnu RNA', chips: ['MT-TF', 'MT-TV', 'MT-TL1', 'MT-TI', 'MT-TQ', 'MT-TM', 'MT-TW', 'MT-TA', 'MT-TN', 'MT-TC', 'MT-TY', 'MT-TS1', 'MT-TD', 'MT-TK', 'MT-TG', 'MT-TR', 'MT-TH', 'MT-TS2', 'MT-TL2', 'MT-TE', 'MT-TT', 'MT-TP'] },
          { name: '2 gena za ribosomsku RNA', chips: ['MT-RNR1', 'MT-RNR2'] },
        ],
        note: 'Primjeri bolesti: MELAS (mitohondrijska encefalomiopatija, laktacidoza i epizode nalik moždanom udaru), MERRF (mioklona epilepsija s razdrapanim crvenim vlaknima), LHON (Leberova nasljedna optička neuropatija), NARP (neuropatija, ataksija i retinitis pigmentosa), Kearns-Sayreov sindrom i Leighov sindrom koji se nasljeđuje po majci.',
      },
    },
  },

  // ───────────────────────── 03 REPRODUCTIVE ─────────────────────────
  {
    slug: 'carrier-screening',
    area: 'reproductive',
    related: ['genome4all', 'reproductive-genetics', 'family-testing'],
    en: {
      title: 'Carrier screening for parents',
      short: 'A 303-gene panel that estimates the chance of passing a serious recessive or X-linked condition to a child.',
      kicker: 'Reproductive & family genetics · Planning a family, informed',
      tag: 'Genome4All',
      lead: 'Any of us can be a healthy carrier of a hereditary disease without knowing it. Carriers have no symptoms, but if both partners carry a change in the same gene, their child can be affected.',
      introLabel: 'Carrier screening virtual panel',
      intro:
        '<p>Carrier screening analyzes 303 genes linked to autosomal recessive and X-linked conditions to estimate the likelihood that prospective parents could pass a serious genetic disease on to their child. It is one of the three virtual panels in the Genome4All proactive package.</p>',
      significance:
        '<p>Knowing your carrier status before pregnancy gives you time to make informed reproductive decisions together with your genetic counselor and gynecologist. If one partner is found to be a carrier, testing the other partner is essential, since the risk to a child arises only when both carry a change in the same gene.</p>',
      when: [
        'Couples planning a pregnancy, ideally before conception',
        'Pregnancy loss with no other known cause',
        'Ancestry from a population with a higher carrier frequency for certain diseases',
        'A family member with a hereditary disease',
        'Partners who are blood relatives',
      ],
      blocks: [
        {
          type: 'inheritance',
          ar: {
            label: 'Autosomal recessive inheritance',
            father: 'Carrier father',
            mother: 'Carrier mother',
            children: ['affected', 'carrier', 'carrier', 'not a carrier'],
            note: 'When both parents carry a change in the same gene, these chances apply to every pregnancy. A half-filled symbol marks a healthy carrier, and a diamond marks a child of either sex.',
          },
          xl: {
            label: 'X-linked recessive inheritance',
            father: 'Unaffected father',
            mother: 'Carrier mother',
            children: ['son, affected', 'son, unaffected', 'daughter, carrier', 'daughter, not a carrier'],
            note: 'Each son of a carrier mother has a 50% chance of being affected, and each daughter a 50% chance of being a carrier. Squares indicate males, circles females, and a central dot a healthy carrier female.',
          },
        },
      ],
      panel: {
        count: '303',
        countLabel: 'genes in the panel',
        groups: [
          { name: 'Cystic fibrosis', genes: 'CFTR' },
          { name: 'Spinal muscular atrophy', genes: 'SMN1' },
          { name: 'Medium-chain acyl-CoA dehydrogenase deficiency', genes: 'ACADM' },
          { name: 'Very-long-chain acyl-CoA dehydrogenase deficiency', genes: 'ACADVL' },
          { name: 'X-linked adrenoleukodystrophy', genes: 'ABCD1' },
          { name: 'Hereditary fructose intolerance', genes: 'ALDOB' },
          { name: 'Glycogen storage disease type III', genes: 'AGL' },
          { name: 'Hypophosphatasia', genes: 'ALPL' },
          { name: 'Adenosine deaminase deficiency', genes: 'ADA' },
          { name: 'Alström syndrome', genes: 'ALMS1' },
        ],
        note: 'A negative result greatly lowers, but cannot completely exclude, the chance of a genetic condition in a child.',
      },
    },
    hr: {
      title: 'Probir na nositeljstvo za buduće roditelje',
      short: 'Panel od 303 gena kojim se procjenjuje vjerojatnost prijenosa teške recesivne ili X-vezane bolesti na dijete.',
      kicker: 'Reproduktivna i obiteljska genetika · Informirano planiranje obitelji',
      tag: 'Genome4All',
      lead: 'Svatko od nas može biti zdrav nositelj nasljedne bolesti, a da to ne zna. Nositelji nemaju simptome, ali ako oba partnera nose promjenu u istom genu, njihovo dijete može oboljeti.',
      introLabel: 'Virtualni panel za probir nositelja',
      intro:
        '<p>Probir na nositeljstvo analizira 303 gena povezana s autosomno recesivnim i X-vezanim bolestima kako bi se procijenila vjerojatnost da budući roditelji djetetu prenesu tešku genetičku bolest. Jedan je od triju virtualnih panela u proaktivnom paketu Genome4All.</p>',
      significance:
        '<p>Poznavanje statusa nositeljstva prije trudnoće daje vam vremena da zajedno s genetičkim savjetnikom i ginekologom donesete informirane reproduktivne odluke. Ako se utvrdi da je jedan partner nositelj, ključno je testirati i drugoga, jer rizik za dijete postoji tek kada oba nose promjenu u istom genu.</p>',
      when: [
        'Parovi koji planiraju trudnoću, idealno prije začeća',
        'Gubitak trudnoće bez drugog poznatog uzroka',
        'Podrijetlo iz populacije s višom učestalošću nositelja određenih bolesti',
        'Član obitelji s nasljednom bolešću',
        'Partneri u krvnom srodstvu',
      ],
      blocks: [
        {
          type: 'inheritance',
          ar: {
            label: 'Autosomno recesivno nasljeđivanje',
            father: 'Otac nositelj',
            mother: 'Majka nositeljica',
            children: ['oboljelo', 'nositelj', 'nositelj', 'nije nositelj'],
            note: 'Kada su oba roditelja nositelji promjene u istom genu, vjerojatnosti vrijede za svaku trudnoću. Polovično ispunjen simbol označava zdravog nositelja, a romb dijete bilo kojeg spola.',
          },
          xl: {
            label: 'X-vezano recesivno nasljeđivanje',
            father: 'Otac zdrav',
            mother: 'Majka nositeljica',
            children: ['sin, obolio', 'sin, zdrav', 'kći, nositeljica', 'kći, nije nositeljica'],
            note: 'Svaki sin majke nositeljice ima 50 % vjerojatnosti da oboli, a svaka kći 50 % vjerojatnosti da bude nositeljica. Kvadrat označava muškarca, krug ženu, a točka zdravu nositeljicu.',
          },
        },
      ],
      panel: {
        count: '303',
        countLabel: 'gena u panelu',
        groups: [
          { name: 'Cistična fibroza', genes: 'CFTR' },
          { name: 'Spinalna mišićna atrofija', genes: 'SMN1' },
          { name: 'Nedostatak acil-CoA-dehidrogenaze srednjih lanaca', genes: 'ACADM' },
          { name: 'Nedostatak acil-CoA-dehidrogenaze vrlo dugih lanaca', genes: 'ACADVL' },
          { name: 'X-vezana adrenoleukodistrofija', genes: 'ABCD1' },
          { name: 'Nasljedna nepodnošljivost fruktoze', genes: 'ALDOB' },
          { name: 'Bolest nakupljanja glikogena tipa III', genes: 'AGL' },
          { name: 'Hipofosfatazija', genes: 'ALPL' },
          { name: 'Nedostatak adenozin-deaminaze', genes: 'ADA' },
          { name: 'Alströmov sindrom', genes: 'ALMS1' },
        ],
        note: 'Negativan nalaz znatno smanjuje, ali ne može u potpunosti isključiti vjerojatnost genetičke bolesti u djeteta.',
      },
    },
  },
  {
    slug: 'reproductive-genetics',
    area: 'reproductive',
    related: ['carrier-screening', 'family-testing', 'rare-disease-diagnostics'],
    en: {
      title: 'Infertility and pregnancy loss',
      short: 'A 2,881-gene panel covering sperm and egg function, hormonal regulation, thrombophilia and causes of pregnancy loss.',
      kicker: 'Reproductive & family genetics · Infertility and pregnancy loss',
      tag: 'Genome4All',
      lead: 'Genes play a part in many cases of infertility and recurrent pregnancy loss. Finding the cause can guide treatment and protect future pregnancies.',
      introLabel: 'Infertility and pregnancy loss virtual panel',
      intro:
        '<p>The comprehensive virtual panel for infertility and pregnancy loss covers 2,881 genes essential to the development and function of sperm and eggs and to the hormonal regulation of fertility, as well as genes associated with inherited blood clotting disorders (thrombophilias) and severe genetic conditions that can lead to pregnancy loss.</p>',
      significance:
        '<p>A genetic diagnosis can explain infertility or repeated losses, guide the choice of assisted reproduction (for example, intracytoplasmic sperm injection or preimplantation genetic testing), reveal thrombophilia that can be managed in pregnancy, and clarify the risk for future pregnancies and for relatives.</p>',
      when: [
        'Two or more pregnancy losses',
        'Infertility without a clear cause in either partner',
        'Absent or very low sperm count, or abnormal sperm',
        'Premature ovarian insufficiency, poor egg quality or repeated in vitro fertilization (IVF) failure',
        'Recurrent molar pregnancy or thrombosis in the family',
      ],
      aside: {
        label: 'Family (cascade) testing',
        html: '<p>When a pathogenic variant is found in one person, close relatives can be tested for that single variant. The test is quick and targeted, and first-degree relatives may have up to a 50% chance of carrying it, so they can take preventive steps in time.</p>',
      },
      panel: {
        count: '2,881',
        countLabel: 'genes in the panel',
        groups: [
          { name: 'Male infertility and sperm function', genes: 'AR, TEX11, TEX14, DPY19L2, AURKC, SPATA16, CATSPER1, PLCZ1, CFTR, DNAH1' },
          { name: 'Ovarian function', genes: 'FSHR, LHCGR, FOXL2, GDF9, MCM8, MCM9, STAG3, SYCE1, HFM1, MEIOB' },
          { name: 'Oocyte maturation and early development', genes: 'TUBB8, PATL2, WEE2, ZP1, ZP2, PADI6, TLE6' },
          { name: 'Recurrent molar pregnancy', genes: 'NLRP7, KHDC3L' },
          { name: 'Hormonal regulation', genes: 'GNRHR, KISS1R, ANOS1, FSHB, LHB' },
          { name: 'Inherited thrombophilia', genes: 'F2, F5, SERPINC1, PROC, PROS1' },
        ],
        note: 'Chromosome analysis (karyotype) of both partners and of pregnancy tissue remains part of the evaluation of recurrent pregnancy loss.',
      },
    },
    hr: {
      title: 'Neplodnost i gubitak trudnoće',
      short: 'Panel od 2.881 gena za funkciju spermija i jajnih stanica, hormonsku regulaciju, trombofilije i uzroke gubitka trudnoće.',
      kicker: 'Reproduktivna i obiteljska genetika · Neplodnost i gubitak trudnoće',
      tag: 'Genome4All',
      lead: 'Geni imaju ulogu u mnogim slučajevima neplodnosti i ponavljanih gubitaka trudnoće. Pronalazak uzroka može usmjeriti liječenje i zaštititi buduće trudnoće.',
      introLabel: 'Virtualni panel za neplodnost i gubitak trudnoće',
      intro:
        '<p>Sveobuhvatni virtualni panel za neplodnost i gubitak trudnoće obuhvaća ukupno 2.881 gen, među kojima su geni ključni za razvoj i funkciju spermija i jajnih stanica te hormonsku regulaciju plodnosti, kao i geni povezani s nasljednim poremećajima zgrušavanja krvi (trombofilijama) i teškim genetičkim bolestima koje mogu dovesti do gubitka trudnoće.</p>',
      significance:
        '<p>Genetička dijagnoza može objasniti neplodnost ili ponavljane gubitke, usmjeriti izbor postupka medicinski pomognute oplodnje (primjerice intracitoplazmatske injekcije spermija ili preimplantacijskoga genetičkog testiranja), otkriti trombofiliju koja se u trudnoći može liječiti te razjasniti rizik za buduće trudnoće i za članove obitelji.</p>',
      when: [
        'Dva ili više gubitaka trudnoće',
        'Neplodnost bez jasnog uzroka u bilo kojeg od partnera',
        'Odsutnost spermija, vrlo mali broj spermija ili abnormalni spermiji',
        'Prijevremena insuficijencija jajnika, loša kvaliteta jajnih stanica ili ponavljani neuspjesi izvantjelesne oplodnje (engl. in vitro fertilization, IVF)',
        'Ponavljana molarna trudnoća ili tromboza u obitelji',
      ],
      aside: {
        label: 'Obiteljsko (kaskadno) testiranje',
        html: '<p>Kada se u jedne osobe pronađe patogena varijanta, bliski srodnici mogu se testirati samo na tu varijantu. Test je brz i ciljan, a srodnici u prvom koljenu mogu imati do 50 % vjerojatnosti da je nose, pa na vrijeme mogu poduzeti preventivne mjere.</p>',
      },
      panel: {
        count: '2.881',
        countLabel: 'gen u panelu',
        groups: [
          { name: 'Muška neplodnost i funkcija spermija', genes: 'AR, TEX11, TEX14, DPY19L2, AURKC, SPATA16, CATSPER1, PLCZ1, CFTR, DNAH1' },
          { name: 'Funkcija jajnika', genes: 'FSHR, LHCGR, FOXL2, GDF9, MCM8, MCM9, STAG3, SYCE1, HFM1, MEIOB' },
          { name: 'Sazrijevanje jajne stanice i rani razvoj', genes: 'TUBB8, PATL2, WEE2, ZP1, ZP2, PADI6, TLE6' },
          { name: 'Ponavljana molarna trudnoća', genes: 'NLRP7, KHDC3L' },
          { name: 'Hormonska regulacija', genes: 'GNRHR, KISS1R, ANOS1, FSHB, LHB' },
          { name: 'Nasljedna trombofilija', genes: 'F2, F5, SERPINC1, PROC, PROS1' },
        ],
        note: 'Analiza kromosoma (kariotip) obaju partnera i tkiva iz trudnoće i dalje je dio obrade ponavljanih gubitaka trudnoće.',
      },
    },
  },
  {
    slug: 'family-testing',
    area: 'reproductive',
    related: ['hereditary-cancer', 'sudden-cardiac-death', 'carrier-screening'],
    en: {
      title: 'Family (cascade) testing',
      short: 'Quick, targeted testing of relatives for a variant already found in the family.',
      kicker: 'Reproductive & family genetics · Cascade family testing',
      lead: 'Once a pathogenic variant is found in one person, the answer can protect the whole family.',
      introLabel: 'How it works',
      intro:
        '<p>When a pathogenic variant is found in one person, close relatives can be tested for that single variant. The test is quick and targeted, and first-degree relatives may have up to a 50% chance of carrying it, so they can take preventive steps in time.</p>',
      significance:
        '<p>Targeted testing of relatives allows timely prevention and early detection: regular follow-up, risk-reducing measures and informed family planning for those who carry the variant, and reassurance for those who do not.</p>',
      when: [
        'A pathogenic or likely pathogenic variant has been found in a relative',
        'Sudden cardiac death, early cancer or a hereditary disease has been explained genetically in the family',
        'Parents of a child in whom a variant has been found',
      ],
      blocks: [
        {
          type: 'concept',
          label: 'Key concept',
          title: 'The role of parental testing',
          html: '<p>Targeted testing of the parents for a variant found in an affected child shows whether the variant was inherited or arose anew (de novo). A de novo variant in a child with a matching clinical picture supports pathogenicity, while a variant inherited from a healthy parent points toward a benign significance in dominant conditions with complete penetrance. In recessive conditions, testing shows whether two variants lie on different copies of the gene. In this way, a variant of uncertain significance (VUS) can often be reclassified.</p>',
        },
      ],
    },
    hr: {
      title: 'Obiteljsko (kaskadno) testiranje',
      short: 'Brzo, ciljano testiranje srodnika na varijantu koja je već pronađena u obitelji.',
      kicker: 'Reproduktivna i obiteljska genetika · Kaskadno testiranje obitelji',
      lead: 'Kada se patogena varijanta pronađe u jedne osobe, odgovor može zaštititi cijelu obitelj.',
      introLabel: 'Kako se provodi',
      intro:
        '<p>Kada se u jedne osobe pronađe patogena varijanta, bliski srodnici mogu se testirati samo na tu varijantu. Test je brz i ciljan, a srodnici u prvom koljenu mogu imati do 50 % vjerojatnosti da je nose, pa na vrijeme mogu poduzeti preventivne mjere.</p>',
      significance:
        '<p>Ciljano testiranje srodnika omogućuje pravodobnu prevenciju i rano otkrivanje: redovito praćenje, mjere smanjenja rizika i informirano planiranje obitelji za one koji nose varijantu te sigurnost za one koji je ne nose.</p>',
      when: [
        'U srodnika je pronađena patogena ili vjerojatno patogena varijanta',
        'Iznenadna srčana smrt, rani rak ili nasljedna bolest u obitelji genetički su razjašnjeni',
        'Roditelji djeteta u kojeg je pronađena varijanta',
      ],
      blocks: [
        {
          type: 'concept',
          label: 'Ključni pojam',
          title: 'Uloga testiranja roditelja',
          html: '<p>Ciljanim testiranjem roditelja na varijantu pronađenu u oboljelog djeteta utvrđuje se je li ona naslijeđena ili novonastala (de novo). Novonastala varijanta uz odgovarajuću kliničku sliku podupire patogenost, a varijanta naslijeđena od zdravog roditelja kod dominantnih bolesti s potpunom penetrantnošću upućuje na benigni značaj. Kod recesivnih bolesti testiranje pokazuje nalaze li se dvije varijante na različitim kopijama gena. Tako se varijanta nejasnog značenja (VUS) često može reklasificirati.</p>',
        },
      ],
    },
  },

  // ───────────────────────── 04 ONCOLOGY ─────────────────────────
  {
    slug: 'tumor-tissue-sequencing',
    area: 'oncology',
    related: ['liquid-biopsy', 'hereditary-cancer'],
    en: {
      title: 'Tumor tissue sequencing',
      short: 'Whole exome plus whole transcriptome sequencing of tumor tissue to find targetable changes.',
      kicker: 'Precision oncology · Molecular profiling of tumor tissue',
      lead: 'Two tumors that look the same under the microscope can be driven by entirely different genetic changes.',
      introLabel: 'Tumor exome sequencing',
      intro:
        '<p>Tumor tissue obtained by biopsy or surgery is routinely preserved as formalin-fixed, paraffin-embedded (FFPE) tissue. From this tumor tissue we perform whole exome sequencing (WES) of tumor DNA, covering about 19,000 protein-coding genes, together with whole transcriptome sequencing of tumor RNA.</p>',
      significance:
        '<p>The analysis identifies acquired (somatic) changes that drive tumor growth and that may be matched to approved targeted therapies or clinical trials. RNA sequencing adds information on gene fusions and gene activity. For example, tumors with <span class="gene">BRCA1</span> or <span class="gene">BRCA2</span> changes may respond to poly(ADP-ribose) polymerase (PARP) inhibitors such as olaparib. A finding that suggests an inherited variant is confirmed by germline testing from blood.</p>',
      when: [
        'Advanced or metastatic cancer, ideally at diagnosis',
        'Rare tumors, or when standard treatment options are exhausted',
        'Cancer of unknown primary site',
        'When enough tumor tissue is available',
      ],
      aside: {
        label: 'Tumor suppressor genes and oncogenes',
        html: '<p>Oncogenes work like an accelerator: when altered, they push cells to keep dividing. Tumor suppressor genes work like brakes: when lost, growth runs unchecked. Most cancers involve both, and many targeted medicines are designed against specific oncogene changes.</p>',
      },
      blocks: [
        {
          type: 'figure',
          src: '/img/histology-en.webp',
          alt: 'Two tumors with similar appearance under the microscope but different genetic profiles: one with an EGFR change, the other with a KRAS change',
          caption: 'Histologically similar. Molecularly different. Molecular profiling identifies the driving changes so that treatment can be tailored to the tumor itself.',
          dark: true,
        },
      ],
      panel: {
        count: '≈19,000',
        countLabel: 'genes (DNA) plus the transcriptome (RNA)',
        chips: ['EGFR', 'ALK', 'ROS1', 'RET', 'MET', 'KRAS', 'NRAS', 'BRAF', 'ERBB2 (HER2)', 'PIK3CA', 'AKT1', 'PTEN', 'TP53', 'RB1', 'APC', 'BRCA1', 'BRCA2', 'ATM', 'PALB2', 'CHEK2', 'IDH1', 'IDH2', 'FGFR1', 'FGFR2', 'FGFR3', 'NTRK1', 'NTRK2', 'NTRK3', 'KIT', 'PDGFRA', 'ESR1', 'CDKN2A', 'STK11', 'SMAD4', 'MLH1', 'MSH2', 'MSH6', 'PMS2', 'POLE', 'NF1'],
        note: '<strong>How to arrange it:</strong> schedule a genetic counseling consultation and bring the tumor tissue sample embedded in a paraffin block (formalin-fixed, paraffin-embedded, FFPE), which you can request from the pathology department.',
      },
    },
    hr: {
      title: 'Sekvenciranje tumorskog tkiva',
      short: 'Sekvenciranje eksoma i cijelog transkriptoma tumorskog tkiva radi pronalaska promjena za ciljanu terapiju.',
      kicker: 'Precizna onkologija · Molekularno profiliranje tumorskog tkiva',
      lead: 'Dva tumora koja pod mikroskopom izgledaju jednako mogu biti potaknuta potpuno različitim genetičkim promjenama.',
      introLabel: 'Sekvenciranje tumorskog eksoma',
      intro:
        '<p>Tumorsko tkivo uzeto biopsijom ili operacijom rutinski se čuva fiksacijom u formalinu i uklapanjem u parafin (engl. formalin-fixed paraffin-embedded, FFPE). Iz tog tumorskog tkiva provodimo sekvenciranje eksoma (engl. whole exome sequencing, WES) tumorske DNA, koje obuhvaća oko 19.000 gena koji kodiraju proteine, zajedno sa sekvenciranjem cijelog transkriptoma tumorske RNA.</p>',
      significance:
        '<p>Analiza otkriva stečene (somatske) promjene koje potiču rast tumora i za koje mogu postojati odobrene ciljane terapije ili klinička ispitivanja. Sekvenciranje RNA donosi podatke o fuzijama gena i aktivnosti gena. Primjerice, tumori s promjenama u genu <span class="gene">BRCA1</span> ili <span class="gene">BRCA2</span> mogu odgovoriti na inhibitore poli(ADP-riboza)-polimeraze (engl. poly(ADP-ribose) polymerase, PARP), kao što je olaparib. Nalaz koji upućuje na nasljednu varijantu provjerava se germinativnim testiranjem iz krvi.</p>',
      when: [
        'Uznapredovali ili metastatski rak, idealno pri postavljanju dijagnoze',
        'Rijetki tumori ili kada su standardne mogućnosti liječenja iscrpljene',
        'Rak nepoznatog primarnog sijela',
        'Kada je dostupno dovoljno tumorskog tkiva',
      ],
      aside: {
        label: 'Tumor-supresorski geni i onkogeni',
        html: '<p>Onkogeni djeluju poput papučice gasa: kada su promijenjeni, potiču stanice na neprestano dijeljenje. Tumor-supresorski geni djeluju poput kočnice: kada se izgube, rast izmiče kontroli. Većina tumora uključuje oboje, a mnogi su ciljani lijekovi osmišljeni protiv specifičnih promjena onkogena.</p>',
      },
      blocks: [
        {
          type: 'figure',
          src: '/img/histology-hr.webp',
          alt: 'Dva tumora sličnog izgleda pod mikroskopom, ali različitog genetičkog profila: jedan s promjenom u genu EGFR, drugi s promjenom u genu KRAS',
          caption: 'Histološki slični. Molekularno različiti. Molekularno profiliranje identificira promjene koje potiču rast kako bi se liječenje prilagodilo samom tumoru.',
          dark: true,
        },
      ],
      panel: {
        count: '≈19.000',
        countLabel: 'gena (DNA) uz transkriptom (RNA)',
        chips: ['EGFR', 'ALK', 'ROS1', 'RET', 'MET', 'KRAS', 'NRAS', 'BRAF', 'ERBB2 (HER2)', 'PIK3CA', 'AKT1', 'PTEN', 'TP53', 'RB1', 'APC', 'BRCA1', 'BRCA2', 'ATM', 'PALB2', 'CHEK2', 'IDH1', 'IDH2', 'FGFR1', 'FGFR2', 'FGFR3', 'NTRK1', 'NTRK2', 'NTRK3', 'KIT', 'PDGFRA', 'ESR1', 'CDKN2A', 'STK11', 'SMAD4', 'MLH1', 'MSH2', 'MSH6', 'PMS2', 'POLE', 'NF1'],
        note: '<strong>Kako se naručiti:</strong> dogovorite genetičko savjetovanje i donesite uzorak tumorskog tkiva uklopljenog u parafinski blok (engl. formalin-fixed paraffin-embedded, FFPE), koji možete zatražiti na odjelu patologije.',
      },
    },
  },
  {
    slug: 'liquid-biopsy',
    area: 'oncology',
    related: ['tumor-tissue-sequencing', 'hereditary-cancer'],
    en: {
      title: 'Liquid biopsy',
      short: 'Circulating tumor DNA from a blood draw: 206 genes and 206 transcripts, repeatable over time.',
      kicker: 'Precision oncology · Circulating tumor DNA',
      tag: 'ctDNA',
      lead: 'Tumors shed small fragments of their DNA into the bloodstream. Liquid biopsy captures them from an ordinary blood draw, with no needle placed in the tumor.',
      introLabel: 'Liquid biopsy',
      intro:
        '<p>Liquid biopsy analyzes circulating tumor DNA (ctDNA) from a blood sample drawn into a tube designed for this purpose. The assay covers 206 genes, oncogenes and tumor suppressor genes, at the DNA level, and 206 transcripts at the RNA level. Modern liquid biopsy assays may need only about 20 to 30 ng of cell-free DNA (0.000000020 to 0.000000030 g) to detect genetic alterations at very low levels.</p>',
      significance:
        '<p>It is non-invasive and can be repeated, so the genetic profile of the tumor can be followed over time. This helps detect resistance to treatment and disease progression early, and supports timely adjustment of therapy. Falling ctDNA levels suggest that treatment is working, while new mutations or rising levels can signal recurrence, often before it is visible on radiologic imaging.</p>',
      when: [
        'A tissue biopsy is not possible, too risky or insufficient',
        'Metastatic disease',
        'Progression during targeted therapy, to look for resistance',
        'Monitoring the response during treatment',
      ],
      aside: {
        label: 'Good to know',
        html: '<p>Some tumors release little DNA into the blood. A negative liquid biopsy therefore does not rule out a targetable change; tumor tissue testing remains the gold standard and is still preferred when suitable tissue is available.</p>',
      },
      panel: {
        count: '206',
        countLabel: 'genes (DNA) and 206 transcripts (RNA)',
        chips: ['EGFR', 'ALK', 'ROS1', 'RET', 'MET', 'KRAS', 'NRAS', 'BRAF', 'ERBB2 (HER2)', 'PIK3CA', 'AKT1', 'PTEN', 'TP53', 'RB1', 'BRCA1', 'BRCA2', 'ATM', 'PALB2', 'CHEK2', 'CDK12', 'IDH1', 'IDH2', 'FGFR1', 'FGFR2', 'FGFR3', 'NTRK1', 'NTRK2', 'NTRK3', 'KIT', 'PDGFRA', 'ESR1', 'AR', 'CDKN2A', 'STK11', 'MLH1', 'MSH2', 'MSH6', 'PMS2', 'POLE', 'TERT', 'MYC', 'CCND1', 'CD274 (PD-L1)'],
      },
      afterPanel: [
        {
          type: 'table',
          label: 'Tumor tissue or liquid biopsy?',
          head: ['', 'Tumor tissue (FFPE)', 'Liquid biopsy'],
          rows: [
            ['Sample', 'Tumor tissue from biopsy or surgery', 'Blood, special tube'],
            ['Scope', 'Exome plus transcriptome', '206 genes plus 206 transcripts'],
            ['Best for', 'The most complete profile', 'No tissue available; repeated monitoring'],
          ],
        },
      ],
    },
    hr: {
      title: 'Tekuća biopsija',
      short: 'Cirkulirajuća tumorska DNA iz vađenja krvi: 206 gena i 206 transkripata, uz mogućnost ponavljanja.',
      kicker: 'Precizna onkologija · Cirkulirajuća tumorska DNA',
      tag: 'ctDNA',
      lead: 'Tumori otpuštaju male fragmente svoje DNA u krvotok. Tekuća biopsija hvata ih iz običnog vađenja krvi, bez uvođenja igle u tumor.',
      introLabel: 'Tekuća biopsija',
      intro:
        '<p>Tekuća biopsija analizira cirkulirajuću tumorsku DNA (engl. circulating tumor DNA, ctDNA) iz uzorka krvi uzetog u epruvetu namijenjenu toj svrsi. Test obuhvaća 206 gena, onkogena i tumor-supresorskih gena, na razini DNA te 206 transkripata na razini RNA. Suvremenim testovima tekuće biopsije može biti dovoljno samo oko 20 do 30 ng izvanstanične DNA (0,000000020 do 0,000000030 g) za otkrivanje genetičkih promjena na vrlo niskim razinama.</p>',
      significance:
        '<p>Neinvazivna je i može se ponavljati, pa se genetički profil tumora može pratiti tijekom vremena. To pomaže rano otkriti otpornost na liječenje i napredovanje bolesti te omogućuje pravodobnu prilagodbu terapije. Pad razine ctDNA upućuje na to da liječenje djeluje, a nove mutacije ili porast razine mogu upozoriti na povrat bolesti, često prije nego što postane vidljiv radiološkim pretragama.</p>',
      when: [
        'Biopsija tkiva nije moguća, previše je rizična ili nije dostatna',
        'Metastatska bolest',
        'Napredovanje tijekom ciljane terapije, radi traženja otpornosti',
        'Praćenje odgovora tijekom liječenja',
      ],
      aside: {
        label: 'Dobro je znati',
        html: '<p>Neki tumori otpuštaju malo DNA u krv. Negativna tekuća biopsija stoga ne isključuje promjenu za koju postoji ciljana terapija, a testiranje tumorskog tkiva predstavlja zlatni standard te i dalje ima prednost kada je dostupno odgovarajuće tkivo.</p>',
      },
      panel: {
        count: '206',
        countLabel: 'gena (DNA) i 206 transkripata (RNA)',
        chips: ['EGFR', 'ALK', 'ROS1', 'RET', 'MET', 'KRAS', 'NRAS', 'BRAF', 'ERBB2 (HER2)', 'PIK3CA', 'AKT1', 'PTEN', 'TP53', 'RB1', 'BRCA1', 'BRCA2', 'ATM', 'PALB2', 'CHEK2', 'CDK12', 'IDH1', 'IDH2', 'FGFR1', 'FGFR2', 'FGFR3', 'NTRK1', 'NTRK2', 'NTRK3', 'KIT', 'PDGFRA', 'ESR1', 'AR', 'CDKN2A', 'STK11', 'MLH1', 'MSH2', 'MSH6', 'PMS2', 'POLE', 'TERT', 'MYC', 'CCND1', 'CD274 (PD-L1)'],
      },
      afterPanel: [
        {
          type: 'table',
          label: 'Tumorsko tkivo ili tekuća biopsija?',
          head: ['', 'Tumorsko tkivo (FFPE)', 'Tekuća biopsija'],
          rows: [
            ['Uzorak', 'Tumorsko tkivo iz biopsije ili operacije', 'Krv, posebna epruveta'],
            ['Opseg', 'Eksom uz transkriptom', '206 gena uz 206 transkripata'],
            ['Najbolje za', 'Najpotpuniji profil', 'Tkivo nije dostupno; ponavljano praćenje'],
          ],
        },
      ],
    },
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug)!;
export const servicesInArea = (area: string) => services.filter((s) => s.area === area);
