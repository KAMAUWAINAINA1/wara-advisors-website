/* =============================================================
   WARA — site behaviour
   - FR/EN/ES/SW/ZH language toggle (saved in the browser)
   - sticky header, mobile menu, active-section nav
   - one-time scroll reveal
   - contact form (mailto by default; Formspree-ready)
   ============================================================= */

/* ---- To send the form to your inbox instead of opening the
   visitor's mail app, create a free form at https://formspree.io
   and paste the endpoint below, e.g.
   const FORM_ENDPOINT = "https://formspree.io/f/xxxxxxx";     */
const FORM_ENDPOINT = ""; // leave empty to use the mailto fallback
const CONTACT_EMAIL  = "assistance@wara-advisors.com";

const LANGS = ["fr", "en", "es", "sw", "zh", "it"];
const LANG_LABEL = { fr:"FR", en:"EN", es:"ES", sw:"SW", zh:"中文", it:"IT" };

/* ============ TRANSLATIONS ============ */
const I18N = {
  "meta.title": { fr:"WARA — West Africa Resource Advisors", en:"WARA — West Africa Resource Advisors", es:"WARA — West Africa Resource Advisors", sw:"WARA — West Africa Resource Advisors", zh:"WARA — West Africa Resource Advisors" },
  "meta.desc":  { fr:"Cabinet de conseil spécialisé dans les industries extractives en Afrique : stratégie, opérations, transformation digitale et durabilité.",
                  en:"Advisory firm specialised in Africa's extractive industries: strategy, operations, digital transformation and sustainability.",
                  es:"Firma de consultoría especializada en las industrias extractivas de África: estrategia, operaciones, transformación digital y sostenibilidad.",
                  sw:"Kampuni ya ushauri iliyobobea katika viwanda vya uchimbaji barani Afrika: mkakati, uendeshaji, mabadiliko ya kidijitali na uendelevu.",
                  zh:"专注于非洲采掘业的咨询公司:战略、运营、数字化转型与可持续发展。" },

  "nav.home":{fr:"Accueil",en:"Home",es:"Inicio",sw:"Mwanzo",zh:"首页",it:"Home"},
  "nav.about":{fr:"À propos",en:"About",es:"Nosotros",sw:"Kuhusu",zh:"关于我们",it:"Chi siamo"},
  "nav.services":{fr:"Services",en:"Services",es:"Servicios",sw:"Huduma",zh:"服务",it:"Servizi"},
  "nav.values":{fr:"Nos valeurs",en:"Our values",es:"Nuestros valores",sw:"Maadili yetu",zh:"我们的价值观",it:"I nostri valori"},
  "nav.team":{fr:"Équipe",en:"Team",es:"Equipo",sw:"Timu",zh:"团队",it:"Team"},
  "nav.why":{fr:"Pourquoi WARA",en:"Why WARA",es:"Por qué WARA",sw:"Kwa nini WARA",zh:"为何选择WARA",it:"Perché WARA"},
  "nav.contact":{fr:"Contact",en:"Contact",es:"Contacto",sw:"Wasiliana",zh:"联系我们",it:"Contatti"},
  "nav.cta":{fr:"Nous contacter",en:"Contact us",es:"Contáctenos",sw:"Wasiliana nasi",zh:"联系我们",it:"Contattaci"},

  "hero.eyebrow":{fr:"West Africa Resource Advisors",en:"West Africa Resource Advisors",es:"West Africa Resource Advisors",sw:"West Africa Resource Advisors",zh:"West Africa Resource Advisors",it:"West Africa Resource Advisors"},
  "hero.h1a":{fr:"La valeur",en:"Value",es:"El valor",sw:"Thamani",zh:"价值",it:"Il valore"},
  "hero.h1b":{fr:"au-delà des ressources",en:"beyond resources",es:"más allá de los recursos",sw:"zaidi ya rasilimali",zh:"超越资源本身",it:"oltre le risorse"},
  "hero.lead":{fr:"WARA est un cabinet de conseil spécialisé dans les industries extractives, aux côtés des entreprises, investisseurs et institutions en Afrique et à l'international.",
               en:"WARA is a consulting firm specialised in the extractive industries, working alongside companies, investors and institutions across Africa and internationally.",
               es:"WARA es una firma de consultoría especializada en las industrias extractivas, que acompaña a empresas, inversores e instituciones en África y a nivel internacional.",
               sw:"WARA ni kampuni ya ushauri iliyobobea katika viwanda vya uchimbaji, ikishirikiana na kampuni, wawekezaji na taasisi barani Afrika na kimataifa.",
               zh:"WARA是一家专注于采掘业的咨询公司,与非洲及国际范围内的企业、投资者和机构携手合作。",it:"WARA è una società di consulenza specializzata nelle industrie estrattive, al fianco di aziende, investitori e istituzioni in Africa e a livello internazionale."},
  "hero.cta1":{fr:"Parler à un expert",en:"Talk to an expert",es:"Hablar con un experto",sw:"Zungumza na mtaalam",zh:"咨询专家",it:"Parla con un esperto"},
  "hero.cta2":{fr:"Découvrir nos services",en:"Explore our services",es:"Descubrir nuestros servicios",sw:"Gundua huduma zetu",zh:"了解我们的服务",it:"Scopri i nostri servizi"},

  "pillar.1.t":{fr:"Expertise",en:"Expertise",es:"Experiencia",sw:"Utaalam",zh:"专业能力",it:"Competenza"},
  "pillar.1.d":{fr:"Technique, financière et sectorielle",en:"Technical, financial and sector-specific",es:"Técnica, financiera y sectorial",sw:"Kiufundi, kifedha na kisekta",zh:"技术、财务及行业专长",it:"Tecnica, finanziaria e settoriale"},
  "pillar.2.t":{fr:"Performance",en:"Performance",es:"Desempeño",sw:"Utendaji",zh:"业绩表现",it:"Performance"},
  "pillar.2.d":{fr:"Orientée résultats et données",en:"Results- and data-driven",es:"Orientado a resultados y datos",sw:"Unaoongozwa na matokeo na data",zh:"以结果和数据为导向",it:"Orientata ai risultati e ai dati"},
  "pillar.3.t":{fr:"Transformation",en:"Transformation",es:"Transformación",sw:"Mabadiliko",zh:"转型",it:"Trasformazione"},
  "pillar.3.d":{fr:"Digitale, durable et responsable",en:"Digital, sustainable and responsible",es:"Digital, sostenible y responsable",sw:"Kidijitali, endelevu na yenye uwajibikaji",zh:"数字化、可持续且负责任",it:"Digitale, sostenibile e responsabile"},

  "about.eyebrow":{fr:"Qui sommes-nous",en:"Who we are",es:"Quiénes somos",sw:"Sisi ni nani",zh:"关于我们",it:"Chi siamo"},
  "about.h2":{fr:"Un partenaire du secteur extractif, du terrain à la stratégie",en:"A partner to the extractive sector, from the field to strategy",es:"Un socio del sector extractivo, del terreno a la estrategia",sw:"Mshirika wa sekta ya uchimbaji, kutoka uwandani hadi mkakati",zh:"采掘业的合作伙伴,从现场到战略",it:"Un partner del settore estrattivo, dal campo alla strategia"},
  "about.p1":{fr:"WARA est un cabinet de conseil spécialisé dans les industries extractives, accompagnant entreprises, investisseurs et institutions en Afrique et à l'international.",
              en:"WARA is a consulting firm specialised in the extractive industries, supporting companies, investors and institutions across Africa and internationally.",
              es:"WARA es una firma de consultoría especializada en las industrias extractivas, que apoya a empresas, inversores e instituciones en África y a nivel internacional.",
              sw:"WARA ni kampuni ya ushauri iliyobobea katika viwanda vya uchimbaji, ikisaidia kampuni, wawekezaji na taasisi barani Afrika na kimataifa.",
              zh:"WARA是一家专注于采掘业的咨询公司,为非洲及国际范围内的企业、投资者和机构提供支持。",it:"WARA è una società di consulenza specializzata nelle industrie estrattive, che affianca aziende, investitori e istituzioni in Africa e a livello internazionale."},
  "about.p2":{fr:"Notre approche combine expertise technique, innovation, vision stratégique et transformation digitale pour maximiser la performance et créer une valeur durable.",
              en:"Our approach combines technical expertise, innovation, strategic vision and digital transformation to maximise performance and create lasting value.",
              es:"Nuestro enfoque combina experiencia técnica, innovación, visión estratégica y transformación digital para maximizar el desempeño y crear valor duradero.",
              sw:"Mbinu yetu inachanganya utaalam wa kiufundi, ubunifu, maono ya kimkakati na mabadiliko ya kidijitali ili kuongeza utendaji na kutengeneza thamani ya kudumu.",
              zh:"我们的方法融合技术专长、创新精神、战略远见与数字化转型,以最大化业绩表现并创造持久价值。",it:"Il nostro approccio combina competenza tecnica, innovazione, visione strategica e trasformazione digitale per massimizzare le performance e creare valore duraturo."},
  "about.ambition.t":{fr:"Notre ambition",en:"Our ambition",es:"Nuestra ambición",sw:"Lengo letu",zh:"我们的愿景",it:"La nostra ambizione"},
  "about.ambition.p":{fr:"Être un partenaire de référence dans la transformation des industries extractives en Afrique, en alliant excellence opérationnelle, innovation et responsabilité.",
                      en:"To be a benchmark partner in the transformation of Africa's extractive industries, combining operational excellence, innovation and responsibility.",
                      es:"Ser un socio de referencia en la transformación de las industrias extractivas de África, combinando excelencia operativa, innovación y responsabilidad.",
                      sw:"Kuwa mshirika wa mfano katika mageuzi ya viwanda vya uchimbaji barani Afrika, tukichanganya ubora wa uendeshaji, ubunifu na uwajibikaji.",
                      zh:"成为非洲采掘业转型的标杆合作伙伴,兼具卓越运营、创新精神与责任担当。",it:"Essere un partner di riferimento nella trasformazione delle industrie estrattive in Africa, coniugando eccellenza operativa, innovazione e responsabilità."},

  "svc.eyebrow":{fr:"Notre offre globale",en:"Our integrated offer",es:"Nuestra oferta integral",sw:"Huduma zetu kamili",zh:"我们的综合服务",it:"La nostra offerta globale"},
  "svc.h2":{fr:"Une offre intégrée autour de quatre piliers",en:"An integrated offer built on four pillars",es:"Una oferta integrada en torno a cuatro pilares",sw:"Huduma iliyounganishwa kwa nguzo nne",zh:"基于四大支柱的综合服务体系",it:"Un'offerta integrata su quattro pilastri"},
  "svc.lead":{fr:"Du conseil à l'exécution, nous couvrons l'ensemble de la chaîne de valeur du secteur extractif.",
              en:"From advisory to execution, we cover the entire value chain of the extractive sector.",
              es:"Del asesoramiento a la ejecución, cubrimos toda la cadena de valor del sector extractivo.",
              sw:"Kutoka ushauri hadi utekelezaji, tunashughulikia mnyororo mzima wa thamani wa sekta ya uchimbaji.",
              zh:"从咨询到落地执行,我们覆盖采掘行业的全部价值链。",it:"Dalla consulenza all'esecuzione, copriamo l'intera catena del valore del settore estrattivo."},

  "svc.1.t":{fr:"Conseil technique & opérationnel, formation et développement",en:"Technical & operational advisory, training and development",es:"Asesoramiento técnico y operativo, formación y desarrollo",sw:"Ushauri wa kiufundi na kiuendeshaji, mafunzo na maendeleo",zh:"技术与运营咨询、培训与发展",it:"Consulenza tecnica e operativa, formazione e sviluppo"},
  "svc.1.i1":{fr:"Évaluation des ressources et planification minière",en:"Resource assessment and mine planning",es:"Evaluación de recursos y planificación minera",sw:"Tathmini ya rasilimali na upangaji wa uchimbaji",zh:"资源评估与矿山规划",it:"Valutazione delle risorse e pianificazione mineraria"},
  "svc.1.i2":{fr:"Optimisation de la production et des coûts",en:"Production and cost optimisation",es:"Optimización de la producción y los costes",sw:"Uboreshaji wa uzalishaji na gharama",zh:"生产与成本优化",it:"Ottimizzazione della produzione e dei costi"},
  "svc.1.i3":{fr:"Études de faisabilité et conseil en fusions-acquisitions",en:"Feasibility studies and M&A advisory",es:"Estudios de viabilidad y asesoramiento en fusiones y adquisiciones",sw:"Tafiti za uwezekano na ushauri wa muunganiko na ununuzi",zh:"可行性研究与并购咨询",it:"Studi di fattibilità e consulenza in fusioni e acquisizioni"},
  "svc.1.i4":{fr:"Analyse des conventions minières et contrats avant finalisation",en:"Review of mining conventions and contracts before signing",es:"Análisis de convenios y contratos mineros antes de su firma",sw:"Uchambuzi wa mikataba ya uchimbaji kabla ya kusainiwa",zh:"签约前矿业协议与合同审核",it:"Analisi delle convenzioni minerarie e dei contratti prima della finalizzazione"},
  "svc.1.i5":{fr:"Mise en place des systèmes comptables",en:"Setting up accounting systems",es:"Implantación de sistemas contables",sw:"Uwekaji wa mifumo ya uhasibu",zh:"建立会计核算体系",it:"Implementazione di sistemi contabili"},
  "svc.1.i6":{fr:"Suivi des opérations et performance des sites (budget, prévision, scénarios)",en:"Operations monitoring and site performance (budget, forecast, scenarios)",es:"Seguimiento de operaciones y desempeño de las sedes (presupuesto, previsión, escenarios)",sw:"Ufuatiliaji wa shughuli na utendaji wa maeneo (bajeti, utabiri, matukio)",zh:"运营监控与现场绩效管理(预算、预测、情景分析)",it:"Monitoraggio delle operazioni e delle performance dei siti (budget, previsioni, scenari)"},
  "svc.1.i7":{fr:"Optimisation du working capital",en:"Working-capital optimisation",es:"Optimización del capital circulante",sw:"Uboreshaji wa mtaji wa uendeshaji",zh:"营运资金优化",it:"Ottimizzazione del capitale circolante"},
  "svc.1.i8":{fr:"Formation (finance, fiscalité, RH, leadership, géologie/mine et métallurgie)",en:"Training (finance, tax, HR, leadership, geology/mining and metallurgy)",es:"Formación (finanzas, fiscalidad, RR. HH., liderazgo, geología/minería y metalurgia)",sw:"Mafunzo (fedha, kodi, rasilimali watu, uongozi, jiolojia/uchimbaji na madini)",zh:"培训(财务、税务、人力资源、领导力、地质/采矿及冶金)",it:"Formazione (finanza, fiscalità, risorse umane, leadership, geologia/miniera e metallurgia)"},
  "svc.1.i9":{fr:"Sécurité, santé et efficacité opérationnelle",en:"Safety, health and operational efficiency",es:"Seguridad, salud y eficiencia operativa",sw:"Usalama, afya na ufanisi wa uendeshaji",zh:"安全、健康与运营效率",it:"Sicurezza, salute ed efficienza operativa"},
  "svc.1.i10":{fr:"Gestion du changement",en:"Change management",es:"Gestión del cambio",sw:"Usimamizi wa mabadiliko",zh:"变革管理",it:"Gestione del cambiamento"},

  "svc.2.t":{fr:"Transformation digitale & innovation",en:"Digital transformation & innovation",es:"Transformación digital e innovación",sw:"Mabadiliko ya kidijitali na ubunifu",zh:"数字化转型与创新",it:"Trasformazione digitale e innovazione"},
  "svc.2.i1":{fr:"Digitalisation des opérations",en:"Digitalisation of operations",es:"Digitalización de las operaciones",sw:"Kidijitali kwa shughuli",zh:"运营数字化",it:"Digitalizzazione delle operazioni"},
  "svc.2.i2":{fr:"Systèmes de pilotage et data analytics",en:"Performance-management systems and data analytics",es:"Sistemas de gestión del desempeño y analítica de datos",sw:"Mifumo ya usimamizi wa utendaji na uchambuzi wa data",zh:"绩效管理系统与数据分析",it:"Sistemi di gestione delle performance e analisi dei dati"},
  "svc.2.i3":{fr:"Automatisation des processus financiers et opérationnels",en:"Automation of financial and operational processes",es:"Automatización de los procesos financieros y operativos",sw:"Otomatiki ya michakato ya kifedha na kiuendeshaji",zh:"财务与运营流程自动化",it:"Automazione dei processi finanziari e operativi"},
  "svc.2.i4":{fr:"Solutions innovantes pour la productivité et la traçabilité",en:"Innovative solutions for productivity and traceability",es:"Soluciones innovadoras para la productividad y la trazabilidad",sw:"Suluhu za kibunifu kwa tija na ufuatiliaji",zh:"提升生产力与可追溯性的创新解决方案",it:"Soluzioni innovative per la produttività e la tracciabilità"},
  "svc.2.i5":{fr:"Accompagnement à la transformation organisationnelle",en:"Support for organisational transformation",es:"Acompañamiento en la transformación organizativa",sw:"Msaada katika mabadiliko ya kimuundo",zh:"组织转型支持",it:"Accompagnamento nella trasformazione organizzativa"},
  "svc.2.i6":{fr:"Développement et maintenance de sites web",en:"Website development and maintenance",es:"Desarrollo y mantenimiento de sitios web",sw:"Utengenezaji na matengenezo ya tovuti",zh:"网站开发与维护",it:"Sviluppo e manutenzione di siti web"},

  "svc.3.t":{fr:"Durabilité, ESG & développement local",en:"Sustainability, ESG & local development",es:"Sostenibilidad, ESG y desarrollo local",sw:"Uendelevu, ESG na maendeleo ya ndani",zh:"可持续发展、ESG与本地化发展",it:"Sostenibilità, ESG e sviluppo locale"},
  "svc.3.i1":{fr:"Études d'impact environnemental et social",en:"Environmental and social impact studies",es:"Estudios de impacto ambiental y social",sw:"Tafiti za athari za mazingira na kijamii",zh:"环境与社会影响评估",it:"Studi di impatto ambientale e sociale"},
  "svc.3.i2":{fr:"Mise en conformité et certification (QSE, ISO, etc.)",en:"Compliance and certification (QSE, ISO, etc.)",es:"Cumplimiento y certificación (QSE, ISO, etc.)",sw:"Uzingatiaji na uthibitishaji (QSE, ISO, n.k.)",zh:"合规与认证(QSE、ISO等)",it:"Messa in conformità e certificazione (QSE, ISO, ecc.)"},
  "svc.3.i3":{fr:"Développement du contenu local",en:"Local content development",es:"Desarrollo del contenido local",sw:"Uendelezaji wa maudhui ya ndani",zh:"本地化内容发展",it:"Sviluppo del contenuto locale"},
  "svc.3.i4":{fr:"Intégration des communautés et chaînes de valeur locales",en:"Integration of communities and local value chains",es:"Integración de las comunidades y las cadenas de valor locales",sw:"Ujumuishaji wa jamii na minyororo ya thamani ya ndani",zh:"社区与本地价值链整合",it:"Integrazione delle comunità e delle catene del valore locali"},
  "svc.3.i5":{fr:"Gouvernance responsable et création de valeur durable",en:"Responsible governance and sustainable value creation",es:"Gobernanza responsable y creación de valor sostenible",sw:"Utawala wenye uwajibikaji na uundaji wa thamani endelevu",zh:"负责任治理与可持续价值创造",it:"Governance responsabile e creazione di valore sostenibile"},

  "svc.4.t":{fr:"Conseil financier, stratégique & risques",en:"Financial, strategic & risk advisory",es:"Asesoramiento financiero, estratégico y de riesgos",sw:"Ushauri wa kifedha, kimkakati na wa hatari",zh:"财务、战略与风险咨询",it:"Consulenza finanziaria, strategica e sui rischi"},
  "svc.4.i1":{fr:"Diagnostic financier et restructuration",en:"Financial diagnostics and restructuring",es:"Diagnóstico financiero y reestructuración",sw:"Uchunguzi wa kifedha na urekebishaji",zh:"财务诊断与重组",it:"Diagnosi finanziaria e ristrutturazione"},
  "svc.4.i2":{fr:"Études de rentabilité et d'investissement",en:"Profitability and investment studies",es:"Estudios de rentabilidad e inversión",sw:"Tafiti za faida na uwekezaji",zh:"盈利能力与投资研究",it:"Studi di redditività e investimento"},
  "svc.4.i3":{fr:"Optimisation fiscale et conformité",en:"Tax optimisation and compliance",es:"Optimización fiscal y cumplimiento",sw:"Uboreshaji wa kodi na uzingatiaji",zh:"税务优化与合规",it:"Ottimizzazione fiscale e conformità"},
  "svc.4.i4":{fr:"Audit et optimisation des immobilisations, stocks, working capital et assurances",en:"Audit and optimisation of fixed assets, stock, working capital and insurance",es:"Auditoría y optimización del inmovilizado, existencias, capital circulante y seguros",sw:"Ukaguzi na uboreshaji wa mali za kudumu, hazina, mtaji wa uendeshaji na bima",zh:"固定资产、库存、营运资金及保险的审计与优化",it:"Audit e ottimizzazione di immobilizzazioni, scorte, capitale circolante e assicurazioni"},
  "svc.4.i5":{fr:"Gestion des risques et amélioration des performances",en:"Risk management and performance improvement",es:"Gestión de riesgos y mejora del desempeño",sw:"Usimamizi wa hatari na uboreshaji wa utendaji",zh:"风险管理与绩效提升",it:"Gestione dei rischi e miglioramento delle performance"},
  "svc.4.i6":{fr:"Structuration et mobilisation de financements",en:"Structuring and raising of financing",es:"Estructuración y movilización de financiación",sw:"Upangaji na ukusanyaji wa ufadhili",zh:"融资架构设计与募集",it:"Strutturazione e raccolta di finanziamenti"},
  "svc.4.i7":{fr:"Accompagnement des CEO/CFO en stratégie et pilotage opérationnel",en:"Supporting CEOs/CFOs on strategy and operational management",es:"Acompañamiento a directores generales/financieros en estrategia y gestión operativa",sw:"Msaada kwa Wakurugenzi Wakuu/Wakurugenzi wa Fedha katika mkakati na usimamizi wa uendeshaji",zh:"为CEO/CFO提供战略与运营管理支持",it:"Accompagnamento di CEO/CFO nella strategia e nella gestione operativa"},

  "val.eyebrow":{fr:"Nos valeurs",en:"Our values",es:"Nuestros valores",sw:"Maadili yetu",zh:"我们的价值观",it:"I nostri valori"},
  "val.h2":{fr:"Ce qui guide notre travail",en:"What guides our work",es:"Lo que guía nuestro trabajo",sw:"Kinachoongoza kazi yetu",zh:"指引我们工作的原则",it:"Ciò che guida il nostro lavoro"},
  "val.clients.t":{fr:"Nos clients",en:"Our clients",es:"Nuestros clientes",sw:"Wateja wetu",zh:"我们的客户",it:"I nostri clienti"},
  "val.clients.i1":{fr:"Entreprises minières (majors, juniors, producteurs)",en:"Mining companies (majors, juniors, producers)",es:"Empresas mineras (grandes, junior, productoras)",sw:"Kampuni za uchimbaji (kubwa, ndogo, wazalishaji)",zh:"矿业公司(大型企业、初级勘探公司、生产商)",it:"Aziende minerarie (major, junior, produttori)"},
  "val.clients.i2":{fr:"Investisseurs et institutions financières",en:"Investors and financial institutions",es:"Inversores e instituciones financieras",sw:"Wawekezaji na taasisi za kifedha",zh:"投资者与金融机构",it:"Investitori e istituzioni finanziarie"},
  "val.clients.i3":{fr:"États, régulateurs et agences publiques",en:"Governments, regulators and public agencies",es:"Estados, reguladores y organismos públicos",sw:"Serikali, wasimamizi na mashirika ya umma",zh:"政府、监管机构与公共部门",it:"Stati, enti regolatori e agenzie pubbliche"},
  "val.clients.i4":{fr:"PME locales et partenaires industriels",en:"Local SMEs and industrial partners",es:"Pymes locales y socios industriales",sw:"Biashara ndogo za ndani na washirika wa kiviwanda",zh:"本地中小企业与产业合作伙伴",it:"PMI locali e partner industriali"},
  "val.clients.i5":{fr:"Organisations internationales",en:"International organisations",es:"Organizaciones internacionales",sw:"Mashirika ya kimataifa",zh:"国际组织",it:"Organizzazioni internazionali"},

  "val.value.t":{fr:"Notre valeur ajoutée",en:"Our added value",es:"Nuestro valor añadido",sw:"Thamani tunayoongeza",zh:"我们的附加价值",it:"Il nostro valore aggiunto"},
  "val.value.i1":{fr:"Expertise multidisciplinaire sectorielle",en:"Multidisciplinary sector expertise",es:"Experiencia sectorial multidisciplinar",sw:"Utaalam wa sekta wa fani mbalimbali",zh:"多学科行业专长",it:"Competenza settoriale multidisciplinare"},
  "val.value.i2":{fr:"Approche orientée résultats et données",en:"Results- and data-driven approach",es:"Enfoque orientado a resultados y datos",sw:"Mbinu inayoongozwa na matokeo na data",zh:"以结果和数据为导向的方法",it:"Approccio orientato ai risultati e ai dati"},
  "val.value.i3":{fr:"Maîtrise de l'environnement minier et des réalités locales",en:"Command of the mining environment and local realities",es:"Dominio del entorno minero y de las realidades locales",sw:"Umahiri wa mazingira ya uchimbaji na hali halisi za ndani",zh:"深谙矿业环境与本地实际情况",it:"Padronanza dell'ambiente minerario e delle realtà locali"},
  "val.value.i4":{fr:"Intégration de solutions digitales innovantes",en:"Integration of innovative digital solutions",es:"Integración de soluciones digitales innovadoras",sw:"Ujumuishaji wa suluhu za kidijitali za kibunifu",zh:"整合创新数字解决方案",it:"Integrazione di soluzioni digitali innovative"},
  "val.value.i5":{fr:"Réduction des risques et optimisation des performances",en:"Risk reduction and performance optimisation",es:"Reducción de riesgos y optimización del desempeño",sw:"Kupunguza hatari na kuboresha utendaji",zh:"降低风险并优化绩效",it:"Riduzione dei rischi e ottimizzazione delle performance"},
  "val.value.i6":{fr:"Création de valeur durable et inclusive",en:"Sustainable and inclusive value creation",es:"Creación de valor sostenible e inclusivo",sw:"Uundaji wa thamani endelevu na jumuishi",zh:"可持续且包容性的价值创造",it:"Creazione di valore sostenibile e inclusivo"},

  "val.diff.t":{fr:"Ce qui nous distingue",en:"What sets us apart",es:"Lo que nos distingue",sw:"Kinachotutofautisha",zh:"我们的独特优势",it:"Ciò che ci distingue"},
  "val.diff.intro":{fr:"Une double expertise, opérationnelle et stratégique. WARA intervient :",en:"A dual expertise, operational and strategic. WARA works:",es:"Una doble experiencia, operativa y estratégica. WARA interviene:",sw:"Utaalam wa aina mbili, wa uendeshaji na wa kimkakati. WARA hufanya kazi:",zh:"兼具运营与战略的双重专长。WARA的工作覆盖:",it:"Una doppia competenza, operativa e strategica. WARA interviene:"},
  "val.diff.a.t":{fr:"Sur le terrain",en:"On the ground",es:"Sobre el terreno",sw:"Uwandani",zh:"现场一线",it:"Sul campo"},
  "val.diff.a.d":{fr:"Opérations minières, production, coûts",en:"Mining operations, production, costs",es:"Operaciones mineras, producción, costes",sw:"Shughuli za uchimbaji, uzalishaji, gharama",zh:"矿山运营、生产与成本",it:"Operazioni minerarie, produzione, costi"},
  "val.diff.b.t":{fr:"Au niveau stratégique",en:"At the strategic level",es:"A nivel estratégico",sw:"Katika ngazi ya kimkakati",zh:"战略层面",it:"A livello strategico"},
  "val.diff.b.d":{fr:"Investisseurs, gouvernance, financement",en:"Investors, governance, financing",es:"Inversores, gobernanza, financiación",sw:"Wawekezaji, utawala, ufadhili",zh:"投资者、治理与融资",it:"Investitori, governance, finanziamento"},

  "val.values.t":{fr:"Nos valeurs",en:"Our values",es:"Nuestros valores",sw:"Maadili yetu",zh:"我们的价值观",it:"I nostri valori"},
  "val.values.1":{fr:"Intégrité & transparence",en:"Integrity & transparency",es:"Integridad y transparencia",sw:"Uadilifu na uwazi",zh:"诚信与透明",it:"Integrità e trasparenza"},
  "val.values.2":{fr:"Excellence",en:"Excellence",es:"Excelencia",sw:"Ubora",zh:"卓越",it:"Eccellenza"},
  "val.values.3":{fr:"Innovation & digitalisation",en:"Innovation & digitalisation",es:"Innovación y digitalización",sw:"Ubunifu na kidijitali",zh:"创新与数字化",it:"Innovazione e digitalizzazione"},
  "val.values.4":{fr:"Responsabilité & durabilité",en:"Responsibility & sustainability",es:"Responsabilidad y sostenibilidad",sw:"Uwajibikaji na uendelevu",zh:"责任与可持续性",it:"Responsabilità e sostenibilità"},
  "val.values.5":{fr:"Collaboration & partenariats",en:"Collaboration & partnerships",es:"Colaboración y alianzas",sw:"Ushirikiano na ubia",zh:"协作与合作伙伴关系",it:"Collaborazione e partnership"},
  "val.values.6":{fr:"Développement local",en:"Local development",es:"Desarrollo local",sw:"Maendeleo ya ndani",zh:"本地发展",it:"Sviluppo locale"},

  "team.eyebrow":{fr:"Équipe dirigeante & pool d'experts",en:"Leadership team & expert pool",es:"Equipo directivo y red de expertos",sw:"Timu ya uongozi na kundi la wataalam",zh:"领导团队与专家库",it:"Team dirigenziale e pool di esperti"},
  "team.h2":{fr:"Des dirigeants aguerris, un réseau d'experts",en:"Seasoned leaders, a network of experts",es:"Directivos experimentados, una red de expertos",sw:"Viongozi wenye uzoefu, mtandao wa wataalam",zh:"经验丰富的领导者,广泛的专家网络",it:"Dirigenti esperti, una rete di esperti"},

  "team.1.role":{fr:"PDG et fondateur",en:"CEO and Founder",es:"CEO y fundador",sw:"Mkurugenzi Mtendaji na Mwanzilishi",zh:"首席执行官兼创始人",it:"CEO e Fondatore"},
  "team.1.bio":{fr:"Plus de 33 ans d'expérience dans l'industrie minière, avec une expertise en finance, fiscalité et optimisation des opérations. Diplômé de HEC Liège (Belgique) et inscrit à l'ordre des Experts-Comptables de Zambie, il a occupé des postes de direction (CFO et DG par intérim) au sein de groupes internationaux tels qu'AngloGold Ashanti, First Quantum Minerals, Endeavour Mining et ArcelorMittal. Il a piloté des opérations dans plusieurs pays africains, générant des gains significatifs. Reconnu pour son leadership et sa capacité de négociation, il a participé à l'élaboration de plusieurs conventions minières, de la phase de construction à la phase opérationnelle, en juridictions francophone et anglophone.",
                en:"Over 33 years' experience in the mining industry, with expertise in finance, taxation and operational optimisation. A graduate of HEC Liège (Belgium) and a member of the Institute of Chartered Accountants of Zambia, he has held leadership roles (interim CFO and MD) within international groups such as AngloGold Ashanti, First Quantum Minerals, Endeavour Mining and ArcelorMittal. He has led operations across several African countries, generating significant gains. Recognised for his leadership and negotiation skills, he has contributed to several mining conventions, from the construction phase through to operations, in both Francophone and Anglophone jurisdictions.",
                es:"Más de 33 años de experiencia en la industria minera, con especialización en finanzas, fiscalidad y optimización de las operaciones. Licenciado por HEC Lieja (Bélgica) y miembro del Colegio de Censores Jurados de Cuentas de Zambia, ha ocupado puestos de dirección (director financiero y director general interinos) en grupos internacionales como AngloGold Ashanti, First Quantum Minerals, Endeavour Mining y ArcelorMittal. Ha dirigido operaciones en varios países africanos, generando ganancias significativas. Reconocido por su liderazgo y su capacidad de negociación, ha participado en la elaboración de varios convenios mineros, desde la fase de construcción hasta la de operación, en jurisdicciones francófonas y anglófonas.",
                sw:"Zaidi ya miaka 33 ya uzoefu katika sekta ya uchimbaji, akiwa na utaalam wa fedha, kodi na uboreshaji wa shughuli. Ni mhitimu wa HEC Liège (Ubelgiji) na mwanachama wa chama cha Wahasibu wa Zambia, ameshika nyadhifa za uongozi (Mkurugenzi wa Fedha na Mkurugenzi Mkuu wa muda) katika makampuni ya kimataifa kama AngloGold Ashanti, First Quantum Minerals, Endeavour Mining na ArcelorMittal. Ameongoza shughuli katika nchi kadhaa za Afrika, akizalisha faida kubwa. Anajulikana kwa uongozi na uwezo wake wa majadiliano, na ameshiriki katika kuandaa mikataba kadhaa ya uchimbaji, kuanzia awamu ya ujenzi hadi awamu ya uendeshaji, katika maeneo yanayozungumza Kifaransa na Kiingereza.",
                zh:"拥有33年以上矿业行业经验,专长于财务、税务与运营优化。毕业于比利时列日高商(HEC Liège),并为赞比亚特许会计师协会会员,曾在英美黄金阿散蒂(AngloGold Ashanti)、第一量子矿业(First Quantum Minerals)、Endeavour Mining及安赛乐米塔尔(ArcelorMittal)等国际集团担任领导职务(临时CFO及总经理)。他曾主导多个非洲国家的运营,创造了显著效益。凭借出色的领导力与谈判能力,他参与了多项矿业协议的制定,涵盖从建设阶段到运营阶段,涉及法语区与英语区多个司法管辖区。",it:"Oltre 33 anni di esperienza nell'industria mineraria, con competenze in finanza, fiscalità e ottimizzazione delle operazioni. Laureato presso HEC Liège (Belgio) e iscritto all'Ordine dei Commercialisti dello Zambia, ha ricoperto ruoli dirigenziali (CFO e AD ad interim) in gruppi internazionali quali AngloGold Ashanti, First Quantum Minerals, Endeavour Mining e ArcelorMittal. Ha guidato operazioni in diversi paesi africani, generando guadagni significativi. Riconosciuto per la sua leadership e capacità negoziale, ha contribuito all'elaborazione di diverse convenzioni minerarie, dalla fase di costruzione a quella operativa, in giurisdizioni francofone e anglofone."},
  "team.1.skill.1":{fr:"Finance",en:"Finance",es:"Finanzas",sw:"Fedha",zh:"财务",it:"Finanza"},
  "team.1.skill.2":{fr:"Approvisionnement",en:"Procurement",es:"Aprovisionamiento",sw:"Ununuzi",zh:"采购",it:"Approvvigionamento"},
  "team.1.skill.3":{fr:"Opérations",en:"Operations",es:"Operaciones",sw:"Shughuli",zh:"运营",it:"Operazioni"},
  "team.1.skill.4":{fr:"RH",en:"HR",es:"RR. HH.",sw:"Rasilimali watu",zh:"人力资源",it:"Risorse umane"},
  "team.1.skill.5":{fr:"Stratégies",en:"Strategy",es:"Estrategia",sw:"Mkakati",zh:"战略",it:"Strategia"},
  "team.1.skill.6":{fr:"Fiscalité & optimisation",en:"Tax & optimisation",es:"Fiscalidad y optimización",sw:"Kodi na uboreshaji",zh:"税务与优化",it:"Fiscalità e ottimizzazione"},

  "team.2.role":{fr:"Audit, conformité & transformation · 27+ ans",en:"Audit, compliance & transformation · 27+ yrs",es:"Auditoría, cumplimiento y transformación · 27+ años",sw:"Ukaguzi, uzingatiaji na mabadiliko · miaka 27+",zh:"审计、合规与转型 · 27年以上经验",it:"Audit, conformità e trasformazione · 27+ anni"},
  "team.2.bio":{fr:"Titulaire d'un master spécialisé de l'ESC Lille et fort de plus de 27 ans d'expérience en finance, audit, conformité, RH et transformation stratégique. En 2025, il fonde LIFE CONSULTING et devient administrateur d'ALIOS FINANCE Côte d'Ivoire. Il a précédemment occupé les fonctions de CEO par intérim et directeur Corporate & Risques/Conformité chez Orange Money Group, où il a dirigé pendant près de dix ans le Centre d'expertise en conformité, avec des responsabilités clés en audit, RH et gouvernance sur la zone Afrique et Moyen-Orient. Il a débuté sa carrière comme chef de mission en cabinet d'expertise comptable au Mali.",
                en:"Holds a specialised Master's from ESC Lille and over 27 years' experience in finance, audit, compliance, HR and strategic transformation. In 2025 he founded LIFE CONSULTING and became a director of ALIOS FINANCE Côte d'Ivoire. He previously served as interim CEO and Corporate & Risk/Compliance Director at Orange Money Group, where he led the Compliance Centre of Expertise for nearly ten years, with key responsibilities in audit, HR and governance across Africa and the Middle East. He began his career as an engagement manager in an accounting firm in Mali.",
                es:"Máster especializado por la ESC Lille y más de 27 años de experiencia en finanzas, auditoría, cumplimiento, RR. HH. y transformación estratégica. En 2025 funda LIFE CONSULTING y pasa a ser administrador de ALIOS FINANCE Côte d'Ivoire. Anteriormente fue director general interino y director de Corporativo y Riesgos/Cumplimiento en Orange Money Group, donde dirigió durante casi diez años el Centro de Experiencia en Cumplimiento, con responsabilidades clave en auditoría, RR. HH. y gobernanza en la zona de África y Oriente Medio. Comenzó su carrera como jefe de misión en un despacho de auditoría en Malí.",
                sw:"Ana shahada ya umahiri maalum kutoka ESC Lille na zaidi ya miaka 27 ya uzoefu katika fedha, ukaguzi, uzingatiaji, rasilimali watu na mabadiliko ya kimkakati. Mwaka 2025 alianzisha LIFE CONSULTING na kuwa mkurugenzi wa ALIOS FINANCE Côte d'Ivoire. Awali alihudumu kama Mkurugenzi Mkuu wa muda na Mkurugenzi wa Kampuni na Hatari/Uzingatiaji katika Orange Money Group, ambako aliongoza Kituo cha Umahiri wa Uzingatiaji kwa takriban miaka kumi, akiwa na majukumu muhimu ya ukaguzi, rasilimali watu na utawala katika eneo la Afrika na Mashariki ya Kati. Alianza kazi yake kama kiongozi wa timu katika kampuni ya uhasibu nchini Mali.",
                zh:"持有法国里尔高商(ESC Lille)专业硕士学位,拥有27年以上财务、审计、合规、人力资源与战略转型经验。2025年创立LIFE CONSULTING,并出任科特迪瓦ALIOS FINANCE董事。此前曾在Orange Money Group担任临时CEO及企业风险/合规总监,近十年间领导该集团的合规专业中心,负责非洲及中东地区的审计、人力资源与治理等关键职责。职业生涯始于马里一家会计师事务所的项目负责人。",it:"Titolare di un master specialistico presso l'ESC Lille e con oltre 27 anni di esperienza in finanza, audit, conformità, risorse umane e trasformazione strategica. Nel 2025 fonda LIFE CONSULTING e diventa amministratore di ALIOS FINANCE Côte d'Ivoire. In precedenza ha ricoperto il ruolo di CEO ad interim e direttore Corporate & Rischi/Conformità presso Orange Money Group, dove per quasi dieci anni ha diretto il Centro di competenza sulla conformità, con responsabilità chiave in audit, risorse umane e governance nell'area Africa e Medio Oriente. Ha iniziato la carriera come capo missione presso uno studio di commercialisti in Mali."},

  "team.3.role":{fr:"Exploration & géosciences",en:"Exploration & geoscience",es:"Exploración y geociencias",sw:"Uchunguzi na sayansi ya ardhi",zh:"勘探与地球科学",it:"Esplorazione e geoscienze"},
  "team.3.bio":{fr:"Géologue chevronné, formé à l'Université McGill (PhD, Canada), à l'Université Memorial de Terre-Neuve (MSc) et à l'Université de Glasgow (BSc, Écosse). Il possède une expertise complète en exploration minière, de la prospection initiale aux études de faisabilité, et est personne qualifiée (QP) inscrite auprès de l'Ordre des géoscientifiques professionnels de l'Ontario. Spécialiste de la génération de cibles à toutes les échelles, il cumule 14 ans d'expérience académique et plus de 20 ans dans l'industrie. Il a dirigé des programmes multidisciplinaires en Afrique et en Europe, incluant géochimie, forages et télédétection.",
                en:"A seasoned geologist trained at McGill University (PhD, Canada), Memorial University of Newfoundland (MSc) and the University of Glasgow (BSc, Scotland). He has comprehensive expertise in mineral exploration, from initial prospecting to feasibility studies, and is a Qualified Person (QP) registered with the Professional Geoscientists of Ontario. A specialist in target generation at every scale, he combines 14 years in academia with over 20 years in industry, and has led multidisciplinary programmes across Africa and Europe including geochemistry, drilling and remote sensing.",
                es:"Geólogo experimentado, formado en la Universidad McGill (doctorado, Canadá), la Universidad Memorial de Terranova (máster) y la Universidad de Glasgow (licenciatura, Escocia). Posee una experiencia completa en exploración minera, desde la prospección inicial hasta los estudios de viabilidad, y es persona cualificada (QP) inscrita en el Colegio de Geocientíficos Profesionales de Ontario. Especialista en la generación de objetivos a todas las escalas, suma 14 años de experiencia académica y más de 20 años en la industria. Ha dirigido programas multidisciplinares en África y Europa, que incluyen geoquímica, sondeos y teledetección.",
                sw:"Mtaalam wa jiolojia mwenye uzoefu, aliyesomea katika Chuo Kikuu cha McGill (Uzamivu, Kanada), Chuo Kikuu cha Memorial cha Newfoundland (Uzamili) na Chuo Kikuu cha Glasgow (Shahada ya kwanza, Scotland). Ana utaalam kamili wa uchunguzi wa madini, kuanzia utafutaji wa awali hadi tafiti za uwezekano, na ni Mtu Aliyehitimu (QP) aliyesajiliwa na chama cha Wataalam wa Sayansi ya Ardhi wa Ontario. Ni mtaalam wa kubaini maeneo lengwa katika viwango vyote, akiwa na miaka 14 ya uzoefu wa kitaaluma na zaidi ya miaka 20 katika sekta. Ameongoza programu za fani mbalimbali barani Afrika na Ulaya, zikijumuisha jiokemia, uchimbaji visima na utambuzi wa mbali.",
                zh:"经验丰富的地质学家,分别在加拿大麦吉尔大学(博士)、纽芬兰纪念大学(硕士)及苏格兰格拉斯哥大学(学士)接受专业训练。他在矿产勘探方面拥有全面的专业知识,涵盖从初期勘查到可行性研究的各个阶段,并为安大略省专业地球科学家协会注册的合格人士(QP)。作为各种尺度靶区生成方面的专家,他兼具14年学术经验与20余年行业经验,曾主导非洲与欧洲多个跨学科项目,涉及地球化学、钻探与遥感技术。",it:"Geologo esperto, formatosi presso la McGill University (PhD, Canada), la Memorial University di Terranova (MSc) e l'Università di Glasgow (BSc, Scozia). Possiede una competenza completa nell'esplorazione mineraria, dalla prospezione iniziale agli studi di fattibilità, ed è persona qualificata (QP) iscritta all'Ordine dei geoscienziati professionisti dell'Ontario. Specialista nella generazione di target a tutte le scale, unisce 14 anni di esperienza accademica a oltre 20 anni nel settore. Ha diretto programmi multidisciplinari in Africa e in Europa, tra cui geochimica, perforazioni e telerilevamento."},

  "team.4.role":{fr:"Métallurgie & traitement du minerai · 37+ ans",en:"Metallurgy & mineral processing · 37+ yrs",es:"Metalurgia y procesamiento de minerales · 37+ años",sw:"Madini na usindikaji wa madini · miaka 37+",zh:"冶金与选矿 · 37年以上经验",it:"Metallurgia e trattamento dei minerali · 37+ anni"},
  "team.4.bio":{fr:"Ingénieur en traitement du minerai fort de 37 ans d'expérience de terrain dans l'extraction de l'or, de l'argent, de l'antimoine et des métaux du groupe platine, spécialisé dans le traitement des minerais d'or réfractaires et le redressement d'usines. Titulaire d'un MPhil en génie métallurgique (minerais d'or réfractaires) et d'une licence en génie métallurgique de l'Université du Zimbabwe. À la mine de Ségala (Mali), il a dirigé un redressement sur cinq ans d'une usine de 130 000 tpm (de 25 % à 100 % de capacité) et une modernisation électrique de 16 MW visant 6 à 8 M USD d'économies par an. Chez Metallon Gold Zimbabwe (Mazowe), il a fait passer la production de 10 000 à 60 000 tpm et piloté une expansion de 25 M USD. Il a également fondé NanoGold Innovations & Systems (Afrique du Sud), appliquant les nanotechnologies à l'amélioration des rendements aurifères.",
                en:"A mineral processing engineer with 37 years of hands-on experience extracting gold, silver, antimony and platinum group metals, specialising in refractory gold ore processing and plant turnarounds. He holds an MPhil in Metallurgical Engineering (refractory gold ores) and a BSc (Hons) in Metallurgical Engineering from the University of Zimbabwe. At the Segala Mine (Mali) he led a five-year turnaround of a 130,000 tpm plant (from 25% to 100% capacity) and a 16MW power upgrade projected to save US$6–8m per year. At Metallon Gold Zimbabwe (Mazowe) he scaled production from 10,000 to 60,000 tpm and managed a US$25m expansion. He also founded NanoGold Innovations & Systems (South Africa), applying nanotechnology to lift gold recoveries.",
                es:"Ingeniero de procesamiento de minerales con 37 años de experiencia práctica en la extracción de oro, plata, antimonio y metales del grupo del platino, especializado en el tratamiento de minerales de oro refractarios y en la recuperación de plantas. Tiene un MPhil en Ingeniería Metalúrgica (minerales de oro refractarios) y una licenciatura (Hons) en Ingeniería Metalúrgica por la Universidad de Zimbabue. En la mina de Segala (Malí) dirigió durante cinco años la recuperación de una planta de 130 000 tpm (del 25 % al 100 % de su capacidad) y una modernización eléctrica de 16 MW con un ahorro previsto de 6 a 8 millones de USD anuales. En Metallon Gold Zimbabwe (Mazowe) aumentó la producción de 10 000 a 60 000 tpm y gestionó una ampliación de 25 millones de USD. También fundó NanoGold Innovations & Systems (Sudáfrica), aplicando la nanotecnología para mejorar la recuperación de oro.",
                sw:"Mhandisi wa usindikaji wa madini mwenye miaka 37 ya uzoefu wa vitendo katika uchimbaji wa dhahabu, fedha, antimoni na metali za kundi la platinamu, aliyebobea katika usindikaji wa madini ya dhahabu sugu na ufufuaji wa viwanda. Ana shahada ya MPhil katika Uhandisi wa Madini (madini ya dhahabu sugu) na shahada ya kwanza (Hons) ya Uhandisi wa Madini kutoka Chuo Kikuu cha Zimbabwe. Katika mgodi wa Segala (Mali) aliongoza kwa miaka mitano ufufuaji wa kiwanda cha tpm 130,000 (kutoka asilimia 25 hadi 100 ya uwezo) na uboreshaji wa umeme wa MW 16 unaotarajiwa kuokoa dola za Marekani milioni 6–8 kwa mwaka. Katika Metallon Gold Zimbabwe (Mazowe) aliongeza uzalishaji kutoka tpm 10,000 hadi 60,000 na kusimamia upanuzi wa dola milioni 25. Pia alianzisha NanoGold Innovations & Systems (Afrika Kusini), akitumia nanoteknolojia kuongeza urejeshaji wa dhahabu.",
                zh:"选矿工程师,拥有37年提取金、银、锑及铂族金属的一线实践经验,专长于难处理金矿石选矿与选厂扭亏改造。持有津巴布韦大学冶金工程哲学硕士学位(难处理金矿石)及冶金工程荣誉学士学位。在马里Segala矿,他主导了一座130,000吨/月选厂为期五年的扭亏改造(产能从25%提升至100%),以及一项预计每年可节省600万至800万美元的16兆瓦电力升级工程。在Metallon Gold Zimbabwe(Mazowe),他将产量从10,000吨/月提升至60,000吨/月,并管理了一项2,500万美元的扩建项目。他还创立了NanoGold Innovations & Systems(南非),运用纳米技术提升黄金回收率。",it:"Ingegnere di processo minerario con 37 anni di esperienza sul campo nell'estrazione di oro, argento, antimonio e metalli del gruppo del platino, specializzato nel trattamento di minerali auriferi refrattari e nel risanamento di impianti. Titolare di un MPhil in Ingegneria Metallurgica (minerali auriferi refrattari) e di una laurea in Ingegneria Metallurgica presso l'Università dello Zimbabwe. Presso la miniera di Ségala (Mali) ha guidato un risanamento quinquennale di un impianto da 130.000 tpm (dal 25% al 100% della capacità) e un ammodernamento elettrico da 16 MW mirato a 6-8 milioni di USD di risparmio annuo. Presso Metallon Gold Zimbabwe (Mazowe) ha portato la produzione da 10.000 a 60.000 tpm e guidato un'espansione da 25 milioni di USD. Ha inoltre fondato NanoGold Innovations & Systems (Sudafrica), applicando le nanotecnologie al miglioramento dei recuperi aurei."},

  "team.5.role":{fr:"Stratégie, développement commercial & optimisation · 25+ ans",en:"Strategy, business development & optimisation · 25+ yrs",es:"Estrategia, desarrollo de negocio y optimización · 25+ años",sw:"Mkakati, ukuzaji wa biashara na uboreshaji · miaka 25+",zh:"战略、业务发展与优化 · 25年以上经验",it:"Strategia, sviluppo commerciale e ottimizzazione · 25+ anni"},
  "team.5.bio":{fr:"Titulaire d'une maîtrise en gestion-comptabilité de l'ENA de Bamako, il cumule plus de 25 ans d'expérience en finance et administration, dont plus de 17 ans dans le secteur minier. Après huit ans en cabinet d'expertise comptable (EGCC International, correspondant de KPMG au Mali), il a occupé des postes de direction financière chez AngloGold Ashanti (contrôleur financier de Morila, puis Senior Finance Manager et administrateur en Guinée), Randgold/Barrick (Senior Financial Manager des mines de Loulo et Gounkoto) et au MCA-Mali (DAF d'un fonds public de 460 M USD). En 2021, il fonde Leading Partners, cabinet de conseil accompagnant entreprises et États dans l'optimisation des coûts, la gouvernance et un partage plus équilibré de la rente minière. Il a participé à l'audit du secteur aurifère malien ainsi qu'à la rédaction du nouveau Code minier, de la loi sur le contenu local et des décrets sur les fonds miniers.",
                en:"Holds a Master's in Management & Accounting from ENA Bamako and brings over 25 years' experience in finance and administration, including more than 17 years in mining. After eight years in public accountancy (EGCC International, KPMG's correspondent firm in Mali), he held senior finance roles at AngloGold Ashanti (Financial Controller at Morila, then Senior Finance Manager and board member in Guinea), Randgold/Barrick (Senior Financial Manager for the Loulo and Gounkoto mines) and MCA-Mali (Administrative & Finance Director of a US$460m public fund). In 2021 he founded Leading Partners, an advisory firm helping companies and governments with cost optimisation, governance and a fairer sharing of mineral rent. He took part in the audit of Mali's gold sector and in drafting the new Mining Code, the Local Content law and the mining-fund decrees.",
                es:"Máster en Gestión y Contabilidad por la ENA de Bamako, con más de 25 años de experiencia en finanzas y administración, de los cuales más de 17 en el sector minero. Tras ocho años en una firma de auditoría (EGCC International, corresponsal de KPMG en Malí), ocupó cargos de dirección financiera en AngloGold Ashanti (controlador financiero de Morila y luego Senior Finance Manager y miembro del consejo en Guinea), Randgold/Barrick (Senior Financial Manager de las minas de Loulo y Gounkoto) y MCA-Malí (director administrativo y financiero de un fondo público de 460 millones de USD). En 2021 fundó Leading Partners, firma de consultoría que acompaña a empresas y Estados en la optimización de costes, la gobernanza y un reparto más equilibrado de la renta minera. Participó en la auditoría del sector aurífero maliense y en la redacción del nuevo Código Minero, la ley de contenido local y los decretos sobre los fondos mineros.",
                sw:"Ana shahada ya uzamili katika Usimamizi na Uhasibu kutoka ENA Bamako, akiwa na uzoefu wa zaidi ya miaka 25 katika fedha na utawala, ikiwemo zaidi ya miaka 17 katika sekta ya uchimbaji madini. Baada ya miaka minane katika kampuni ya uhasibu (EGCC International, mwakilishi wa KPMG nchini Mali), alishika nyadhifa za juu za fedha katika AngloGold Ashanti (Mdhibiti wa Fedha wa Morila, kisha Senior Finance Manager na mjumbe wa bodi nchini Guinea), Randgold/Barrick (Senior Financial Manager wa migodi ya Loulo na Gounkoto) na MCA-Mali (Mkurugenzi wa Utawala na Fedha wa mfuko wa umma wa dola milioni 460). Mwaka 2021 alianzisha Leading Partners, kampuni ya ushauri inayosaidia makampuni na serikali katika uboreshaji wa gharama, utawala bora na mgawanyo wa haki zaidi wa mapato ya madini. Alishiriki katika ukaguzi wa sekta ya dhahabu ya Mali na katika kuandaa Kanuni mpya ya Madini, sheria ya Maudhui ya Ndani na amri za mifuko ya madini.",
                zh:"持有巴马科国家行政学院(ENA)管理与会计硕士学位,拥有25年以上财务与行政经验,其中逾17年在矿业领域。在会计师事务所(EGCC International,毕马威在马里的成员所)工作八年后,他先后在AngloGold Ashanti(Morila财务总监,后任几内亚Senior Finance Manager及董事会成员)、Randgold/Barrick(Loulo与Gounkoto金矿Senior Financial Manager)及MCA-Mali(4.6亿美元公共基金的行政与财务总监)担任高级财务职务。2021年,他创立咨询公司Leading Partners,协助企业与政府开展成本优化、治理及更公平的矿业收益分配。他参与了马里黄金行业审计,以及新《矿业法》、本地化内容法和矿业基金相关法令的起草工作。",it:"Titolare di un master in Gestione e Contabilità presso l'ENA di Bamako, con oltre 25 anni di esperienza in finanza e amministrazione, di cui più di 17 nel settore minerario. Dopo otto anni in uno studio di commercialisti (EGCC International, corrispondente KPMG in Mali), ha ricoperto ruoli di direzione finanziaria presso AngloGold Ashanti (controller finanziario di Morila, poi Senior Finance Manager e amministratore in Guinea), Randgold/Barrick (Senior Financial Manager delle miniere di Loulo e Gounkoto) e presso MCA-Mali (direttore amministrativo e finanziario di un fondo pubblico da 460 milioni di USD). Nel 2021 fonda Leading Partners, società di consulenza che affianca imprese e Stati nell'ottimizzazione dei costi, nella governance e in una ripartizione più equilibrata della rendita mineraria. Ha partecipato all'audit del settore aurifero maliano nonché alla stesura del nuovo Codice minerario, della legge sul contenuto locale e dei decreti sui fondi minerari."},

  "team.6.role":{fr:"Conseil minier & ESG · 35+ ans",en:"Mining & ESG consultant · 35+ yrs",es:"Consultoría minera y ESG · 35+ años",sw:"Ushauri wa uchimbaji madini na ESG · miaka 35+",zh:"矿业与ESG顾问 · 35年以上经验",it:"Consulenza mineraria ed ESG · 35+ anni"},
  "team.6.bio":{fr:"Ingénieur des mines et dirigeant fort de plus de 35 ans d'expérience internationale multi-produits en exploitation, développement de projets, relations avec les gouvernements et les peuples autochtones et en ESG, principalement chez Anglo American et De Beers, au Canada, en Amérique du Sud, en Afrique australe et de l'Ouest, en Russie et au Royaume-Uni. Avant son départ à la retraite de De Beers en 2016, il était directeur des opérations (COO) de De Beers Canada, responsable de l'excellence opérationnelle et de la sécurité des mines de diamants de Snap Lake et Victor. Il a notamment piloté l'obtention des permis, la concertation avec les communautés autochtones et la gestion de projet de la mine de diamants Gahcho Kué (Territoires du Nord-Ouest), livrée dans les délais et le budget en 2016. Aujourd'hui consultant indépendant, il a siégé aux conseils d'administration de sociétés cotées, dont Fortune Minerals et Atrum Coal, où il est administrateur depuis 2020 et président depuis 2021.",
                en:"A mining engineer and executive with over 35 years of global, multi-commodity experience across operations, project development, government and Indigenous relations and ESG, predominantly with Anglo American and De Beers, spanning Canada, South America, Southern and West Africa, Russia and the UK. Prior to his retirement from De Beers in 2016 he was COO of De Beers Canada, responsible for delivering safe, operational excellence at the Snap Lake and Victor diamond mines in Canada's north. He also led the permitting, Indigenous engagement and project management for the Gahcho Kué diamond mine in the Northwest Territories, finished on budget and on time in 2016. Glen is now an independent consultant and has served as a director of listed companies including Fortune Minerals and Atrum Coal, where he has been a director since 2020 and Chairman since 2021.",
                es:"Ingeniero de minas y directivo con más de 35 años de experiencia internacional y multiproducto en operaciones, desarrollo de proyectos, relaciones con gobiernos y pueblos indígenas y ESG, principalmente en Anglo American y De Beers, en Canadá, América del Sur, África Austral y Occidental, Rusia y el Reino Unido. Antes de su jubilación de De Beers en 2016 fue director de operaciones (COO) de De Beers Canadá, responsable de la excelencia operativa y la seguridad de las minas de diamantes de Snap Lake y Victor en el norte de Canadá. También dirigió la obtención de permisos, la consulta con las comunidades indígenas y la gestión del proyecto de la mina de diamantes Gahcho Kué (Territorios del Noroeste), terminada dentro del plazo y del presupuesto en 2016. Actualmente es consultor independiente y ha sido consejero de empresas cotizadas como Fortune Minerals y Atrum Coal, donde es consejero desde 2020 y presidente desde 2021.",
                sw:"Mhandisi wa migodi na mtendaji mkuu mwenye uzoefu wa zaidi ya miaka 35 wa kimataifa na wa bidhaa mbalimbali katika uendeshaji, ukuzaji wa miradi, uhusiano na serikali na jamii asilia, na ESG, hasa katika Anglo American na De Beers, nchini Kanada, Amerika Kusini, Afrika Kusini na Magharibi, Urusi na Uingereza. Kabla ya kustaafu kwake kutoka De Beers mwaka 2016, alikuwa Mkurugenzi wa Uendeshaji (COO) wa De Beers Canada, akiwajibika kwa ubora wa uendeshaji na usalama wa migodi ya almasi ya Snap Lake na Victor kaskazini mwa Kanada. Pia aliongoza upatikanaji wa vibali, mashauriano na jamii asilia na usimamizi wa mradi wa mgodi wa almasi wa Gahcho Kué (Northwest Territories), uliokamilika kwa wakati na ndani ya bajeti mwaka 2016. Glen sasa ni mshauri huru na amekuwa mkurugenzi wa makampuni yaliyoorodheshwa ikiwemo Fortune Minerals na Atrum Coal, ambako amekuwa mkurugenzi tangu 2020 na Mwenyekiti tangu 2021.",
                zh:"矿业工程师兼高管,拥有超过35年的全球多品类经验,涵盖运营、项目开发、政府与原住民关系及ESG,主要任职于Anglo American与De Beers,足迹遍及加拿大、南美、南部和西部非洲、俄罗斯及英国。2016年从De Beers退休前,他担任De Beers Canada首席运营官(COO),负责加拿大北部Snap Lake与Victor钻石矿的安全运营与运营卓越。他还主导了西北地区Gahcho Kué钻石矿的许可审批、原住民沟通及项目管理,该项目于2016年按预算、按期完工。Glen目前是独立顾问,并曾担任多家上市公司董事,包括Fortune Minerals与Atrum Coal(自2020年起任董事,自2021年起任董事长)。",it:"Ingegnere minerario e dirigente con oltre 35 anni di esperienza internazionale multi-prodotto in operazioni, sviluppo progetti, relazioni con governi e popolazioni indigene ed ESG, principalmente presso Anglo American e De Beers, in Canada, Sud America, Africa australe e occidentale, Russia e Regno Unito. Prima del suo pensionamento da De Beers nel 2016, era direttore operativo (COO) di De Beers Canada, responsabile dell'eccellenza operativa e della sicurezza delle miniere di diamanti di Snap Lake e Victor. Ha inoltre guidato l'ottenimento dei permessi, il confronto con le comunità indigene e la gestione del progetto della miniera di diamanti Gahcho Kué (Territori del Nordovest), consegnata nei tempi e nel budget nel 2016. Oggi consulente indipendente, ha fatto parte dei consigli di amministrazione di società quotate, tra cui Fortune Minerals e Atrum Coal, di cui è amministratore dal 2020 e presidente dal 2021."},

  "why.eyebrow":{fr:"Pourquoi WARA",en:"Why WARA",es:"Por qué WARA",sw:"Kwa nini WARA",zh:"为何选择WARA",it:"Perché WARA"},
  "why.h2":{fr:"Du conseil à l'exécution, une chaîne de valeur complète",en:"From advisory to execution, a complete value chain",es:"Del asesoramiento a la ejecución, una cadena de valor completa",sw:"Kutoka ushauri hadi utekelezaji, mnyororo kamili wa thamani",zh:"从咨询到执行,完整的价值链",it:"Dalla consulenza all'esecuzione, una catena del valore completa"},
  "why.partner.tag":{fr:"Notre partenaire stratégique",en:"Our strategic partner",es:"Nuestro socio estratégico",sw:"Mshirika wetu wa kimkakati",zh:"我们的战略合作伙伴",it:"Il nostro partner strategico"},
  "why.partner.p":{fr:"WARA et MBI sont complémentaires : WARA apporte l'expertise stratégique, financière et de transformation, tandis que MBI fournit des solutions opérationnelles concrètes et des ressources terrain. Ensemble, elles couvrent toute la chaîne de valeur, du conseil à l'exécution, avec une approche intégrée et performante pour le secteur extractif.",
                   en:"WARA and MBI are complementary: WARA brings strategic, financial and transformation expertise, while MBI provides concrete operational solutions and on-the-ground resources. Together they cover the entire value chain, from advisory to execution, with an integrated, high-performing approach for the extractive sector.",
                   es:"WARA y MBI son complementarias: WARA aporta la experiencia estratégica, financiera y de transformación, mientras que MBI proporciona soluciones operativas concretas y recursos sobre el terreno. Juntas cubren toda la cadena de valor, del asesoramiento a la ejecución, con un enfoque integrado y eficaz para el sector extractivo.",
                   sw:"WARA na MBI zinakamilishana: WARA inaleta utaalam wa kimkakati, kifedha na wa mabadiliko, wakati MBI inatoa suluhu halisi za uendeshaji na rasilimali za uwandani. Kwa pamoja zinashughulikia mnyororo mzima wa thamani, kutoka ushauri hadi utekelezaji, kwa mbinu iliyounganishwa na yenye ufanisi kwa sekta ya uchimbaji.",
                   zh:"WARA与MBI优势互补:WARA提供战略、财务与转型方面的专业能力,MBI则提供切实可行的运营解决方案与现场资源。两者共同覆盖从咨询到执行的完整价值链,为采掘行业带来一体化、高效能的解决方案。",it:"WARA e MBI sono complementari: WARA apporta competenze strategiche, finanziarie e di trasformazione, mentre MBI fornisce soluzioni operative concrete e risorse sul campo. Insieme coprono l'intera catena del valore, dalla consulenza all'esecuzione, con un approccio integrato e performante per il settore estrattivo."},
  "why.why.tag":{fr:"Pourquoi nous choisir",en:"Why choose us",es:"Por qué elegirnos",sw:"Kwa nini utuchague",zh:"为何选择我们",it:"Perché sceglierci"},
  "why.why.t":{fr:"Passer d'une gestion traditionnelle à une approche moderne",en:"Moving from traditional management to a modern approach",es:"Pasar de una gestión tradicional a un enfoque moderno",sw:"Kuhama kutoka usimamizi wa kizamani hadi mbinu ya kisasa",zh:"从传统管理迈向现代化管理",it:"Passare da una gestione tradizionale a un approccio moderno"},
  "why.why.p":{fr:"Parce que nous aidons nos clients à passer d'une gestion traditionnelle à une approche moderne, performante et digitalisée, capable de répondre aux enjeux actuels du secteur extractif.",
               en:"Because we help our clients move from traditional management to a modern, high-performing and digitalised approach, capable of meeting the current challenges of the extractive sector.",
               es:"Porque ayudamos a nuestros clientes a pasar de una gestión tradicional a un enfoque moderno, eficaz y digitalizado, capaz de responder a los retos actuales del sector extractivo.",
               sw:"Kwa sababu tunawasaidia wateja wetu kuhama kutoka usimamizi wa kizamani hadi mbinu ya kisasa, yenye ufanisi na ya kidijitali, inayoweza kukabiliana na changamoto za sasa za sekta ya uchimbaji.",
               zh:"因为我们帮助客户从传统管理模式转向现代化、高效能且数字化的管理方式,从而应对采掘行业当前面临的各项挑战。",it:"Perché aiutiamo i nostri clienti a passare da una gestione tradizionale a un approccio moderno, performante e digitalizzato, in grado di rispondere alle sfide attuali del settore estrattivo."},

  "contact.eyebrow":{fr:"Contact",en:"Contact",es:"Contacto",sw:"Wasiliana",zh:"联系方式",it:"Contatti"},
  "contact.h2":{fr:"Parlons de votre projet",en:"Let's talk about your project",es:"Hablemos de su proyecto",sw:"Tuzungumze kuhusu mradi wako",zh:"聊聊您的项目",it:"Parliamo del tuo progetto"},
  "contact.lead":{fr:"Une question, un projet ou besoin d'un devis ? Notre équipe est à votre écoute.",en:"A question, a project or need a quote? Our team is here to help.",es:"¿Una pregunta, un proyecto o necesita un presupuesto? Nuestro equipo está a su disposición.",sw:"Una swali, mradi au unahitaji nukuu ya bei? Timu yetu ipo tayari kukusaidia.",zh:"有疑问、项目需求或需要报价?我们的团队随时为您提供帮助。",it:"Una domanda, un progetto o hai bisogno di un preventivo? Il nostro team è a tua disposizione."},
  "contact.phone":{fr:"Téléphone",en:"Phone",es:"Teléfono",sw:"Simu",zh:"电话",it:"Telefono"},
  "contact.email":{fr:"E-mail",en:"Email",es:"Correo electrónico",sw:"Barua pepe",zh:"电子邮箱",it:"E-mail"},
  "contact.web":{fr:"Site web",en:"Website",es:"Sitio web",sw:"Tovuti",zh:"网站",it:"Sito web"},
  "contact.note":{fr:"N'hésitez pas à nous appeler ou à nous écrire, nous vous répondrons dans les meilleurs délais.",en:"Don't hesitate to call or write to us; we'll get back to you as soon as possible.",es:"No dude en llamarnos o escribirnos; le responderemos lo antes posible.",sw:"Usisite kutupigia simu au kutuandikia; tutakujibu haraka iwezekanavyo.",zh:"欢迎随时致电或发送邮件与我们联系,我们将尽快回复您。",it:"Non esitare a chiamarci o scriverci: ti risponderemo il prima possibile."},

  "form.name":{fr:"Nom",en:"Name",es:"Nombre",sw:"Jina",zh:"姓名",it:"Nome"},
  "form.email":{fr:"Courriel",en:"Email",es:"Correo electrónico",sw:"Barua pepe",zh:"电子邮箱",it:"Email"},
  "form.message":{fr:"Message",en:"Message",es:"Mensaje",sw:"Ujumbe",zh:"留言内容",it:"Messaggio"},
  "form.submit":{fr:"Envoyer le message",en:"Send message",es:"Enviar el mensaje",sw:"Tuma ujumbe",zh:"发送信息",it:"Invia messaggio"},

  "footer.blurb":{fr:"Conseil spécialisé dans les industries extractives en Afrique et à l'international.",en:"Advisory firm specialised in the extractive industries, in Africa and internationally.",es:"Firma de consultoría especializada en las industrias extractivas, en África y a nivel internacional.",sw:"Kampuni ya ushauri iliyobobea katika viwanda vya uchimbaji, barani Afrika na kimataifa.",zh:"专注于非洲及国际采掘行业的咨询公司。",it:"Consulenza specializzata nelle industrie estrattive in Africa e a livello internazionale."},
  "footer.nav":{fr:"Navigation",en:"Navigation",es:"Navegación",sw:"Urambazaji",zh:"导航",it:"Navigazione"},
  "footer.contact":{fr:"Contact",en:"Contact",es:"Contacto",sw:"Wasiliana",zh:"联系方式",it:"Contatti"},
  "footer.rights":{fr:"Tous droits réservés.",en:"All rights reserved.",es:"Todos los derechos reservados.",sw:"Haki zote zimehifadhiwa.",zh:"版权所有,保留一切权利。",it:"Tutti i diritti riservati."}
};

const STATUS = {
  ok:  { fr:"Merci ! Votre message est prêt à être envoyé depuis votre messagerie.", en:"Thanks! Your message is ready to send from your email app.", es:"¡Gracias! Su mensaje está listo para enviarse desde su aplicación de correo.", sw:"Asante! Ujumbe wako uko tayari kutumwa kutoka programu yako ya barua pepe.", zh:"感谢您!您的消息已准备好通过邮件应用发送。", it:"Grazie! Il tuo messaggio è pronto per essere inviato dalla tua app di posta." },
  sent:{ fr:"Merci ! Votre message a bien été envoyé.", en:"Thanks! Your message has been sent.", es:"¡Gracias! Su mensaje se ha enviado correctamente.", sw:"Asante! Ujumbe wako umetumwa.", zh:"感谢您!您的消息已成功发送。", it:"Grazie! Il tuo messaggio è stato inviato." },
  err: { fr:"Merci de remplir tous les champs requis.", en:"Please fill in all required fields.", es:"Por favor, rellene todos los campos obligatorios.", sw:"Tafadhali jaza sehemu zote zinazohitajika.", zh:"请填写所有必填字段。", it:"Compila tutti i campi obbligatori." }
};

/* ============ LANGUAGE ============ */
let lang = localStorage.getItem("wara-lang") || "fr";
if(!LANGS.includes(lang)) lang = "fr";

const langBox     = document.getElementById("lang");
const langToggle  = document.getElementById("langToggle");
const langMenu    = document.getElementById("langMenu");
const langCurrent = document.getElementById("langCurrent");

function closeLangMenu(){
  langBox.classList.remove("open");
  langToggle.setAttribute("aria-expanded", "false");
}

function applyLang(l){
  lang = l;
  document.documentElement.lang = l;
  document.querySelectorAll("[data-i18n]").forEach(el=>{
    const t = I18N[el.getAttribute("data-i18n")];
    if(!t) return;
    if(el.tagName === "META") el.setAttribute("content", t[l]);
    else el.textContent = t[l];
  });
  langCurrent.textContent = LANG_LABEL[l] || l.toUpperCase();
  langMenu.querySelectorAll("[data-lang]").forEach(li=>{
    li.setAttribute("aria-selected", li.dataset.lang === l ? "true" : "false");
  });
  localStorage.setItem("wara-lang", l);
}

langToggle.addEventListener("click", (e)=>{
  e.stopPropagation();
  const open = langBox.classList.toggle("open");
  langToggle.setAttribute("aria-expanded", open ? "true" : "false");
});
langMenu.querySelectorAll("[data-lang]").forEach(li=>{
  li.addEventListener("click", ()=>{ applyLang(li.dataset.lang); closeLangMenu(); });
});
document.addEventListener("click", (e)=>{ if(!langBox.contains(e.target)) closeLangMenu(); });
document.addEventListener("keydown", (e)=>{ if(e.key === "Escape") closeLangMenu(); });

applyLang(lang);

/* ============ HEADER: sticky + mobile menu ============ */
const header = document.querySelector(".site-header");
const onScroll = ()=> header.classList.toggle("is-stuck", window.scrollY > 8);
onScroll();
window.addEventListener("scroll", onScroll, { passive:true });

const burger = document.getElementById("burger");
burger.addEventListener("click", ()=>{
  const open = document.body.classList.toggle("nav-open");
  burger.setAttribute("aria-expanded", open ? "true" : "false");
});
document.querySelectorAll("#nav a").forEach(a=>{
  a.addEventListener("click", ()=>{
    document.body.classList.remove("nav-open");
    burger.setAttribute("aria-expanded","false");
  });
});

/* ============ ACTIVE SECTION IN NAV ============ */
const sections = [...document.querySelectorAll("main section[id]")];
const navLinks = new Map([...document.querySelectorAll("#nav a")].map(a=>[a.getAttribute("href").slice(1), a]));
const navObs = new IntersectionObserver(entries=>{
  entries.forEach(e=>{
    if(e.isIntersecting){
      navLinks.forEach(l=>l.classList.remove("is-active"));
      const link = navLinks.get(e.target.id);
      if(link) link.classList.add("is-active");
    }
  });
}, { rootMargin:"-45% 0px -50% 0px", threshold:0 });
sections.forEach(s=>navObs.observe(s));

/* ============ SCROLL REVEAL (one-time) ============ */
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if(reduce){
  document.querySelectorAll(".reveal").forEach(el=>el.classList.add("in"));
} else {
  const revObs = new IntersectionObserver(entries=>{
    entries.forEach(e=>{
      if(e.isIntersecting){ e.target.classList.add("in"); revObs.unobserve(e.target); }
    });
  }, { threshold:0.12, rootMargin:"0px 0px -8% 0px" });
  document.querySelectorAll(".reveal").forEach(el=>revObs.observe(el));
}

/* ============ CONTACT FORM ============ */
const form = document.getElementById("contactForm");
const statusEl = document.getElementById("formStatus");

form.addEventListener("submit", async (e)=>{
  e.preventDefault();
  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const message = form.message.value.trim();

  statusEl.className = "form-status";
  if(!name || !email || !message){
    statusEl.textContent = STATUS.err[lang];
    return;
  }

  // Option A — Formspree (set FORM_ENDPOINT above)
  if(FORM_ENDPOINT){
    try{
      const res = await fetch(FORM_ENDPOINT, {
        method:"POST",
        headers:{ "Accept":"application/json" },
        body:new FormData(form)
      });
      if(res.ok){
        form.reset();
        statusEl.className = "form-status ok";
        statusEl.textContent = STATUS.sent[lang];
      } else { throw new Error("bad response"); }
    }catch(err){
      statusEl.textContent = STATUS.err[lang];
    }
    return;
  }

  // Option B — mailto fallback (opens the visitor's email app)
  const subject = encodeURIComponent(`Contact WARA — ${name}`);
  const body = encodeURIComponent(`${message}\n\n—\n${name}\n${email}`);
  window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
  statusEl.className = "form-status ok";
  statusEl.textContent = STATUS.ok[lang];
});
