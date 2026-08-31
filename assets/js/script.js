/* =============================================================
   WARA — site behaviour
   - FR/EN language toggle (saved in the browser)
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

/* ============ TRANSLATIONS ============ */
const I18N = {
  "meta.title": { fr:"WARA — West Africa Resource Advisors", en:"WARA — West Africa Resource Advisors", zh:"WARA — West Africa Resource Advisors" },
  "meta.desc":  { fr:"Cabinet de conseil spécialisé dans les industries extractives en Afrique : stratégie, opérations, transformation digitale et durabilité.",
                  en:"Advisory firm specialised in Africa's extractive industries: strategy, operations, digital transformation and sustainability.",
                  zh:"专注于非洲采掘业的咨询公司:战略、运营、数字化转型与可持续发展。" },

  "nav.home":{fr:"Accueil",en:"Home",zh:"首页"}, "nav.about":{fr:"À propos",en:"About",zh:"关于我们"},
  "nav.services":{fr:"Services",en:"Services",zh:"服务"}, "nav.values":{fr:"Nos valeurs",en:"Our values",zh:"我们的价值观"},
  "nav.team":{fr:"Équipe",en:"Team",zh:"团队"}, "nav.why":{fr:"Pourquoi WARA",en:"Why WARA",zh:"为何选择WARA"},
  "nav.contact":{fr:"Contact",en:"Contact",zh:"联系我们"}, "nav.cta":{fr:"Nous contacter",en:"Contact us",zh:"联系我们"},

  "hero.eyebrow":{fr:"West Africa Resource Advisors",en:"West Africa Resource Advisors",zh:"West Africa Resource Advisors"},
  "hero.h1a":{fr:"La valeur",en:"Value",zh:"价值"}, "hero.h1b":{fr:"au-delà des ressources",en:"beyond resources",zh:"超越资源本身"},
  "hero.lead":{fr:"WARA est un cabinet de conseil spécialisé dans les industries extractives, aux côtés des entreprises, investisseurs et institutions en Afrique et à l'international.",
               en:"WARA is a consulting firm specialised in the extractive industries, working alongside companies, investors and institutions across Africa and internationally.",
               zh:"WARA是一家专注于采掘业的咨询公司,与非洲及国际范围内的企业、投资者和机构携手合作。"},
  "hero.cta1":{fr:"Parler à un expert",en:"Talk to an expert",zh:"咨询专家"}, "hero.cta2":{fr:"Découvrir nos services",en:"Explore our services",zh:"了解我们的服务"},

  "pillar.1.t":{fr:"Expertise",en:"Expertise",zh:"专业能力"}, "pillar.1.d":{fr:"Technique, financière et sectorielle",en:"Technical, financial and sector-specific",zh:"技术、财务及行业专长"},
  "pillar.2.t":{fr:"Performance",en:"Performance",zh:"业绩表现"}, "pillar.2.d":{fr:"Orientée résultats et données",en:"Results- and data-driven",zh:"以结果和数据为导向"},
  "pillar.3.t":{fr:"Transformation",en:"Transformation",zh:"转型"}, "pillar.3.d":{fr:"Digitale, durable et responsable",en:"Digital, sustainable and responsible",zh:"数字化、可持续且负责任"},

  "about.eyebrow":{fr:"Qui sommes-nous",en:"Who we are",zh:"关于我们"},
  "about.h2":{fr:"Un partenaire du secteur extractif, du terrain à la stratégie",en:"A partner to the extractive sector, from the field to strategy",zh:"采掘业的合作伙伴,从现场到战略"},
  "about.p1":{fr:"WARA est un cabinet de conseil spécialisé dans les industries extractives, accompagnant entreprises, investisseurs et institutions en Afrique et à l'international.",
              en:"WARA is a consulting firm specialised in the extractive industries, supporting companies, investors and institutions across Africa and internationally.",
              zh:"WARA是一家专注于采掘业的咨询公司,为非洲及国际范围内的企业、投资者和机构提供支持。"},
  "about.p2":{fr:"Notre approche combine expertise technique, innovation, vision stratégique et transformation digitale pour maximiser la performance et créer une valeur durable.",
              en:"Our approach combines technical expertise, innovation, strategic vision and digital transformation to maximise performance and create lasting value.",
              zh:"我们的方法融合技术专长、创新精神、战略远见与数字化转型,以最大化业绩表现并创造持久价值。"},
  "about.ambition.t":{fr:"Notre ambition",en:"Our ambition",zh:"我们的愿景"},
  "about.ambition.p":{fr:"Être un partenaire de référence dans la transformation des industries extractives en Afrique, en alliant excellence opérationnelle, innovation et responsabilité.",
                      en:"To be a benchmark partner in the transformation of Africa's extractive industries, combining operational excellence, innovation and responsibility.",
                      zh:"成为非洲采掘业转型的标杆合作伙伴,兼具卓越运营、创新精神与责任担当。"},

  "svc.eyebrow":{fr:"Notre offre globale",en:"Our integrated offer",zh:"我们的综合服务"},
  "svc.h2":{fr:"Une offre intégrée autour de quatre piliers",en:"An integrated offer built on four pillars",zh:"基于四大支柱的综合服务体系"},
  "svc.lead":{fr:"Du conseil à l'exécution, nous couvrons l'ensemble de la chaîne de valeur du secteur extractif.",
              en:"From advisory to execution, we cover the entire value chain of the extractive sector.",
              zh:"从咨询到落地执行,我们覆盖采掘行业的全部价值链。"},

  "svc.1.t":{fr:"Conseil technique & opérationnel, formation et développement",en:"Technical & operational advisory, training and development",zh:"技术与运营咨询、培训与发展"},
  "svc.1.i1":{fr:"Évaluation des ressources et planification minière",en:"Resource assessment and mine planning",zh:"资源评估与矿山规划"},
  "svc.1.i2":{fr:"Optimisation de la production et des coûts",en:"Production and cost optimisation",zh:"生产与成本优化"},
  "svc.1.i3":{fr:"Études de faisabilité et conseil en fusions-acquisitions",en:"Feasibility studies and M&A advisory",zh:"可行性研究与并购咨询"},
  "svc.1.i4":{fr:"Analyse des conventions minières et contrats avant finalisation",en:"Review of mining conventions and contracts before signing",zh:"签约前矿业协议与合同审核"},
  "svc.1.i5":{fr:"Mise en place des systèmes comptables",en:"Setting up accounting systems",zh:"建立会计核算体系"},
  "svc.1.i6":{fr:"Suivi des opérations et performance des sites (budget, prévision, scénarios)",en:"Operations monitoring and site performance (budget, forecast, scenarios)",zh:"运营监控与现场绩效管理(预算、预测、情景分析)"},
  "svc.1.i7":{fr:"Optimisation du working capital",en:"Working-capital optimisation",zh:"营运资金优化"},
  "svc.1.i8":{fr:"Formation (finance, fiscalité, RH, leadership, géologie/mine et métallurgie)",en:"Training (finance, tax, HR, leadership, geology/mining and metallurgy)",zh:"培训(财务、税务、人力资源、领导力、地质/采矿及冶金)"},
  "svc.1.i9":{fr:"Sécurité, santé et efficacité opérationnelle",en:"Safety, health and operational efficiency",zh:"安全、健康与运营效率"},
  "svc.1.i10":{fr:"Gestion du changement",en:"Change management",zh:"变革管理"},

  "svc.2.t":{fr:"Transformation digitale & innovation",en:"Digital transformation & innovation",zh:"数字化转型与创新"},
  "svc.2.i1":{fr:"Digitalisation des opérations",en:"Digitalisation of operations",zh:"运营数字化"},
  "svc.2.i2":{fr:"Systèmes de pilotage et data analytics",en:"Performance-management systems and data analytics",zh:"绩效管理系统与数据分析"},
  "svc.2.i3":{fr:"Automatisation des processus financiers et opérationnels",en:"Automation of financial and operational processes",zh:"财务与运营流程自动化"},
  "svc.2.i4":{fr:"Solutions innovantes pour la productivité et la traçabilité",en:"Innovative solutions for productivity and traceability",zh:"提升生产力与可追溯性的创新解决方案"},
  "svc.2.i5":{fr:"Accompagnement à la transformation organisationnelle",en:"Support for organisational transformation",zh:"组织转型支持"},
  "svc.2.i6":{fr:"Développement et maintenance de sites web",en:"Website development and maintenance",zh:"网站开发与维护"},

  "svc.3.t":{fr:"Durabilité, ESG & développement local",en:"Sustainability, ESG & local development",zh:"可持续发展、ESG与本地化发展"},
  "svc.3.i1":{fr:"Études d'impact environnemental et social",en:"Environmental and social impact studies",zh:"环境与社会影响评估"},
  "svc.3.i2":{fr:"Mise en conformité et certification (QSE, ISO, etc.)",en:"Compliance and certification (QSE, ISO, etc.)",zh:"合规与认证(QSE、ISO等)"},
  "svc.3.i3":{fr:"Développement du contenu local",en:"Local content development",zh:"本地化内容发展"},
  "svc.3.i4":{fr:"Intégration des communautés et chaînes de valeur locales",en:"Integration of communities and local value chains",zh:"社区与本地价值链整合"},
  "svc.3.i5":{fr:"Gouvernance responsable et création de valeur durable",en:"Responsible governance and sustainable value creation",zh:"负责任治理与可持续价值创造"},

  "svc.4.t":{fr:"Conseil financier, stratégique & risques",en:"Financial, strategic & risk advisory",zh:"财务、战略与风险咨询"},
  "svc.4.i1":{fr:"Diagnostic financier et restructuration",en:"Financial diagnostics and restructuring",zh:"财务诊断与重组"},
  "svc.4.i2":{fr:"Études de rentabilité et d'investissement",en:"Profitability and investment studies",zh:"盈利能力与投资研究"},
  "svc.4.i3":{fr:"Optimisation fiscale et conformité",en:"Tax optimisation and compliance",zh:"税务优化与合规"},
  "svc.4.i4":{fr:"Audit et optimisation des immobilisations, stocks, working capital et assurances",en:"Audit and optimisation of fixed assets, stock, working capital and insurance",zh:"固定资产、库存、营运资金及保险的审计与优化"},
  "svc.4.i5":{fr:"Gestion des risques et amélioration des performances",en:"Risk management and performance improvement",zh:"风险管理与绩效提升"},
  "svc.4.i6":{fr:"Structuration et mobilisation de financements",en:"Structuring and raising of financing",zh:"融资架构设计与募集"},
  "svc.4.i7":{fr:"Accompagnement des CEO/CFO en stratégie et pilotage opérationnel",en:"Supporting CEOs/CFOs on strategy and operational management",zh:"为CEO/CFO提供战略与运营管理支持"},

  "val.eyebrow":{fr:"Nos valeurs",en:"Our values",zh:"我们的价值观"}, "val.h2":{fr:"Ce qui guide notre travail",en:"What guides our work",zh:"指引我们工作的原则"},
  "val.clients.t":{fr:"Nos clients",en:"Our clients",zh:"我们的客户"},
  "val.clients.i1":{fr:"Entreprises minières (majors, juniors, producteurs)",en:"Mining companies (majors, juniors, producers)",zh:"矿业公司(大型企业、初级勘探公司、生产商)"},
  "val.clients.i2":{fr:"Investisseurs et institutions financières",en:"Investors and financial institutions",zh:"投资者与金融机构"},
  "val.clients.i3":{fr:"États, régulateurs et agences publiques",en:"Governments, regulators and public agencies",zh:"政府、监管机构与公共部门"},
  "val.clients.i4":{fr:"PME locales et partenaires industriels",en:"Local SMEs and industrial partners",zh:"本地中小企业与产业合作伙伴"},
  "val.clients.i5":{fr:"Organisations internationales",en:"International organisations",zh:"国际组织"},

  "val.value.t":{fr:"Notre valeur ajoutée",en:"Our added value",zh:"我们的附加价值"},
  "val.value.i1":{fr:"Expertise multidisciplinaire sectorielle",en:"Multidisciplinary sector expertise",zh:"多学科行业专长"},
  "val.value.i2":{fr:"Approche orientée résultats et données",en:"Results- and data-driven approach",zh:"以结果和数据为导向的方法"},
  "val.value.i3":{fr:"Maîtrise de l'environnement minier et des réalités locales",en:"Command of the mining environment and local realities",zh:"深谙矿业环境与本地实际情况"},
  "val.value.i4":{fr:"Intégration de solutions digitales innovantes",en:"Integration of innovative digital solutions",zh:"整合创新数字解决方案"},
  "val.value.i5":{fr:"Réduction des risques et optimisation des performances",en:"Risk reduction and performance optimisation",zh:"降低风险并优化绩效"},
  "val.value.i6":{fr:"Création de valeur durable et inclusive",en:"Sustainable and inclusive value creation",zh:"可持续且包容性的价值创造"},

  "val.diff.t":{fr:"Ce qui nous distingue",en:"What sets us apart",zh:"我们的独特优势"},
  "val.diff.intro":{fr:"Une double expertise, opérationnelle et stratégique. WARA intervient :",en:"A dual expertise, operational and strategic. WARA works:",zh:"兼具运营与战略的双重专长。WARA的工作覆盖:"},
  "val.diff.a.t":{fr:"Sur le terrain",en:"On the ground",zh:"现场一线"}, "val.diff.a.d":{fr:"Opérations minières, production, coûts",en:"Mining operations, production, costs",zh:"矿山运营、生产与成本"},
  "val.diff.b.t":{fr:"Au niveau stratégique",en:"At the strategic level",zh:"战略层面"}, "val.diff.b.d":{fr:"Investisseurs, gouvernance, financement",en:"Investors, governance, financing",zh:"投资者、治理与融资"},

  "val.values.t":{fr:"Nos valeurs",en:"Our values",zh:"我们的价值观"},
  "val.values.1":{fr:"Intégrité & transparence",en:"Integrity & transparency",zh:"诚信与透明"},
  "val.values.2":{fr:"Excellence",en:"Excellence",zh:"卓越"},
  "val.values.3":{fr:"Innovation & digitalisation",en:"Innovation & digitalisation",zh:"创新与数字化"},
  "val.values.4":{fr:"Responsabilité & durabilité",en:"Responsibility & sustainability",zh:"责任与可持续性"},
  "val.values.5":{fr:"Collaboration & partenariats",en:"Collaboration & partnerships",zh:"协作与合作伙伴关系"},
  "val.values.6":{fr:"Développement local",en:"Local development",zh:"本地发展"},

  "team.eyebrow":{fr:"Équipe dirigeante & pool d'experts",en:"Leadership team & expert pool",zh:"领导团队与专家库"},
  "team.h2":{fr:"Des dirigeants aguerris, un réseau d'experts",en:"Seasoned leaders, a network of experts",zh:"经验丰富的领导者,广泛的专家网络"},
  "team.1.role":{fr:"Finance, fiscalité & optimisation · 33+ ans",en:"Finance, tax & optimisation · 33+ yrs",zh:"财务、税务与优化 · 33年以上经验"},
  "team.1.bio":{fr:"Plus de 33 ans d'expérience dans l'industrie minière, avec une expertise en finance, fiscalité et optimisation des opérations. Diplômé de HEC Liège (Belgique) et inscrit à l'ordre des Experts-Comptables de Zambie, il a occupé des postes de direction (CFO et DG par intérim) au sein de groupes internationaux tels qu'AngloGold Ashanti, First Quantum Minerals, Endeavour Mining et ArcelorMittal. Il a piloté des opérations dans plusieurs pays africains, générant des gains significatifs. Reconnu pour son leadership et sa capacité de négociation, il a participé à l'élaboration de plusieurs conventions minières, de la phase de construction à la phase opérationnelle, en juridictions francophone et anglophone.",
                en:"Over 33 years' experience in the mining industry, with expertise in finance, taxation and operational optimisation. A graduate of HEC Liège (Belgium) and a member of the Institute of Chartered Accountants of Zambia, he has held leadership roles (interim CFO and MD) within international groups such as AngloGold Ashanti, First Quantum Minerals, Endeavour Mining and ArcelorMittal. He has led operations across several African countries, generating significant gains. Recognised for his leadership and negotiation skills, he has contributed to several mining conventions, from the construction phase through to operations, in both Francophone and Anglophone jurisdictions.",
                zh:"拥有33年以上矿业行业经验,专长于财务、税务与运营优化。毕业于比利时列日高商(HEC Liège),并为赞比亚特许会计师协会会员,曾在英美黄金阿散蒂(AngloGold Ashanti)、第一量子矿业(First Quantum Minerals)、Endeavour Mining及安赛乐米塔尔(ArcelorMittal)等国际集团担任领导职务(临时CFO及总经理)。他曾主导多个非洲国家的运营,创造了显著效益。凭借出色的领导力与谈判能力,他参与了多项矿业协议的制定,涵盖从建设阶段到运营阶段,涉及法语区与英语区多个司法管辖区。"},
  "team.1.skill.1":{fr:"Finance",en:"Finance",zh:"财务"},
  "team.1.skill.2":{fr:"Approvisionnement",en:"Procurement",zh:"采购"},
  "team.1.skill.3":{fr:"Opérations",en:"Operations",zh:"运营"},
  "team.1.skill.4":{fr:"RH",en:"HR",zh:"人力资源"},
  "team.1.skill.5":{fr:"Stratégies",en:"Strategy",zh:"战略"},
  "team.1.skill.6":{fr:"Fiscalité & optimisation",en:"Tax & optimisation",zh:"税务与优化"},

  "team.2.role":{fr:"Audit, conformité & transformation · 27+ ans",en:"Audit, compliance & transformation · 27+ yrs",zh:"审计、合规与转型 · 27年以上经验"},
  "team.2.bio":{fr:"Titulaire d'un master spécialisé de l'ESC Lille et fort de plus de 27 ans d'expérience en finance, audit, conformité, RH et transformation stratégique. En 2025, il fonde LIFE CONSULTING et devient administrateur d'ALIOS FINANCE Côte d'Ivoire. Il a précédemment occupé les fonctions de CEO par intérim et directeur Corporate & Risques/Conformité chez Orange Money Group, où il a dirigé pendant près de dix ans le Centre d'expertise en conformité, avec des responsabilités clés en audit, RH et gouvernance sur la zone Afrique et Moyen-Orient. Il a débuté sa carrière comme chef de mission en cabinet d'expertise comptable au Mali.",
                en:"Holds a specialised Master's from ESC Lille and over 27 years' experience in finance, audit, compliance, HR and strategic transformation. In 2025 he founded LIFE CONSULTING and became a director of ALIOS FINANCE Côte d'Ivoire. He previously served as interim CEO and Corporate & Risk/Compliance Director at Orange Money Group, where he led the Compliance Centre of Expertise for nearly ten years, with key responsibilities in audit, HR and governance across Africa and the Middle East. He began his career as an engagement manager in an accounting firm in Mali.",
                zh:"持有法国里尔高商(ESC Lille)专业硕士学位,拥有27年以上财务、审计、合规、人力资源与战略转型经验。2025年创立LIFE CONSULTING,并出任科特迪瓦ALIOS FINANCE董事。此前曾在Orange Money Group担任临时CEO及企业风险/合规总监,近十年间领导该集团的合规专业中心,负责非洲及中东地区的审计、人力资源与治理等关键职责。职业生涯始于马里一家会计师事务所的项目负责人。"},
  "team.3.role":{fr:"Exploration & géosciences",en:"Exploration & geoscience",zh:"勘探与地球科学"},
  "team.3.bio":{fr:"Géologue chevronné, formé à l'Université McGill (PhD, Canada), à l'Université Memorial de Terre-Neuve (MSc) et à l'Université de Glasgow (BSc, Écosse). Il possède une expertise complète en exploration minière, de la prospection initiale aux études de faisabilité, et est personne qualifiée (QP) inscrite auprès de l'Ordre des géoscientifiques professionnels de l'Ontario. Spécialiste de la génération de cibles à toutes les échelles, il cumule 14 ans d'expérience académique et plus de 20 ans dans l'industrie. Il a dirigé des programmes multidisciplinaires en Afrique et en Europe, incluant géochimie, forages et télédétection.",
                en:"A seasoned geologist trained at McGill University (PhD, Canada), Memorial University of Newfoundland (MSc) and the University of Glasgow (BSc, Scotland). He has comprehensive expertise in mineral exploration, from initial prospecting to feasibility studies, and is a Qualified Person (QP) registered with the Professional Geoscientists of Ontario. A specialist in target generation at every scale, he combines 14 years in academia with over 20 years in industry, and has led multidisciplinary programmes across Africa and Europe including geochemistry, drilling and remote sensing.",
                zh:"经验丰富的地质学家,分别在加拿大麦吉尔大学(博士)、纽芬兰纪念大学(硕士)及苏格兰格拉斯哥大学(学士)接受专业训练。他在矿产勘探方面拥有全面的专业知识,涵盖从初期勘查到可行性研究的各个阶段,并为安大略省专业地球科学家协会注册的合格人士(QP)。作为各种尺度靶区生成方面的专家,他兼具14年学术经验与20余年行业经验,曾主导非洲与欧洲多个跨学科项目,涉及地球化学、钻探与遥感技术。"},
  "team.4.role":{fr:"Métallurgie & production · 27+ ans",en:"Metallurgy & production · 27+ yrs",zh:"冶金与生产 · 27年以上经验"},
  "team.4.bio":{fr:"Plus de 27 ans d'expérience dans l'industrie minière et titulaire d'une maîtrise en métallurgie (Université de Moscou). Il a occupé des postes stratégiques : surintendant de production, directeur d'usine et directeur général par intérim. Il a contribué de manière significative à l'amélioration des performances industrielles par l'optimisation des procédés et l'analyse des rendements, notamment à la Semos (AngloGold Ashanti) pour le traitement (broyage, lixiviation, adsorption, élution, régénération du carbone). En 2025, il a participé à des audits de procédés pour plusieurs sociétés minières en Afrique de l'Ouest.",
                en:"More than 27 years' experience in the mining industry and a Master's in Metallurgy (University of Moscow). He has held strategic roles: production superintendent, plant manager and interim general manager. He has contributed significantly to improving industrial performance through process optimisation and yield analysis, notably at Semos (AngloGold Ashanti) for processing (grinding, leaching, adsorption, elution, carbon regeneration). In 2025 he took part in process audits for several mining companies in West Africa.",
                zh:"拥有27年以上矿业行业经验,持有莫斯科大学冶金学硕士学位。曾担任生产主管、厂长及临时总经理等战略职务。他通过工艺优化与产率分析显著提升了工业绩效,尤其是在Semos(英美黄金阿散蒂旗下)负责选矿工艺(磨矿、浸出、吸附、洗脱、活性炭再生)。2025年,他参与了西非多家矿业公司的工艺审计工作。"},

  "why.eyebrow":{fr:"Pourquoi WARA",en:"Why WARA",zh:"为何选择WARA"},
  "why.h2":{fr:"Du conseil à l'exécution, une chaîne de valeur complète",en:"From advisory to execution, a complete value chain",zh:"从咨询到执行,完整的价值链"},
  "why.partner.tag":{fr:"Notre partenaire stratégique",en:"Our strategic partner",zh:"我们的战略合作伙伴"},
  "why.partner.p":{fr:"WARA et MBI sont complémentaires : WARA apporte l'expertise stratégique, financière et de transformation, tandis que MBI fournit des solutions opérationnelles concrètes et des ressources terrain. Ensemble, elles couvrent toute la chaîne de valeur, du conseil à l'exécution, avec une approche intégrée et performante pour le secteur extractif.",
                   en:"WARA and MBI are complementary: WARA brings strategic, financial and transformation expertise, while MBI provides concrete operational solutions and on-the-ground resources. Together they cover the entire value chain, from advisory to execution, with an integrated, high-performing approach for the extractive sector.",
                   zh:"WARA与MBI优势互补:WARA提供战略、财务与转型方面的专业能力,MBI则提供切实可行的运营解决方案与现场资源。两者共同覆盖从咨询到执行的完整价值链,为采掘行业带来一体化、高效能的解决方案。"},
  "why.why.tag":{fr:"Pourquoi nous choisir",en:"Why choose us",zh:"为何选择我们"},
  "why.why.t":{fr:"Passer d'une gestion traditionnelle à une approche moderne",en:"Moving from traditional management to a modern approach",zh:"从传统管理迈向现代化管理"},
  "why.why.p":{fr:"Parce que nous aidons nos clients à passer d'une gestion traditionnelle à une approche moderne, performante et digitalisée, capable de répondre aux enjeux actuels du secteur extractif.",
               en:"Because we help our clients move from traditional management to a modern, high-performing and digitalised approach, capable of meeting the current challenges of the extractive sector.",
               zh:"因为我们帮助客户从传统管理模式转向现代化、高效能且数字化的管理方式,从而应对采掘行业当前面临的各项挑战。"},

  "contact.eyebrow":{fr:"Contact",en:"Contact",zh:"联系方式"}, "contact.h2":{fr:"Parlons de votre projet",en:"Let's talk about your project",zh:"聊聊您的项目"},
  "contact.lead":{fr:"Une question, un projet ou besoin d'un devis ? Notre équipe est à votre écoute.",en:"A question, a project or need a quote? Our team is here to help.",zh:"有疑问、项目需求或需要报价?我们的团队随时为您提供帮助。"},
  "contact.phone":{fr:"Téléphone",en:"Phone",zh:"电话"}, "contact.email":{fr:"E-mail",en:"Email",zh:"电子邮箱"}, "contact.web":{fr:"Site web",en:"Website",zh:"网站"},
  "contact.note":{fr:"N'hésitez pas à nous appeler ou à nous écrire, nous vous répondrons dans les meilleurs délais.",en:"Don't hesitate to call or write to us; we'll get back to you as soon as possible.",zh:"欢迎随时致电或发送邮件与我们联系,我们将尽快回复您。"},

  "form.name":{fr:"Nom",en:"Name",zh:"姓名"}, "form.email":{fr:"Courriel",en:"Email",zh:"电子邮箱"}, "form.message":{fr:"Message",en:"Message",zh:"留言内容"},
  "form.submit":{fr:"Envoyer le message",en:"Send message",zh:"发送信息"},

  "footer.blurb":{fr:"Conseil spécialisé dans les industries extractives en Afrique et à l'international.",en:"Advisory firm specialised in the extractive industries, in Africa and internationally.",zh:"专注于非洲及国际采掘行业的咨询公司。"},
  "footer.nav":{fr:"Navigation",en:"Navigation",zh:"导航"}, "footer.contact":{fr:"Contact",en:"Contact",zh:"联系方式"}, "footer.rights":{fr:"Tous droits réservés.",en:"All rights reserved.",zh:"版权所有,保留一切权利。"}
};

const STATUS = {
  ok:  { fr:"Merci ! Votre message est prêt à être envoyé depuis votre messagerie.", en:"Thanks! Your message is ready to send from your email app.", zh:"感谢您!您的消息已准备好通过邮件应用发送。" },
  sent:{ fr:"Merci ! Votre message a bien été envoyé.", en:"Thanks! Your message has been sent.", zh:"感谢您!您的消息已成功发送。" },
  err: { fr:"Merci de remplir tous les champs requis.", en:"Please fill in all required fields.", zh:"请填写所有必填字段。" }
};

/* ============ LANGUAGE ============ */
let lang = localStorage.getItem("wara-lang") || "fr";

function applyLang(l){
  lang = l;
  document.documentElement.lang = l;
  document.querySelectorAll("[data-i18n]").forEach(el=>{
    const t = I18N[el.getAttribute("data-i18n")];
    if(!t) return;
    if(el.tagName === "META") el.setAttribute("content", t[l]);
    else el.textContent = t[l];
  });
  document.querySelectorAll(".lang button").forEach(b=>{
    const on = b.dataset.lang === l;
    b.classList.toggle("is-active", on);
    b.setAttribute("aria-pressed", on ? "true" : "false");
  });
  localStorage.setItem("wara-lang", l);
}

document.querySelectorAll(".lang button").forEach(b=>{
  b.addEventListener("click", ()=> applyLang(b.dataset.lang));
});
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
