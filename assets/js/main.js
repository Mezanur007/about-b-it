/**
 * BI Technology — Company Profile
 * Bilingual (English / Arabic) Interactive Website
 */
(function () {
  'use strict';

  var currentLang = localStorage.getItem('b-it-lang') || 'en';
  var chartInstances = {};

  /* ═══════════════════════════════════════════════
     TRANSLATIONS
     ═══════════════════════════════════════════════ */
  var t = {
    en: {
      nav_home:'Home',nav_story:'Our Story',nav_services:'Services',nav_products:'Products',
      nav_projects:'Projects',nav_technology:'Technology',nav_leadership:'Leadership',
      nav_growth:'Growth',nav_partners:'Partners',nav_vision:'Vision 2030',
      hero_badge1:'Founded in Riyadh',hero_badge2:'Operating across 3 countries',
      hero_badge3:'100% internal development team',hero_badge4:'AI-powered custom solutions',
      hero_title1:"Building Saudi Arabia\u2019s",hero_title_highlight:'Intelligent Digital Future',
      hero_desc:'BI Technology is a Saudi technology company building custom software, AI-powered platforms, SaaS products, enterprise systems, mobile applications, and intelligent automation solutions for ambitious organizations.',
      hero_btn1:'Explore Our Capabilities',hero_btn2:'Discover Our Products',
      stats_title:'Company at a Glance',stat1_label:'Team Members',stat2_label:'Completed Projects',
      stat3_label:'Active Clients',stat4_label:'Clients Served',stat5_label:'Industries Served',
      stat6_label:'Countries of Operation',stat7_label:'Business Growth',stat8_label:'Client Satisfaction',
      story_label:'Our Story',story_title:'From a Four-Person Team to an AI-Driven Technology Company',
      story_p1:'BI Technology was founded in Riyadh in 2025 by Faisal Mohammed and Mezanur Maruf after identifying the growing demand for high-quality technology services in Saudi Arabia.',
      story_p2:'The company began with a four-person team focused on website development, digital marketing, and search engine optimization. Its first major client was Madar Al Khair, and its first significant technology project was the Slaughterhouse Automation System.',
      story_p3:'As demand grew, BI Technology expanded its internal team, gained repeat clients, and transformed its business focus from marketing services into custom software development, artificial intelligence, SaaS platforms, enterprise systems, and intelligent operational automation.',
      story_p4:'Today, BI Technology develops its solutions entirely through its internal team, allowing the company to maintain quality, transparency, speed, security, and direct accountability throughout every project.',
      timeline_year1:'2025',timeline_year2:'2026',
      tl1_1:'Founded in Riyadh',tl1_2:'Four-person founding team',tl1_3:'Started with websites, SEO, and digital marketing',
      tl1_4:'First major client: Madar Al Khair',tl1_5:'First flagship project: Slaughterhouse Automation',
      tl2_1:'Expanded to 17 team members',tl2_2:'45+ completed projects',tl2_3:'35+ clients served',
      tl2_4:'Shifted toward AI-powered custom software',tl2_5:'Expanded international operations',tl2_6:'Recorded 140% growth',
      mission_title:'Our Mission',mission_text:'To empower organizations with secure, intelligent, and customized technology solutions that improve operations, accelerate sustainable growth, and create measurable long-term business value.',
      vision_title:'Our Vision',vision_text:"To become Saudi Arabia\u2019s number-one technology company and a trusted regional and international leader in custom software, SaaS products, enterprise platforms, and artificial intelligence solutions.",
      values_title:'Our Values',val1:'Quality Without Compromise',val2:'Speed with Discipline',val3:'Complete Transparency',
      val4:'Client-Centered Innovation',val5:'Internal Ownership',val6:'Security and Reliability',
      val7:'Continuous Improvement',val8:'Measurable Business Impact',
      services_label:'What We Do',services_title:'Custom Software and AI-Driven Business Solutions',
      srv1_title:'Custom Software Development',srv1_desc:'Tailored systems built around the actual workflows, challenges, and goals of each organization.',
      srv2_title:'Artificial Intelligence Solutions',srv2_desc:'Custom AI platforms, intelligent assistants, predictive systems, computer vision, automated analysis, and business recommendations.',
      srv3_title:'SaaS Product Development',srv3_desc:'Secure and scalable cloud products designed for subscription-based growth and multi-tenant operations.',
      srv4_title:'ERP and Enterprise Platforms',srv4_desc:'Integrated platforms connecting finance, sales, HR, inventory, operations, reporting, and management.',
      srv5_title:'Web and Mobile Applications',srv5_desc:'High-performance websites, portals, dashboards, and mobile apps for iOS and Android.',
      srv6_title:'Workflow Automation',srv6_desc:'Transforming manual and fragmented processes into connected, automated, and measurable digital workflows.',
      srv7_title:'Computer Vision and AI Cameras',srv7_desc:'Camera-based attendance, theft detection, operational monitoring, behavior analysis, and intelligent alerts.',
      srv8_title:'IT Infrastructure',srv8_desc:'Hardware, POS solutions, networking, CCTV, servers, cloud deployment, and managed infrastructure.',
      srv9_title:'Cybersecurity Through Strategic Partners',srv9_desc:'Specialized cybersecurity services delivered through trusted strategic technology partners.',
      why_label:'Why Choose B-IT',why_title:'Why Organizations Choose B-IT',
      why1_title:'Competitive Budget',why1_desc:'Enterprise-quality solutions structured around practical and competitive commercial models.',
      why2_title:'High Quality',why2_desc:'Strong technical architecture, professional UI/UX, structured testing, and reliable delivery standards.',
      why3_title:'Faster Delivery',why3_desc:'An internal multidisciplinary team enables faster decisions, implementation, and project execution.',
      why4_title:'Complete Transparency',why4_desc:'Clear scope, visible progress, direct communication, and honest reporting throughout the project.',
      why5_title:'100% Internal Development',why5_desc:"Every core solution is built by BI Technology\u2019s internal team without outsourcing project ownership.",
      why6_title:'Business-First Approach',why6_desc:'Technology decisions are based on operational value, measurable outcomes, and long-term scalability.',
      products_label:'Our Products',products_title:'Proprietary Technology Platforms',
      prod1_cat:'AI-Powered Enterprise Resource Planning',prod1_desc:"BITEX is BI Technology\u2019s proprietary enterprise platform connecting accounting, finance, sales, procurement, inventory, warehouses, HR, payroll, projects, assets, manufacturing, CRM, quality, reporting, and intelligent business recommendations in one scalable ecosystem.",
      prod2_cat:'AI-Powered CRM and Business Operations',prod2_desc:'SEER connects customer relationships, sales pipelines, quotations, contracts, invoicing, collections, finance, tasks, projects, HR, WhatsApp communications, and AI-guided business actions.',
      prod3_cat:'School Management and Education ERP',prod3_desc:'A complete digital ecosystem for school administration, students, teachers, academics, fees, HR, payroll, communication, transportation, libraries, examinations, and reporting.',
      prod4_cat:'Hotel Management System',prod4_desc:'An integrated hotel platform for reservations, rooms, pricing, check-in, check-out, housekeeping, guests, employees, reporting, and online bookings.',
      prod5_cat:'POS and Business Management',prod5_desc:'A streamlined point-of-sale and business management solution supporting daily sales, transactions, inventory, and operational reporting.',
      prod6_cat:'Automotive Workshop Management',prod6_status:'Under Active Development',prod6_desc:'A specialized platform for automotive workshops covering customers, vehicles, repair orders, technicians, spare parts, inventory, billing, and service tracking.',
      projects_label:'Flagship Projects',projects_title:'Solutions That Define Our Work',
      proj1_title:'BITEX',proj1_desc:"BI Technology\u2019s proprietary AI-powered enterprise platform integrating 16 business modules into one scalable ecosystem.",
      proj2_title:'SEER',proj2_desc:'An intelligent CRM and business operations platform connecting sales, finance, projects, HR, and AI-driven insights.',
      proj3_title:'Slaughterhouse Automation System',proj3_desc:"BI Technology\u2019s first major automation project, developed for Madar Al Khair to digitize and improve critical slaughterhouse operations.",
      proj4_title:'AI Camera Solutions',proj4_desc:'Custom computer-vision solutions for intelligent monitoring, attendance, operational compliance, theft detection, and automated alerts.',
      proj5_title:'Smart Coordinator',proj5_desc:'A smart healthcare and clinic coordination platform connecting doctors, managers, appointments, treatment plans, patients, communications, and operational insights.',
      impact_label:'Client Impact',impact_title:'Measurable Results Across Selected Projects',
      imp1_label:'Reduction in Operational Time',imp2_label:'Reduction in Manual Work',imp3_label:'Increase in Revenue',
      imp4_label:'Increase in Sales',imp5_label:'Improvement in Customer Response Time',
      impact_note:'Results vary by project and are based on selected client implementations.',
      charts_label:'Performance',charts_title:'Growth and Strategic Overview',
      chart1_title:'Business Growth Index',chart2_title:'Strategic Portfolio Focus',chart3_title:'Operational Presence \u2014 3 Countries',
      chart2_note:"Portfolio distribution is a presentation-based overview of the company\u2019s strategic focus.",
      chart3_note:'This chart represents operational presence, not equal revenue or team distribution.',
      tech_label:'Technology Stack',tech_title:'The Technologies We Work With',
      tech_cat1:'Frontend',tech_cat2:'Backend',tech_cat3:'Databases',tech_cat4:'Cloud & Infrastructure',tech_cat5:'AI & Intelligent Systems',
      tech_statement:'BI Technology builds custom AI solutions using multiple AI providers, APIs, frameworks, and deployment models according to each client\u2019s operational and security requirements.',
      industries_label:'Industries',industries_title:'Industries We Serve',
      ind1:'Government and Public Sector',ind2:'Enterprise Operations',ind3:'Healthcare and Clinics',ind4:'Education',
      ind5:'Hospitality',ind6:'Retail',ind7:'Automotive',ind8:'Real Estate',ind9:'Logistics and Warehousing',
      ind10:'Food and Agriculture',ind11:'Professional Services',ind12:'E-commerce',
      leadership_label:'Leadership',leadership_title:'Our Leadership Team',
      leader1_name:'Faisal Mohammed',leader1_role:'Founder and Chief Operating Officer \u2014 COO',
      leader1_bio:"Faisal Mohammed leads BI Technology\u2019s operational strategy, business development, client relationships, and organizational growth. His focus is building a Saudi technology company recognized for speed, transparency, quality, and measurable business value.",
      leader2_name:'Mezanur Maruf',leader2_role:'Co-Founder and Chief Technology Officer \u2014 CTO',
      leader2_bio:"Mezanur Maruf leads BI Technology\u2019s technical strategy, software architecture, product engineering, and artificial intelligence development. He oversees the internal technology team and ensures that every solution is secure, scalable, and aligned with the client\u2019s operational requirements.",
      founder_label:'A Message from Our Founder',
      founder_quote:"We founded BI Technology with a clear ambition: to build a Saudi technology company capable of competing through quality, speed, transparency, and real business value. We do not simply deliver software. We study how organizations operate, identify their challenges, and build intelligent solutions that help them grow. Our goal is to contribute to Saudi Arabia\u2019s digital future and become a trusted technology partner for businesses and government organizations across the Kingdom.",
      founder_sig_name:'Faisal Mohammed',founder_sig_title:'Founder and COO, BI Technology',
      clients_label:'Trusted By',clients_title:'Selected Clients',
      client_placeholder:'Client logos will be displayed here. Add logos to assets/images/clients/',
      partners_label:'Partners',partners_title:'Strategic Technology Partners',
      partners_desc:'Strategic technology relationships that expand delivery capabilities and specialist expertise.',
      partner1_name:'Brain Station 23',partner1_badge:'Formal Agreement',
      partner2_name:'JoulesLabs',partner2_badge:'Technology Partner',
      partner3_name:'Augmex Technologies',partner3_badge:'Formal Agreement',
      partners_note:'Formal written agreements exist with Brain Station 23 and Augmex Technologies.',
      locations_label:'Locations',locations_title:'Our Operational Presence',
      loc1_country:'Saudi Arabia',loc1_sub:'Riyadh Headquarters',loc1_1:'Physical office',loc1_2:'Primary operating market',loc1_3:'Service coverage across Saudi Arabia, including Jeddah and Dammam',
      loc2_country:'United Kingdom',loc2_sub:'Active Operating Branch',loc2_1:'Serving UK and European opportunities',
      loc3_country:'Afghanistan',loc3_sub:'Operational Presence',loc3_1:'Supporting regional business and distribution activities',
      vision_label:'Vision 2030',vision2030_title:'Our Ambition for 2030',
      vision2030_p1:"By 2030, BI Technology aims to become Saudi Arabia\u2019s number-one technology company\u2014a trusted national, regional, and international leader in custom software, SaaS platforms, enterprise systems, and artificial intelligence solutions.",
      vision2030_p2:"The company\u2019s ambition is to support digital transformation across the Kingdom, work with government organizations, develop globally competitive Saudi technology products, create high-value technical employment, and contribute meaningfully to the objectives of Saudi Vision 2030.",
      vg1:'Saudi Market Leadership',vg2:'Government Technology Partnerships',vg3:'Regional AI Expansion',vg4:'Global Saudi SaaS Products',
      cta_title:"Let\u2019s Build the Next Intelligent Solution",
      cta_desc:'Whether you need a custom enterprise system, an AI-powered platform, a SaaS product, a mobile application, or a complete digital transformation solution, BI Technology is ready to turn complex business requirements into scalable technology.',
      cta_btn1:'Start a Conversation',cta_btn2:'View Our Capabilities',
      modal_text:'Contact details can be added here.',modal_close:'Close',
      footer_desc:'BI Technology is a Saudi technology company building custom software, AI-powered platforms, SaaS products, enterprise systems, and intelligent business automation.',
      footer_nav:'Navigation',footer_locations:'Locations',
      footer_copyright:'BI Technology. All rights reserved.',
      chart1_year1:'2025',chart1_year2:'2026',growth_pct:'Growth %',
      chart2_label1:'Custom Software',chart2_label2:'AI Solutions',chart2_label3:'SaaS Products',chart2_label4:'Web & Mobile',chart2_label5:'Infra & POS',
      chart3_l1:'Saudi Arabia',chart3_l2:'United Kingdom',chart3_l3:'Afghanistan'
    },
    ar: {
      nav_home:'الرئيسية',nav_story:'قصتنا',nav_services:'خدماتنا',nav_products:'منتجاتنا',
      nav_projects:'مشاريعنا',nav_technology:'تقنياتنا',nav_leadership:'القيادة',
      nav_growth:'نمونا',nav_partners:'شركاؤنا',nav_vision:'رؤية 2030',
      hero_badge1:'تأسست في الرياض',hero_badge2:'تواجد تشغيلي في 3 دول',
      hero_badge3:'فريق تطوير داخلي بالكامل',hero_badge4:'حلول ذكاء اصطناعي مخصصة',
      hero_title1:'نبني المستقبل الرقمي الذكي',hero_title_highlight:'للمملكة العربية السعودية',
      hero_desc:'بي آي تكنولوجي شركة تقنية سعودية متخصصة في بناء البرمجيات المخصصة، والمنصات المدعومة بالذكاء الاصطناعي، ومنتجات البرمجيات كخدمة، والأنظمة المؤسسية، وتطبيقات الجوال، وحلول الأتمتة الذكية للمنشآت الطموحة.',
      hero_btn1:'استكشف قدراتنا',hero_btn2:'اكتشف منتجاتنا',
      stats_title:'لمحة عن الشركة',stat1_label:'عضوًا في الفريق',stat2_label:'مشروعًا مكتملًا',
      stat3_label:'عميلًا نشطًا',stat4_label:'عميلًا تمت خدمتهم',stat5_label:'قطاعات تمت خدمتها',
      stat6_label:'دول للتواجد التشغيلي',stat7_label:'نمو في الأعمال',stat8_label:'رضا العملاء',
      story_label:'قصتنا',story_title:'من فريق مكوّن من أربعة أشخاص إلى شركة تقنية تقودها حلول الذكاء الاصطناعي',
      story_p1:'تأسست بي آي تكنولوجي في مدينة الرياض عام 2025 على يد فيصل محمد وميزانور معروف، بعد ملاحظة النمو الكبير في الطلب على الخدمات والحلول التقنية عالية الجودة داخل المملكة العربية السعودية.',
      story_p2:'بدأت الشركة بفريق مكوّن من أربعة أشخاص، وتركزت خدماتها الأولى على تطوير المواقع الإلكترونية والتسويق الرقمي وتحسين محركات البحث. وكان مدار الخير أول عميل رئيسي للشركة، بينما كان مشروع أتمتة المسلخ أول مشروع تقني بارز تنفذه.',
      story_p3:'ومع نمو الطلب، وسّعت بي آي تكنولوجي فريقها الداخلي، ونجحت في بناء علاقات طويلة الأمد مع العملاء، وتحولت من التركيز على خدمات التسويق إلى تطوير البرمجيات المخصصة، وحلول الذكاء الاصطناعي، ومنصات البرمجيات كخدمة، والأنظمة المؤسسية، وأتمتة العمليات التشغيلية.',
      story_p4:'واليوم، تطور الشركة جميع حلولها من خلال فريقها الداخلي بالكامل، مما يضمن جودة التنفيذ، والشفافية، وسرعة الإنجاز، والأمان، والمسؤولية المباشرة خلال جميع مراحل المشروع.',
      timeline_year1:'2025',timeline_year2:'2026',
      tl1_1:'تأسست الشركة في الرياض',tl1_2:'فريق تأسيسي مكوّن من أربعة أشخاص',tl1_3:'البداية في المواقع وتحسين محركات البحث والتسويق',
      tl1_4:'أول عميل رئيسي: مدار الخير',tl1_5:'أول مشروع بارز: أتمتة المسلخ',
      tl2_1:'توسع الفريق إلى 17 عضوًا',tl2_2:'إكمال 45+ مشروعًا',tl2_3:'خدمة أكثر من 35 عميلًا',
      tl2_4:'التحول نحو البرمجيات المخصصة المدعومة بالذكاء الاصطناعي',tl2_5:'التوسع في العمليات الدولية',tl2_6:'تحقيق نمو بنسبة 140%',
      mission_title:'رسالتنا',mission_text:'تمكين المنشآت من خلال حلول تقنية آمنة وذكية ومخصصة، ترفع كفاءة العمليات، وتسرّع النمو المستدام، وتحقق قيمة أعمال ملموسة وطويلة الأمد.',
      vision_title:'رؤيتنا',vision_text:'أن نصبح الشركة التقنية الأولى في المملكة العربية السعودية، وشريكًا موثوقًا ورائدًا إقليميًا ودوليًا في البرمجيات المخصصة، ومنتجات البرمجيات كخدمة، والمنصات المؤسسية، وحلول الذكاء الاصطناعي.',
      values_title:'قيمنا',val1:'جودة بلا تنازل',val2:'سرعة منضبطة',val3:'شفافية كاملة',
      val4:'ابتكار يتمحور حول العميل',val5:'ملكية داخلية للتنفيذ',val6:'الأمان والموثوقية',
      val7:'التحسين المستمر',val8:'أثر أعمال قابل للقياس',
      services_label:'ماذا نقدم',services_title:'البرمجيات المخصصة وحلول الأعمال المدعومة بالذكاء الاصطناعي',
      srv1_title:'تطوير البرمجيات المخصصة',srv1_desc:'أنظمة مخصصة تُبنى وفق سير العمل الفعلي والتحديات والأهداف الخاصة بكل منشأة.',
      srv2_title:'حلول الذكاء الاصطناعي',srv2_desc:'منصات ذكاء اصطناعي مخصصة، ومساعدون أذكياء، وأنظمة تنبؤية، ورؤية حاسوبية، وتحليل آلي، وتوصيات للأعمال.',
      srv3_title:'تطوير منتجات البرمجيات كخدمة',srv3_desc:'منتجات سحابية آمنة وقابلة للتوسع، مصممة للنمو القائم على الاشتراكات وتشغيل عدة عملاء.',
      srv4_title:'أنظمة ERP والمنصات المؤسسية',srv4_desc:'منصات متكاملة تربط المالية والمبيعات والموارد البشرية والمخزون والعمليات والتقارير والإدارة.',
      srv5_title:'تطبيقات الويب والجوال',srv5_desc:'مواقع وبوابات ولوحات تحكم وتطبيقات جوال عالية الأداء لأنظمة iOS وAndroid.',
      srv6_title:'أتمتة سير العمل',srv6_desc:'تحويل العمليات اليدوية والمتفرقة إلى إجراءات رقمية مترابطة ومؤتمتة وقابلة للقياس.',
      srv7_title:'الرؤية الحاسوبية والكاميرات الذكية',srv7_desc:'حضور عبر الكاميرا، وكشف السرقة، ومراقبة العمليات، وتحليل السلوك، والتنبيهات الذكية.',
      srv8_title:'البنية التحتية التقنية',srv8_desc:'الأجهزة، وأنظمة نقاط البيع، والشبكات، وكاميرات المراقبة، والخوادم، والنشر السحابي، والبنية التحتية المُدارة.',
      srv9_title:'الأمن السيبراني عبر شركائنا الاستراتيجيين',srv9_desc:'خدمات أمن سيبراني متخصصة تُقدَّم من خلال شركاء تقنيين استراتيجيين موثوقين.',
      why_label:'لماذا بي آي تكنولوجي؟',why_title:'لماذا تختار المنشآت بي آي تكنولوجي؟',
      why1_title:'ميزانية تنافسية',why1_desc:'حلول بجودة مؤسسية ضمن نماذج تجارية عملية وتنافسية.',
      why2_title:'جودة عالية',why2_desc:'هندسة تقنية قوية، وتجربة مستخدم احترافية، واختبارات منظمة، ومعايير تنفيذ موثوقة.',
      why3_title:'تسليم أسرع',why3_desc:'يساعد الفريق الداخلي متعدد التخصصات على تسريع القرارات والتنفيذ وإنجاز المشاريع.',
      why4_title:'شفافية كاملة',why4_desc:'نطاق واضح، وتقدم مرئي، وتواصل مباشر، وتقارير صريحة طوال المشروع.',
      why5_title:'تطوير داخلي بنسبة 100%',why5_desc:'يتم تطوير كل حل أساسي بواسطة فريق بي آي تكنولوجي الداخلي دون الاستعانة بجهات خارجية لإدارة ملكية المشروع.',
      why6_title:'نهج الأعمال أولًا',why6_desc:'تُبنى القرارات التقنية على القيمة التشغيلية والنتائج القابلة للقياس وقابلية التوسع طويلة الأمد.',
      products_label:'منتجاتنا',products_title:'منصات تقنية مملوكة',
      prod1_cat:'منصة تخطيط موارد مؤسسية مدعومة بالذكاء الاصطناعي',prod1_desc:'بيتكس هي المنصة المؤسسية المملوكة لبي آي تكنولوجي، وتربط المحاسبة والمالية والمبيعات والمشتريات والمخزون والمستودعات والموارد البشرية والرواتب والمشاريع والأصول والتصنيع وإدارة علاقات العملاء والجودة والتقارير والتوصيات الذكية ضمن منظومة واحدة قابلة للتوسع.',
      prod2_cat:'منصة CRM وعمليات أعمال مدعومة بالذكاء الاصطناعي',prod2_desc:'سير منصة ذكية تربط إدارة العملاء ومسارات المبيعات وعروض الأسعار والعقود والفواتير والتحصيل والمالية والمهام والمشاريع والموارد البشرية واتصالات واتساب والتوصيات والإجراءات المدعومة بالذكاء الاصطناعي.',
      prod3_cat:'نظام إدارة المدارس والتعليم',prod3_desc:'منظومة رقمية متكاملة لإدارة المدارس والطلاب والمعلمين والشؤون الأكاديمية والرسوم والموارد البشرية والرواتب والتواصل والنقل والمكتبات والاختبارات والتقارير.',
      prod4_cat:'نظام إدارة الفنادق',prod4_desc:'منصة فندقية متكاملة لإدارة الحجوزات والغرف والأسعار وتسجيل الدخول والمغادرة والتدبير الفندقي والنزلاء والموظفين والتقارير والحجوزات الإلكترونية.',
      prod5_cat:'نقاط البيع وإدارة الأعمال',prod5_desc:'حل مبسط لنقاط البيع وإدارة الأعمال، يدعم المبيعات اليومية والمعاملات والمخزون والتقارير التشغيلية.',
      prod6_cat:'إدارة ورش السيارات',prod6_status:'قيد التطوير النشط',prod6_desc:'منصة متخصصة لإدارة ورش السيارات، تشمل العملاء والمركبات وأوامر الإصلاح والفنيين وقطع الغيار والمخزون والفوترة ومتابعة الخدمات.',
      projects_label:'مشاريعنا',projects_title:'حلول تعرّف عملنا',
      proj1_title:'BITEX',proj1_desc:'المنصة المؤسسية المملوكة لبي آي تكنولوجي والمدعومة بالذكاء الاصطناعي، تجمع 16 وحدة أعمال في منظومة واحدة قابلة للتوسع.',
      proj2_title:'SEER',proj2_desc:'منصة ذكية لإدارة علاقات العملاء والعمليات تربط المبيعات والمالية والمشاريع والموارد البشرية والتحليلات الذكية.',
      proj3_title:'نظام أتمتة المسلخ',proj3_desc:'أول مشروع أتمتة رئيسي لبي آي تكنولوجي، تم تطويره لصالح مدار الخير لرقمنة وتحسين العمليات الأساسية للمسلخ.',
      proj4_title:'حلول الكاميرات الذكية',proj4_desc:'حلول رؤية حاسوبية مخصصة للمراقبة الذكية والحضور والامتثال التشغيلي وكشف السرقة والتنبيهات الآلية.',
      proj5_title:'المنسق الذكي',proj5_desc:'منصة ذكية لتنسيق أعمال الرعاية الصحية والعيادات، تربط الأطباء والمديرين والمواعيد والخطط العلاجية والمرضى والتواصل والمؤشرات التشغيلية.',
      impact_label:'أثر العملاء',impact_title:'نتائج قابلة للقياس عبر مشاريع مختارة',
      imp1_label:'خفض وقت العمليات',imp2_label:'خفض الأعمال اليدوية',imp3_label:'زيادة الإيرادات',
      imp4_label:'زيادة المبيعات',imp5_label:'تحسين سرعة الاستجابة للعملاء',
      impact_note:'تختلف النتائج حسب المشروع، وتعتمد هذه النسب على تطبيقات مختارة لدى العملاء.',
      charts_label:'الأداء',charts_title:'نظرة عامة على النمو والاستراتيجية',
      chart1_title:'مؤشر نمو الأعمال',chart2_title:'التركيز الاستراتيجي للمحفظة',chart3_title:'التواجد التشغيلي — 3 دول',
      chart2_note:'يعكس توزيع المحفظة عرضًا توضيحيًا للتركيز الاستراتيجي للشركة.',
      chart3_note:'يمثل هذا الرسم التواجد التشغيلي ولا يعني تساوي الإيرادات أو توزيع الفريق.',
      tech_label:'تقنياتنا',tech_title:'التقنيات التي نعمل بها',
      tech_cat1:'الواجهات',tech_cat2:'الخلفيات',tech_cat3:'قواعد البيانات',tech_cat4:'السحابة والبنية التحتية',tech_cat5:'الذكاء الاصطناعي والأنظمة الذكية',
      tech_statement:'تطور بي آي تكنولوجي حلول ذكاء اصطناعي مخصصة باستخدام عدة مزودين وواجهات برمجية وأطر عمل ونماذج نشر، وفق المتطلبات التشغيلية والأمنية لكل عميل.',
      industries_label:'القطاعات',industries_title:'القطاعات التي نخدمها',
      ind1:'الجهات الحكومية والقطاع العام',ind2:'عمليات المنشآت',ind3:'الرعاية الصحية والعيادات',ind4:'التعليم',
      ind5:'الضيافة والفنادق',ind6:'التجزئة',ind7:'السيارات',ind8:'العقارات',ind9:'الخدمات اللوجستية والمستودعات',
      ind10:'الأغذية والزراعة',ind11:'الخدمات المهنية',ind12:'التجارة الإلكترونية',
      leadership_label:'القيادة',leadership_title:'فريق القيادة',
      leader1_name:'فيصل محمد',leader1_role:'المؤسس والرئيس التنفيذي للعمليات',
      leader1_bio:'يقود فيصل محمد الاستراتيجية التشغيلية وتطوير الأعمال وعلاقات العملاء والنمو المؤسسي في بي آي تكنولوجي، ويركز على بناء شركة تقنية سعودية تُعرف بالسرعة والشفافية والجودة وتحقيق قيمة أعمال قابلة للقياس.',
      leader2_name:'ميزانور معروف',leader2_role:'الشريك المؤسس والرئيس التنفيذي للتقنية',
      leader2_bio:'يقود ميزانور معروف الاستراتيجية التقنية وهندسة البرمجيات وتطوير المنتجات وحلول الذكاء الاصطناعي في بي آي تكنولوجي، ويشرف على الفريق التقني الداخلي لضمان أن تكون جميع الحلول آمنة وقابلة للتوسع ومتوافقة مع المتطلبات التشغيلية للعملاء.',
      founder_label:'رسالة من المؤسس',
      founder_quote:'«أسسنا بي آي تكنولوجي بطموح واضح: بناء شركة تقنية سعودية قادرة على المنافسة من خلال الجودة والسرعة والشفافية وتحقيق قيمة حقيقية للأعمال. نحن لا نكتفي بتسليم البرمجيات، بل ندرس كيفية عمل المنشآت، ونحدد تحدياتها، ونبني حلولًا ذكية تساعدها على النمو. هدفنا هو المساهمة في المستقبل الرقمي للمملكة، وأن نصبح شريكًا تقنيًا موثوقًا للشركات والجهات الحكومية في جميع أنحاء المملكة.»',
      founder_sig_name:'فيصل محمد',founder_sig_title:'المؤسس والرئيس التنفيذي للعمليات — بي آي تكنولوجي',
      clients_label:'موثوق بنا',clients_title:'عملاء مختارون',
      client_placeholder:'سيتم عرض شعارات العملاء هنا. أضف الشعارات إلى assets/images/clients/',
      partners_label:'الشركاء',partners_title:'الشركاء التقنيون الاستراتيجيون',
      partners_desc:'علاقات تقنية استراتيجية توسع قدرات التنفيذ والخبرات المتخصصة.',
      partner1_name:'Brain Station 23',partner1_badge:'اتفاقية رسمية',
      partner2_name:'JoulesLabs',partner2_badge:'شريك تقني',
      partner3_name:'Augmex Technologies',partner3_badge:'اتفاقية رسمية',
      partners_note:'توجد اتفاقيات مكتوبة رسمية مع Brain Station 23 و Augmex Technologies.',
      locations_label:'المواقع',locations_title:'تواجدنا التشغيلي',
      loc1_country:'المملكة العربية السعودية',loc1_sub:'المقر الرئيسي في الرياض',loc1_1:'مكتب فعلي',loc1_2:'السوق التشغيلي الرئيسي',loc1_3:'تغطية خدمية في مختلف مناطق المملكة، بما يشمل جدة والدمام',
      loc2_country:'المملكة المتحدة',loc2_sub:'فرع تشغيلي نشط',loc2_1:'يخدم الفرص في المملكة المتحدة وأوروبا',
      loc3_country:'أفغانستان',loc3_sub:'تواجد تشغيلي',loc3_1:'دعم أنشطة الأعمال والتوزيع الإقليمية',
      vision_label:'رؤية 2030',vision2030_title:'طموحنا لعام 2030',
      vision2030_p1:'بحلول عام 2030، تطمح بي آي تكنولوجي إلى أن تصبح الشركة التقنية الأولى في المملكة العربية السعودية، وأن تكون جهة رائدة وموثوقة على المستوى الوطني والإقليمي والدولي في البرمجيات المخصصة ومنصات البرمجيات كخدمة والأنظمة المؤسسية وحلول الذكاء الاصطناعي.',
      vision2030_p2:'ويتمثل طموح الشركة في دعم التحول الرقمي في جميع أنحاء المملكة، والعمل مع الجهات الحكومية، وتطوير منتجات تقنية سعودية قادرة على المنافسة عالميًا، وخلق وظائف تقنية عالية القيمة، والمساهمة الفاعلة في تحقيق مستهدفات رؤية السعودية 2030.',
      vg1:'قيادة السوق السعودي',vg2:'شراكات تقنية حكومية',vg3:'توسع إقليمي في الذكاء الاصطناعي',vg4:'منتجات سعودية عالمية',
      cta_title:'لنبنِ الحل الذكي القادم',
      cta_desc:'سواء كنت تحتاج إلى نظام مؤسسي مخصص، أو منصة مدعومة بالذكاء الاصطناعي، أو منتج برمجيات كخدمة، أو تطبيق جوال، أو حل متكامل للتحول الرقمي، فإن بي آي تكنولوجي مستعدة لتحويل متطلبات الأعمال المعقدة إلى تقنية قابلة للتوسع.',
      cta_btn1:'ابدأ المحادثة',cta_btn2:'استعرض قدراتنا',
      modal_text:'يمكن إضافة بيانات التواصل هنا.',modal_close:'إغلاق',
      footer_desc:'بي آي تكنولوجي شركة تقنية سعودية تطور البرمجيات المخصصة والمنصات المدعومة بالذكاء الاصطناعي ومنتجات البرمجيات كخدمة والأنظمة المؤسسية وحلول أتمتة الأعمال الذكية.',
      footer_nav:'التنقل',footer_locations:'المواقع',
      footer_copyright:'بي آي تكنولوجي. جميع الحقوق محفوظة.',
      chart1_year1:'2025',chart1_year2:'2026',growth_pct:'نسبة النمو %',
      chart2_label1:'البرمجيات المخصصة',chart2_label2:'حلول الذكاء الاصطناعي',chart2_label3:'منتجات SaaS',chart2_label4:'الويب والجوال',chart2_label5:'البنية ونقاط البيع',
      chart3_l1:'المملكة العربية السعودية',chart3_l2:'المملكة المتحدة',chart3_l3:'أفغانستان'
    }
  };

  /* ═══════════════════════════════════════════════
     LANGUAGE FUNCTIONS
     ═══════════════════════════════════════════════ */
  function setLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('b-it-lang', lang);
    updateDirection(lang);
    updateContent();
    updateLangButtons();
    updateCharts();
  }

  function updateDirection(lang) {
    var dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.dir = dir;
    document.documentElement.lang = lang;
  }

  function updateLangButtons() {
    var isAr = currentLang === 'ar';
    var btns = document.querySelectorAll('.lang-switch');
    btns.forEach(function(btn) {
      var spans = btn.querySelectorAll('span:not(.sep)');
      if (spans.length >= 2) {
        spans[0].classList.toggle('lang-active', !isAr);
        spans[1].classList.toggle('lang-active', isAr);
      }
    });
  }

  function updateContent() {
    var dict = t[currentLang];
    var els = document.querySelectorAll('[data-i18n]');
    els.forEach(function(el) {
      var key = el.getAttribute('data-i18n');
      if (dict[key]) {
        if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
          el.placeholder = dict[key];
        } else if (el.hasAttribute('data-i18n-html')) {
          el.innerHTML = dict[key];
        } else {
          el.textContent = dict[key];
        }
      }
    });
    // Update title tag
    if (currentLang === 'ar') {
      document.title = 'بي آي تكنولوجي | برمجيات مخصصة وحلول ذكاء اصطناعي ومنصات مؤسسية';
      var metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) metaDesc.setAttribute('content', 'بي آي تكنولوجي شركة تقنية سعودية تطور البرمجيات المخصصة والمنصات المدعومة بالذكاء الاصطناعي ومنتجات SaaS والأنظمة المؤسسية وتطبيقات الجوال وحلول أتمتة الأعمال.');
    } else {
      document.title = 'BI Technology | Custom Software, AI Solutions and Enterprise Platforms';
      var metaDescEn = document.querySelector('meta[name="description"]');
      if (metaDescEn) metaDescEn.setAttribute('content', 'BI Technology is a Saudi technology company building custom software, AI-powered platforms, SaaS products, ERP systems, mobile applications and intelligent business automation.');
    }
  }

  /* ═══════════════════════════════════════════════
     CHARTS
     ═══════════════════════════════════════════════ */
  var chartColors = ['#38A1C9', '#65C5E8', '#167BA3', '#92A9B7', '#D7E5ED'];

  function destroyCharts() {
    Object.keys(chartInstances).forEach(function(k) {
      if (chartInstances[k]) { chartInstances[k].destroy(); chartInstances[k] = null; }
    });
  }

  function updateCharts() {
    destroyCharts();
    initializeCharts(currentLang);
  }

  function initializeCharts(lang) {
    var dict = t[lang] || t.en;
    if (typeof Chart === 'undefined') return;

    // Chart 1: Line Chart - Business Growth
    var ctx1 = document.getElementById('chartGrowth');
    if (ctx1) {
      chartInstances.chart1 = new Chart(ctx1, {
        type: 'line',
        data: {
          labels: [dict.chart1_year1, dict.chart1_year2],
          datasets: [{
            label: dict.growth_pct,
            data: [35, 140],
            borderColor: '#38A1C9',
            backgroundColor: 'rgba(56,161,201,0.12)',
            borderWidth: 3,
            fill: true,
            tension: 0.4,
            pointBackgroundColor: '#38A1C9',
            pointBorderColor: '#fff',
            pointBorderWidth: 2,
            pointRadius: 6,
            pointHoverRadius: 8
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { display: false },
            tooltip: {
              backgroundColor: 'rgba(12,28,43,0.9)',
              titleColor: '#D7E5ED',
              bodyColor: '#D7E5ED',
              borderColor: 'rgba(56,161,201,0.5)',
              borderWidth: 1
            }
          },
          scales: {
            x: { ticks: { color: '#92A9B7' }, grid: { color: 'rgba(255,255,255,0.05)' } },
            y: { ticks: { color: '#92A9B7', callback: function(v) { return v + '%'; } }, grid: { color: 'rgba(255,255,255,0.05)' }, beginAtZero: true }
          }
        }
      });
    }

    // Chart 2: Doughnut - Portfolio Focus
    var ctx2 = document.getElementById('chartPortfolio');
    if (ctx2) {
      chartInstances.chart2 = new Chart(ctx2, {
        type: 'doughnut',
        data: {
          labels: [dict.chart2_label1, dict.chart2_label2, dict.chart2_label3, dict.chart2_label4, dict.chart2_label5],
          datasets: [{
            data: [35, 25, 20, 12, 8],
            backgroundColor: chartColors,
            borderColor: 'rgba(5,10,18,0.8)',
            borderWidth: 3,
            hoverBorderColor: '#38A1C9'
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { position: 'bottom', labels: { color: '#D7E5ED', padding: 16, font: { size: 11 }, usePointStyle: true, pointStyleWidth: 8 } },
            tooltip: { backgroundColor: 'rgba(12,28,43,0.9)', titleColor: '#D7E5ED', bodyColor: '#D7E5ED', borderColor: 'rgba(56,161,201,0.5)', borderWidth: 1 }
          }
        }
      });
    }

    // Chart 3: Doughnut - Operational Presence  
    var ctx3 = document.getElementById('chartPresence');
    if (ctx3) {
      chartInstances.chart3 = new Chart(ctx3, {
        type: 'doughnut',
        data: {
          labels: [dict.chart3_l1, dict.chart3_l2, dict.chart3_l3],
          datasets: [{
            data: [1, 1, 1],
            backgroundColor: ['#38A1C9', '#65C5E8', '#167BA3'],
            borderColor: 'rgba(5,10,18,0.8)',
            borderWidth: 3
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { position: 'bottom', labels: { color: '#D7E5ED', padding: 16, font: { size: 11 }, usePointStyle: true } },
            tooltip: { backgroundColor: 'rgba(12,28,43,0.9)', titleColor: '#D7E5ED', bodyColor: '#D7E5ED', borderColor: 'rgba(56,161,201,0.5)', borderWidth: 1 }
          }
        }
      });
    }
  }

  /* ═══════════════════════════════════════════════
     STAT COUNTERS
     ═══════════════════════════════════════════════ */
  function animateCounters() {
    var counters = document.querySelectorAll('.stat-number[data-count]');
    var observer = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          var el = entry.target;
          var target = parseInt(el.getAttribute('data-count'), 10);
          var suffix = el.getAttribute('data-suffix') || '';
          var duration = 2000;
          var start = 0;
          var startTime = null;
          function animate(ts) {
            if (!startTime) startTime = ts;
            var progress = Math.min((ts - startTime) / duration, 1);
            var eased = 1 - Math.pow(1 - progress, 3);
            var current = Math.floor(start + (target - start) * eased);
            el.textContent = current + suffix;
            if (progress < 1) { requestAnimationFrame(animate); }
          }
          requestAnimationFrame(animate);
          observer.unobserve(el);
        }
      });
    }, { threshold: 0.5 });
    counters.forEach(function(c) { observer.observe(c); });
  }

  /* ═══════════════════════════════════════════════
     SCROLL REVEAL
     ═══════════════════════════════════════════════ */
  function initializeScrollReveal() {
    var reveals = document.querySelectorAll('.reveal');
    var observer = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('on');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach(function(el) { observer.observe(el); });

    // Stagger children
    var staggers = document.querySelectorAll('[data-reveal-stagger]');
    staggers.forEach(function(parent) {
      var children = parent.querySelectorAll('.reveal');
      children.forEach(function(child, i) {
        child.style.transitionDelay = (i * 0.08) + 's';
      });
    });
  }

  /* ═══════════════════════════════════════════════
     NAVIGATION
     ═══════════════════════════════════════════════ */
  function initializeNavigation() {
    var nav = document.getElementById('nav');
    var sections = document.querySelectorAll('section[id]');
    var navLinks = document.querySelectorAll('#navLinks a[data-section], #mobileMenu a[data-section]');

    // Scroll effect on nav
    window.addEventListener('scroll', function() {
      if (window.scrollY > 50) { nav.classList.add('scrolled'); }
      else { nav.classList.remove('scrolled'); }

      // Active section
      var current = '';
      sections.forEach(function(section) {
        var top = section.offsetTop - 100;
        if (window.scrollY >= top) { current = section.getAttribute('id'); }
      });
      navLinks.forEach(function(link) {
        link.classList.toggle('active', link.getAttribute('data-section') === current);
      });
    });

    // Smooth scroll
    document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
      anchor.addEventListener('click', function(e) {
        var target = document.querySelector(this.getAttribute('href'));
        if (target) {
          e.preventDefault();
          closeMobileMenu();
          var offset = document.getElementById('nav').offsetHeight + 10;
          window.scrollTo({ top: target.offsetTop - offset, behavior: 'smooth' });
        }
      });
    });
  }

  /* ═══════════════════════════════════════════════
     MOBILE MENU
     ═══════════════════════════════════════════════ */
  function initializeMobileMenu() {
    var btn = document.getElementById('menuBtn');
    var menu = document.getElementById('mobileMenu');
    if (!btn || !menu) return;

    btn.addEventListener('click', function() {
      var isOpen = menu.classList.contains('open');
      if (isOpen) { closeMobileMenu(); } else { openMobileMenu(); }
    });

    // Close on ESC
    document.addEventListener('keydown', function(e) {
      if (e.key === 'Escape') closeMobileMenu();
    });

    // Close on backdrop click
    menu.addEventListener('click', function(e) {
      if (e.target === menu) closeMobileMenu();
    });

    // Close on link click
    menu.querySelectorAll('a').forEach(function(a) {
      a.addEventListener('click', closeMobileMenu);
    });
  }

  function openMobileMenu() {
    var menu = document.getElementById('mobileMenu');
    var btn = document.getElementById('menuBtn');
    if (menu) menu.classList.add('open');
    if (btn) { btn.classList.add('open'); btn.setAttribute('aria-expanded', 'true'); }
    document.body.style.overflow = 'hidden';
  }

  function closeMobileMenu() {
    var menu = document.getElementById('mobileMenu');
    var btn = document.getElementById('menuBtn');
    if (menu) menu.classList.remove('open');
    if (btn) { btn.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); }
    document.body.style.overflow = '';
  }

  /* ═══════════════════════════════════════════════
     GLASS CARD HOVER EFFECTS
     ═══════════════════════════════════════════════ */
  function initializeHoverEffects() {
    document.querySelectorAll('.glass-card').forEach(function(card) {
      card.addEventListener('mousemove', function(e) {
        var rect = card.getBoundingClientRect();
        var x = ((e.clientX - rect.left) / rect.width) * 100;
        var y = ((e.clientY - rect.top) / rect.height) * 100;
        card.style.setProperty('--mouse-x', x + '%');
        card.style.setProperty('--mouse-y', y + '%');
      });
      card.addEventListener('mouseleave', function() {
        card.style.setProperty('--mouse-x', '50%');
        card.style.setProperty('--mouse-y', '50%');
      });
    });
  }

  /* ═══════════════════════════════════════════════
     CLIENT CAROUSEL
     ═══════════════════════════════════════════════ */
  function initializeLogoCarousel() {
    var tracks = document.querySelectorAll('.carousel-track');
    tracks.forEach(function(track) {
      var items = track.innerHTML;
      track.innerHTML = items + items;
      var scrollPos = 0;
      var speed = 0.6;
      var paused = false;

      track.addEventListener('mouseenter', function() { paused = true; });
      track.addEventListener('mouseleave', function() { paused = false; });

      function scroll() {
        if (!paused) {
          scrollPos += speed;
          if (scrollPos >= track.scrollWidth / 2) { scrollPos = 0; }
          track.style.transform = 'translateX(-' + scrollPos + 'px)';
        }
        requestAnimationFrame(scroll);
      }
      requestAnimationFrame(scroll);
    });
  }

  /* ═══════════════════════════════════════════════
     MODAL
     ═══════════════════════════════════════════════ */
  window.openModal = function() {
    var modal = document.getElementById('contactModal');
    if (modal) {
      var dict = t[currentLang] || t.en;
      var p = modal.querySelector('[data-i18n="modal_text"]');
      if (p) p.textContent = dict.modal_text;
      var btn = modal.querySelector('[data-i18n="modal_close"]');
      if (btn) btn.textContent = dict.modal_close;
      modal.classList.add('open');
      document.body.style.overflow = 'hidden';
    }
  };

  window.closeModal = function() {
    var modal = document.getElementById('contactModal');
    if (modal) {
      modal.classList.remove('open');
      document.body.style.overflow = '';
    }
  };

  function initializeModal() {
    var modal = document.getElementById('contactModal');
    if (!modal) return;
    modal.addEventListener('click', function(e) {
      if (e.target === modal) closeModal();
    });
    document.addEventListener('keydown', function(e) {
      if (e.key === 'Escape') closeModal();
    });
    // Attach to CTA buttons
    document.querySelectorAll('[data-modal-open]').forEach(function(btn) {
      btn.addEventListener('click', function(e) {
        e.preventDefault();
        openModal();
      });
    });
  }

  /* ═══════════════════════════════════════════════
     BACKGROUND CANVAS
     ═══════════════════════════════════════════════ */
  function initBackgroundCanvas() {
    var canvas = document.getElementById('bgCanvas');
    if (!canvas) return;
    var ctx = canvas.getContext('2d');
    var particles = [];
    var particleCount = 60;
    var connectionDist = 150;

    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    for (var i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        r: Math.random() * 2 + 1
      });
    }

    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(function(p) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(56,161,201,0.3)';
        ctx.fill();
      });

      for (var i = 0; i < particles.length; i++) {
        for (var j = i + 1; j < particles.length; j++) {
          var dx = particles[i].x - particles[j].x;
          var dy = particles[i].y - particles[j].y;
          var dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < connectionDist) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = 'rgba(56,161,201,' + (0.08 * (1 - dist / connectionDist)) + ')';
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }
      requestAnimationFrame(draw);
    }
    draw();
  }

  /* ═══════════════════════════════════════════════
     INIT
     ═══════════════════════════════════════════════ */
  function init() {
    updateDirection(currentLang);
    updateContent();
    updateLangButtons();
    initializeCharts(currentLang);
    animateCounters();
    initializeScrollReveal();
    initializeNavigation();
    initializeMobileMenu();
    initializeHoverEffects();
    initializeLogoCarousel();
    initializeModal();
    initBackgroundCanvas();

    // Set copyright year
    var yearEl = document.getElementById('copyrightYear');
    if (yearEl) yearEl.textContent = new Date().getFullYear();
  }

  // Language switch buttons
  function initLangSwitches() {
    document.querySelectorAll('.lang-switch').forEach(function(btn) {
      btn.addEventListener('click', function() {
        var newLang = currentLang === 'en' ? 'ar' : 'en';
        setLanguage(newLang);
        closeMobileMenu();
      });
    });
  }

  // Run on DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function() {
      init();
      initLangSwitches();
    });
  } else {
    init();
    initLangSwitches();
  }

})();
