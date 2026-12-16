// ============================================================================
// 2027 A/L STUDY HUB — SUBJECTS, SYLLABI & UNIVERSITY PATHS CATALOG
// ============================================================================

const SUBJECT_CATALOG = {
  maths: {
    id: "maths",
    name: "Combined Maths",
    short: "CM",
    meta: "PURE & APPLIED",
    theme: "theme-blue",
    category: "Science & Maths",
    syllabus: [
      {
        group: "01 / Pure Maths",
        items: [
          { id: "m1", name: "බහුපද (Polynomials)", classDone: false, done: false },
          { id: "m2", name: "අසමානතා (Inequalities)", classDone: false, done: false },
          { id: "m3", name: "මාපාංක අසමානතා (Modulus Inequalities)", classDone: false, done: false },
          { id: "m4", name: "භාගික භින්න (Partial Fractions)", classDone: false, done: false },
          { id: "m5", name: "දර්ශක හා ලඝුගණක (Indices & Logarithms)", classDone: false, done: false },
          { id: "m6", name: "ශ්‍රිත (Functions)", classDone: false, done: false },
          { id: "m7", name: "සරල රේඛාව හා ඛණ්ඩාංක ජ්‍යාමිතිය (Coordinate Geometry)", classDone: false, done: false },
          { id: "m8", name: "ත්‍රිකෝණමිතිය (Trigonometry)", classDone: false, done: false },
          { id: "m9", name: "සීමාව (Limits)", classDone: false, done: false },
          { id: "m10", name: "අවකලනය (Differentiation)", classDone: false, done: false },
          { id: "m11", name: "අනුකලනය (Integration)", classDone: false, done: false },
          { id: "m12", name: "වෘත්තය (Circles)", classDone: false, done: false },
          { id: "m13", name: "සංකරණ හා සංයෝජන (Permutations & Combinations)", classDone: false, done: false },
          { id: "m14", name: "ද්විපද ප්‍රසාරණය (Binomial Expansion)", classDone: false, done: false },
          { id: "m15", name: "ශ්‍රේණි (Series)", classDone: false, done: false },
          { id: "m16", name: "සංකීර්ණ සංඛ්‍යා (Complex Numbers)", classDone: false, done: false },
          { id: "m17", name: "න්‍යාස හා නිර්ණායක (Matrices & Determinants)", classDone: false, done: false },
        ],
      },
      {
        group: "02 / Applied Maths",
        items: [
          { id: "ma1", name: "දෛශික (Vectors)", classDone: false, done: false },
          { id: "ma2", name: "ප්‍රවේග-කාල ප්‍රස්තාර හා චලිත සමීකරණ (Kinematics)", classDone: false, done: false },
          { id: "ma3", name: "බල හා සමතුලිතතාව (Forces & Equilibrium)", classDone: false, done: false },
          { id: "ma4", name: "නිව්ටන් නියම (Newton's Laws)", classDone: false, done: false },
          { id: "ma5", name: "ප්‍රක්ෂිප්ත (Projectiles)", classDone: false, done: false },
          { id: "ma6", name: "සාපේක්ෂ ප්‍රවේගය (Relative Velocity)", classDone: false, done: false },
          { id: "ma7", name: "කාර්යය, ශක්තිය හා ක්ෂමතාව (Work, Energy & Power)", classDone: false, done: false },
          { id: "ma8", name: "වෘත්ත චලිතය (Circular Motion)", classDone: false, done: false },
          { id: "ma9", name: "සරල අනුවර්තී චලිතය (Simple Harmonic Motion)", classDone: false, done: false },
          { id: "ma10", name: "සම්භාවිතාව හා සංඛ්‍යානය (Probability & Statistics)", classDone: false, done: false },
        ],
      },
    ],
  },

  physics: {
    id: "physics",
    name: "Physics",
    short: "PHY",
    meta: "11 UNITS",
    theme: "theme-emerald",
    category: "Science & Maths",
    syllabus: [
      {
        group: "Unit 01 & 02 / මිනුම් හා යාන්ත්‍ර විද්‍යාව",
        items: [
          { id: "p1", name: "මිනුම් හා දෝෂ (Measurements & Errors)", classDone: false, done: false },
          { id: "p2", name: "චලිතය හා ප්‍රස්තාර (Motion & Graphs)", classDone: false, done: false },
          { id: "p3", name: "නිව්ටන් නියම හා ගම්‍යතාව (Newton's Laws & Momentum)", classDone: false, done: false },
          { id: "p4", name: "ප්‍රක්ෂිප්ත හා සාපේක්ෂ චලිතය (Projectiles & Relative Motion)", classDone: false, done: false },
          { id: "p5", name: "කාර්යය, ශක්තිය හා ක්ෂමතාව (Work, Energy & Power)", classDone: false, done: false },
          { id: "p6", name: "සමතුලිතතාව හා ගුරුත්ව කේන්ද්‍රය (Equilibrium & Centre of Gravity)", classDone: false, done: false },
          { id: "p7", name: "ඝර්ෂණය (Friction)", classDone: false, done: false },
          { id: "p8", name: "වෘත්ත චලිතය (Circular Motion)", classDone: false, done: false },
          { id: "p9", name: "ගුරුත්වාකර්ෂණය (Gravitation)", classDone: false, done: false },
          { id: "p10", name: "භ්‍රමණ චලිතය (Rotational Motion)", classDone: false, done: false },
          { id: "p11", name: "ප්‍රත්‍යස්ථතාව හා දුස්ස්‍රාවිතාව (Elasticity & Viscosity)", classDone: false, done: false },
          { id: "p12", name: "ද්‍රවස්ථිතිය හා බර්නූලි ප්‍රමේයය (Hydrostatics & Bernoulli)", classDone: false, done: false },
        ],
      },
      {
        group: "Unit 03, 04 & 05 / තරංග, ආලෝකය හා තාපය",
        items: [
          { id: "p13", name: "දෝලන හා තරංග (Oscillations & Waves)", classDone: false, done: false },
          { id: "p14", name: "ආලෝකය — ප්‍රතිබිම්බ, කාච හා ප්‍රකාශ උපකරණ (Optics)", classDone: false, done: false },
          { id: "p15", name: "තාපය හා තාපගති විද්‍යාව (Heat & Thermodynamics)", classDone: false, done: false },
        ],
      },
      {
        group: "Unit 06 – 11 / ක්ෂේත්‍ර, විද්‍යුතය හා නවීන භෞතික විද්‍යාව",
        items: [
          { id: "p16", name: "ස්ථිති විද්‍යුත් ක්ෂේත්‍ර (Electrostatics)", classDone: false, done: false },
          { id: "p17", name: "ධාරා විද්‍යුතය (Current Electricity)", classDone: false, done: false },
          { id: "p18", name: "ඉලෙක්ට්‍රොනික විද්‍යාව (Electronics)", classDone: false, done: false },
          { id: "p19", name: "චුම්භක ක්ෂේත්‍ර (Magnetic Fields)", classDone: false, done: false },
          { id: "p20", name: "විද්‍යුත් චුම්භක ප්‍රේරණය (Electromagnetic Induction)", classDone: false, done: false },
          { id: "p21", name: "පදාර්ථයේ යාන්ත්‍රික හා තාප ගුණ (Properties of Matter)", classDone: false, done: false },
          { id: "p22", name: "පදාර්ථය හා විකිරණය (Matter & Radiation)", classDone: false, done: false },
        ],
      },
    ],
  },

  chemistry: {
    id: "chemistry",
    name: "Chemistry",
    short: "CHEM",
    meta: "14 UNITS",
    theme: "theme-violet",
    category: "Science & Maths",
    syllabus: [
      {
        group: "General & Physical Chemistry",
        items: [
          { id: "c1", name: "Atomic Structure & Electronic Configuration", classDone: false, done: false },
          { id: "c2", name: "Structure & Bonding (VSEPR, Intermolecular Forces)", classDone: false, done: false },
          { id: "c3", name: "Chemical Calculations (Mole Concept & Stoichiometry)", classDone: false, done: false },
          { id: "c4", name: "Gaseous State of Matter (Ideal & Real Gases)", classDone: false, done: false },
          { id: "c5", name: "Energetics (Enthalpy, Hess's Law, Entropy & Gibbs)", classDone: false, done: false },
          { id: "c11", name: "Chemical Kinetics (Rate Laws & Mechanisms)", classDone: false, done: false },
          { id: "c12", name: "Equilibrium (Kc, Kp, Acids/Bases, Buffer & Solubility)", classDone: false, done: false },
          { id: "c13", name: "Electrochemistry (Cells, Electrode Potentials & Electrolysis)", classDone: false, done: false },
        ],
      },
      {
        group: "Inorganic & Organic Chemistry",
        items: [
          { id: "c6", name: "s, p & d Block Elements (Trends & Reactions)", classDone: false, done: false },
          { id: "c7", name: "Basic Concepts of Organic Chemistry & Isomerism", classDone: false, done: false },
          { id: "c8", name: "Hydrocarbons (Alkanes, Alkenes, Alkynes, Benzene)", classDone: false, done: false },
          { id: "c9", name: "Oxygen-Containing Organic Compounds (Alcohols, Aldehydes, Acids)", classDone: false, done: false },
          { id: "c10", name: "Nitrogen-Containing Organic Compounds & Polymers", classDone: false, done: false },
          { id: "c14", name: "Industrial & Environmental Chemistry", classDone: false, done: false },
        ],
      },
    ],
  },

  biology: {
    id: "biology",
    name: "Biology",
    short: "BIO",
    meta: "10 UNITS",
    theme: "theme-emerald",
    category: "Science & Maths",
    syllabus: [
      {
        group: "Core Biology (Units 01 – 05)",
        items: [
          { id: "b1", name: "Unit 01: Introduction to Biology", classDone: false, done: false },
          { id: "b2", name: "Unit 02: Chemical & Cellular Basis of Life", classDone: false, done: false },
          { id: "b3", name: "Unit 03: Evolution & Diversity of Organisms", classDone: false, done: false },
          { id: "b4", name: "Unit 04: Plant Form & Function", classDone: false, done: false },
          { id: "b5", name: "Unit 05: Animal Form & Function (Digestion, Circulation, Nervous, etc.)", classDone: false, done: false },
        ],
      },
      {
        group: "Genetics, Ecology & Applied (Units 06 – 10)",
        items: [
          { id: "b6", name: "Unit 06: Genetics (Mendelian & Non-Mendelian Inheritance)", classDone: false, done: false },
          { id: "b7", name: "Unit 07: Molecular Biology & Recombinant DNA Technology", classDone: false, done: false },
          { id: "b8", name: "Unit 08: Environmental Biology & Ecosystems", classDone: false, done: false },
          { id: "b9", name: "Unit 09: Microbiology", classDone: false, done: false },
          { id: "b10", name: "Unit 10: Applied Biology (Aquaculture, Food & Health)", classDone: false, done: false },
        ],
      },
    ],
  },

  ict: {
    id: "ict",
    name: "ICT",
    short: "ICT",
    meta: "14 UNITS",
    theme: "theme-red",
    category: "Technology & Computing",
    syllabus: [
      {
        group: "Core ICT Units (01 – 14)",
        items: [
          { id: "i1", name: "Unit 01: Concept of ICT", classDone: false, done: false },
          { id: "i2", name: "Unit 02: Introduction to Computer", classDone: false, done: false },
          { id: "i3", name: "Unit 03: Data Representation", classDone: false, done: false },
          { id: "i4", name: "Unit 04: Fundamental of Digital Circuits", classDone: false, done: false },
          { id: "i5", name: "Unit 05: Computer Operating System", classDone: false, done: false },
          { id: "i6", name: "Unit 06: Data Communication & Networking", classDone: false, done: false },
          { id: "i7", name: "Unit 07: System Analysis & Design", classDone: false, done: false },
          { id: "i8", name: "Unit 08: Database Management", classDone: false, done: false },
          { id: "i9", name: "Unit 09: Programming (Python & Algorithms)", classDone: false, done: false },
          { id: "i10", name: "Unit 10: Web Development (HTML, CSS, PHP, MySQL)", classDone: false, done: false },
          { id: "i11", name: "Unit 11: Internet of Things (IoT)", classDone: false, done: false },
          { id: "i12", name: "Unit 12: ICT in Business", classDone: false, done: false },
          { id: "i13", name: "Unit 13: New Trends & Future Technologies", classDone: false, done: false },
          { id: "i14", name: "Unit 14: Project", classDone: false, done: false },
        ],
      },
    ],
  },

  agri: {
    id: "agri",
    name: "Agricultural Science",
    short: "AGRI",
    meta: "10 UNITS",
    theme: "theme-emerald",
    category: "Science & Maths",
    syllabus: [
      {
        group: "Soil, Crop & Animal Science",
        items: [
          { id: "ag1", name: "Sri Lankan Agriculture & Agro-Climatic Zones", classDone: false, done: false },
          { id: "ag2", name: "Soil Science & Plant Nutrition", classDone: false, done: false },
          { id: "ag3", name: "Crop Production, Propagation & Protection", classDone: false, done: false },
          { id: "ag4", name: "Irrigation & Water Management", classDone: false, done: false },
          { id: "ag5", name: "Animal Husbandry & Dairy Management", classDone: false, done: false },
          { id: "ag6", name: "Post-Harvest Technology & Food Preservation", classDone: false, done: false },
          { id: "ag7", name: "Agribusiness Management & Agricultural Economics", classDone: false, done: false },
          { id: "ag8", name: "Agricultural Engineering & Farm Machinery", classDone: false, done: false },
        ],
      },
    ],
  },

  accounting: {
    id: "accounting",
    name: "Accounting",
    short: "ACC",
    meta: "12 UNITS",
    theme: "theme-blue",
    category: "Commerce",
    syllabus: [
      {
        group: "Financial & Management Accounting",
        items: [
          { id: "ac1", name: "Introduction to Accounting & Conceptual Framework", classDone: false, done: false },
          { id: "ac2", name: "Accounting Equation & Double-Entry System", classDone: false, done: false },
          { id: "ac3", name: "Prime Entry Books, Control Accounts & Bank Reconciliation", classDone: false, done: false },
          { id: "ac4", name: "Correction of Errors & Incomplete Records", classDone: false, done: false },
          { id: "ac5", name: "Financial Statements of Sole Proprietorships & Non-Profits", classDone: false, done: false },
          { id: "ac6", name: "Partnership Accounts (Admission, Retirement, Dissolution)", classDone: false, done: false },
          { id: "ac7", name: "Limited Liability Company Accounts (SLFRS / LKAS)", classDone: false, done: false },
          { id: "ac8", name: "Statement of Cash Flows & Accounting Ratios", classDone: false, done: false },
          { id: "ac9", name: "Cost Accounting (Material, Labour, Overheads & Job Costing)", classDone: false, done: false },
          { id: "ac10", name: "Marginal Costing, Break-Even & Investment Appraisal", classDone: false, done: false },
        ],
      },
    ],
  },

  bs: {
    id: "bs",
    name: "Business Studies",
    short: "BS",
    meta: "10 UNITS",
    theme: "theme-violet",
    category: "Commerce",
    syllabus: [
      {
        group: "Business Environment & Management",
        items: [
          { id: "bs1", name: "Foundations of Business & Business Environment", classDone: false, done: false },
          { id: "bs2", name: "Business Social Responsibility & Ethics", classDone: false, done: false },
          { id: "bs3", name: "Government & Business / Entrepreneurship", classDone: false, done: false },
          { id: "bs4", name: "Business Ownership & Small/Medium Enterprises", classDone: false, done: false },
          { id: "bs5", name: "Money, Banking & Financial Markets", classDone: false, done: false },
          { id: "bs6", name: "Management Functions (Planning, Organizing, Leading, Controlling)", classDone: false, done: false },
          { id: "bs7", name: "Operations & Supply Chain Management", classDone: false, done: false },
          { id: "bs8", name: "Marketing Management (4Ps & Market Research)", classDone: false, done: false },
          { id: "bs9", name: "Human Resource Management & Financial Management", classDone: false, done: false },
          { id: "bs10", name: "International Trade & Business Plans", classDone: false, done: false },
        ],
      },
    ],
  },

  econ: {
    id: "econ",
    name: "Economics",
    short: "ECON",
    meta: "10 UNITS",
    theme: "theme-amber",
    category: "Commerce",
    syllabus: [
      {
        group: "Microeconomics & Macroeconomics",
        items: [
          { id: "ec1", name: "Basic Economic Concepts, Scarcity & PPC", classDone: false, done: false },
          { id: "ec2", name: "Demand, Supply & Market Equilibrium", classDone: false, done: false },
          { id: "ec3", name: "Elasticity & Government Intervention (Taxes, Subsidies, Price Controls)", classDone: false, done: false },
          { id: "ec4", name: "Production, Costs & Market Structures", classDone: false, done: false },
          { id: "ec5", name: "Macroeconomic Objectives & National Income Accounting", classDone: false, done: false },
          { id: "ec6", name: "Macroeconomic Equilibrium & Multiplier", classDone: false, done: false },
          { id: "ec7", name: "Money, Banking, Inflation & Monetary Policy", classDone: false, done: false },
          { id: "ec8", name: "Public Finance & Fiscal Policy", classDone: false, done: false },
          { id: "ec9", name: "International Trade, Balance of Payments & Exchange Rates", classDone: false, done: false },
          { id: "ec10", name: "Economic Growth, Development & Sri Lankan Economy", classDone: false, done: false },
        ],
      },
    ],
  },

  bstats: {
    id: "bstats",
    name: "Business Statistics",
    short: "BSTAT",
    meta: "8 UNITS",
    theme: "theme-emerald",
    category: "Commerce",
    syllabus: [
      {
        group: "Statistical Methods & Probability",
        items: [
          { id: "st1", name: "Data Collection & Graphical Presentation", classDone: false, done: false },
          { id: "st2", name: "Measures of Central Tendency & Dispersion", classDone: false, done: false },
          { id: "st3", name: "Probability & Bayes' Theorem", classDone: false, done: false },
          { id: "st4", name: "Discrete & Continuous Probability Distributions", classDone: false, done: false },
          { id: "st5", name: "Sampling & Estimation / Hypothesis Testing", classDone: false, done: false },
          { id: "st6", name: "Correlation & Linear Regression", classDone: false, done: false },
          { id: "st7", name: "Index Numbers & Time Series Analysis", classDone: false, done: false },
        ],
      },
    ],
  },

  etech: {
    id: "etech",
    name: "Engineering Technology",
    short: "E-TECH",
    meta: "10 UNITS",
    theme: "theme-blue",
    category: "Technology & Computing",
    syllabus: [
      {
        group: "Engineering Technology Core",
        items: [
          { id: "et1", name: "Introduction to Engineering Technology & Safety", classDone: false, done: false },
          { id: "et2", name: "Engineering Materials & Workshop Practice", classDone: false, done: false },
          { id: "et3", name: "Civil & Construction Technology (Surveying, Concrete, Structures)", classDone: false, done: false },
          { id: "et4", name: "Mechanical Technology (Engines, Fluid Power, Machining)", classDone: false, done: false },
          { id: "et5", name: "Electrical Technology (AC/DC Circuits, Motors, Wiring)", classDone: false, done: false },
          { id: "et6", name: "Electronic & Control Systems", classDone: false, done: false },
          { id: "et7", name: "Engineering Drawing & CAD", classDone: false, done: false },
          { id: "et8", name: "Project Management & Entrepreneurship", classDone: false, done: false },
        ],
      },
    ],
  },

  btech: {
    id: "btech",
    name: "Bio-Systems Technology",
    short: "B-TECH",
    meta: "10 UNITS",
    theme: "theme-emerald",
    category: "Technology & Computing",
    syllabus: [
      {
        group: "Bio-Systems Technology Core",
        items: [
          { id: "bt1", name: "Introduction to Biosystems Technology", classDone: false, done: false },
          { id: "bt2", name: "Soil, Water & Environmental Engineering", classDone: false, done: false },
          { id: "bt3", name: "Controlled Environment Agriculture & Hydroponics", classDone: false, done: false },
          { id: "bt4", name: "Food Processing, Preservation & Quality Control", classDone: false, done: false },
          { id: "bt5", name: "Post-Harvest & Value-Addition Technology", classDone: false, done: false },
          { id: "bt6", name: "Aquaculture & Livestock Technology", classDone: false, done: false },
          { id: "bt7", name: "Renewable Bio-Energy & Waste Management", classDone: false, done: false },
        ],
      },
    ],
  },

  sft: {
    id: "sft",
    name: "Science for Technology",
    short: "SFT",
    meta: "10 UNITS",
    theme: "theme-violet",
    category: "Technology & Computing",
    syllabus: [
      {
        group: "Applied Science & Quantitative Methods",
        items: [
          { id: "sf1", name: "Measurements, Units & Instruments", classDone: false, done: false },
          { id: "sf2", name: "Mechanics, Forces, Work & Energy", classDone: false, done: false },
          { id: "sf3", name: "Heat, Waves & Optics", classDone: false, done: false },
          { id: "sf4", name: "Electricity & Magnetism Applications", classDone: false, done: false },
          { id: "sf5", name: "Basic Chemical Principles & Solutions", classDone: false, done: false },
          { id: "sf6", name: "Organic Chemistry & Polymers in Industry", classDone: false, done: false },
          { id: "sf7", name: "Biological Systems, Microbes & Biotechnology", classDone: false, done: false },
          { id: "sf8", name: "Basic Mathematics, Statistics & IT Applications", classDone: false, done: false },
        ],
      },
    ],
  },

  logic: {
    id: "logic",
    name: "Logic & Scientific Method",
    short: "LOGIC",
    meta: "8 UNITS",
    theme: "theme-violet",
    category: "Arts & Humanities",
    syllabus: [
      {
        group: "Formal Logic & Scientific Method",
        items: [
          { id: "lg1", name: "Introduction to Logic, Terms & Propositions", classDone: false, done: false },
          { id: "lg2", name: "Immediate Inference & Square of Opposition", classDone: false, done: false },
          { id: "lg3", name: "Categorical Syllogisms & Venn Diagrams", classDone: false, done: false },
          { id: "lg4", name: "Symbolic Logic & Truth Tables", classDone: false, done: false },
          { id: "lg5", name: "Rules of Natural Deduction", classDone: false, done: false },
          { id: "lg6", name: "Informal Fallacies", classDone: false, done: false },
          { id: "lg7", name: "Inductive Logic & Mill's Methods", classDone: false, done: false },
          { id: "lg8", name: "Scientific Method, Hypotheses & Eastern Logic", classDone: false, done: false },
        ],
      },
    ],
  },

  geo: {
    id: "geo",
    name: "Geography",
    short: "GEO",
    meta: "8 UNITS",
    theme: "theme-emerald",
    category: "Arts & Humanities",
    syllabus: [
      {
        group: "Physical, Human & Practical Geography",
        items: [
          { id: "ge1", name: "Lithosphere, Plate Tectonics & Landforms", classDone: false, done: false },
          { id: "ge2", name: "Atmosphere, Climate Change & Weather Systems", classDone: false, done: false },
          { id: "ge3", name: "Hydrosphere, Biosphere & Ecosystems", classDone: false, done: false },
          { id: "ge4", name: "Population, Migration & Urbanization", classDone: false, done: false },
          { id: "ge5", name: "Economic Geography (Agriculture, Industry & Tourism)", classDone: false, done: false },
          { id: "ge6", name: "Topographic Maps, Cartography & GIS", classDone: false, done: false },
          { id: "ge7", name: "Geography of Sri Lanka & Regional Development", classDone: false, done: false },
        ],
      },
    ],
  },

  polsci: {
    id: "polsci",
    name: "Political Science",
    short: "POL",
    meta: "8 UNITS",
    theme: "theme-blue",
    category: "Arts & Humanities",
    syllabus: [
      {
        group: "Political Theory & Governance",
        items: [
          { id: "ps1", name: "Nature of Politics & Political Ideologies", classDone: false, done: false },
          { id: "ps2", name: "State, Sovereignty & Forms of Government", classDone: false, done: false },
          { id: "ps3", name: "Constitutions, Democracy & Human Rights", classDone: false, done: false },
          { id: "ps4", name: "Constitutional Evolution of Sri Lanka (1948–Present)", classDone: false, done: false },
          { id: "ps5", name: "Public Administration, Local Government & Elections", classDone: false, done: false },
          { id: "ps6", name: "Conflict Resolution & Peace Studies", classDone: false, done: false },
          { id: "ps7", name: "International Relations & Global Organizations", classDone: false, done: false },
        ],
      },
    ],
  },

  sinhala: {
    id: "sinhala",
    name: "Sinhala",
    short: "SIN",
    meta: "LITERATURE & GRAMMAR",
    theme: "theme-amber",
    category: "Arts & Humanities",
    syllabus: [
      {
        group: "Language, Grammar & Literature",
        items: [
          { id: "sn1", name: "සිංහල ව්‍යාකරණ හා භාෂා ව්‍යවහාරය (Grammar & Usage)", classDone: false, done: false },
          { id: "sn2", name: "පැරණි සිංහල ගද්‍ය සාහිත්‍යය (Classical Prose)", classDone: false, done: false },
          { id: "sn3", name: "පැරණි සිංහල පද්‍ය සාහිත්‍යය (Classical Poetry)", classDone: false, done: false },
          { id: "sn4", name: "නූතන සිංහල නවකතා හා කෙටිකතා (Modern Fiction)", classDone: false, done: false },
          { id: "sn5", name: "නූතන සිංහල පද්‍ය හා නාට්‍ය (Modern Poetry & Drama)", classDone: false, done: false },
          { id: "sn6", name: "සාහිත්‍ය විචාරය හා රචනා (Literary Criticism & Essays)", classDone: false, done: false },
        ],
      },
    ],
  },

  english: {
    id: "english",
    name: "English",
    short: "ENG",
    meta: "LITERATURE & COMP",
    theme: "theme-red",
    category: "Arts & Humanities",
    syllabus: [
      {
        group: "Literature & Composition",
        items: [
          { id: "en1", name: "Poetry Analysis & Unseen Poems", classDone: false, done: false },
          { id: "en2", name: "Drama (Shakespeare & Modern Plays)", classDone: false, done: false },
          { id: "en3", name: "Prose Fiction (Prescribed Novels & Short Stories)", classDone: false, done: false },
          { id: "en4", name: "Literary Criticism & Context", classDone: false, done: false },
          { id: "en5", name: "Academic Essay Writing & Comprehension", classDone: false, done: false },
        ],
      },
    ],
  },

  buddhism: {
    id: "buddhism",
    name: "Buddhist Civilization",
    short: "BC",
    meta: "8 UNITS",
    theme: "theme-amber",
    category: "Arts & Humanities",
    syllabus: [
      {
        group: "History, Philosophy & Culture",
        items: [
          { id: "bc1", name: "Indian Background & Life of the Buddha", classDone: false, done: false },
          { id: "bc2", name: "Core Buddhist Teachings (Four Noble Truths, Paticcasamuppada)", classDone: false, done: false },
          { id: "bc3", name: "Buddhist Ethics, Social Philosophy & Governance", classDone: false, done: false },
          { id: "bc4", name: "History of Buddhism in Sri Lanka & Asia", classDone: false, done: false },
          { id: "bc5", name: "Buddhist Art, Architecture & Literature", classDone: false, done: false },
        ],
      },
    ],
  },

  media: {
    id: "media",
    name: "Communication & Media",
    short: "MEDIA",
    meta: "7 UNITS",
    theme: "theme-red",
    category: "Arts & Humanities",
    syllabus: [
      {
        group: "Media Theory & Practice",
        items: [
          { id: "md1", name: "Foundations & Models of Communication", classDone: false, done: false },
          { id: "md2", name: "Print, Radio, Television & New Media", classDone: false, done: false },
          { id: "md3", name: "Sri Lankan Media History & Law/Ethics", classDone: false, done: false },
          { id: "md4", name: "Media Literacy, Advertising & Public Relations", classDone: false, done: false },
          { id: "md5", name: "News Writing, Script Writing & Production", classDone: false, done: false },
        ],
      },
    ],
  },
};

const STREAM_PRESETS = [
  {
    id: "maths_ict",
    label: "Maths + Physics + ICT",
    stream: "Physical Science (ICT)",
    subjects: ["maths", "physics", "ict"],
  },
  {
    id: "maths_chem",
    label: "Maths + Physics + Chemistry",
    stream: "Physical Science (Engineering)",
    subjects: ["maths", "physics", "chemistry"],
  },
  {
    id: "bio_chem_phy",
    label: "Biology + Chemistry + Physics",
    stream: "Biological Science (Medicine)",
    subjects: ["biology", "chemistry", "physics"],
  },
  {
    id: "bio_chem_agri",
    label: "Biology + Chemistry + Agri",
    stream: "Biological Science (Agri)",
    subjects: ["biology", "chemistry", "agri"],
  },
  {
    id: "commerce_std",
    label: "Accounting + BS + Economics",
    stream: "Commerce",
    subjects: ["accounting", "bs", "econ"],
  },
  {
    id: "commerce_ict",
    label: "Accounting + BS + ICT",
    stream: "Commerce (ICT)",
    subjects: ["accounting", "bs", "ict"],
  },
  {
    id: "etech_std",
    label: "E-Tech + SFT + ICT",
    stream: "Engineering Technology",
    subjects: ["etech", "sft", "ict"],
  },
  {
    id: "btech_std",
    label: "B-Tech + SFT + ICT",
    stream: "Bio-Systems Technology",
    subjects: ["btech", "sft", "ict"],
  },
  {
    id: "arts_popular",
    label: "Economics + Pol. Science + Logic",
    stream: "Arts & Humanities",
    subjects: ["econ", "polsci", "logic"],
  },
];

// Sri Lankan UGC & Non-UGC University Paths Matcher
const UNIVERSITY_PATH_CATALOG = [
  {
    id: "eng_ugc",
    num: "01 / ENGINEERING (UGC 008)",
    cat: "science",
    title: "B.SC. ENGINEERING (CIVIL, MECH, ELEC, CSE, ENTC)",
    universities: "Moratuwa, Peradeniya, Ruhuna, Jaffna, Sri Jayewardenepura, SEUSL",
    note: "Requires Combined Maths + Physics + Chemistry (3S minimum, competitive Z-score).",
    match: (s) => s.includes("maths") && s.includes("physics") && s.includes("chemistry"),
  },
  {
    id: "med_ugc",
    num: "02 / MEDICINE & DENTAL",
    cat: "science",
    title: "MBBS MEDICINE / DENTAL SURGERY / VETERINARY",
    universities: "Colombo, Peradeniya, Kelaniya, SJP, Ruhuna, Jaffna, Eastern, Rajarata, Wayamba, Sabaragamuwa",
    note: "Requires Biology + Chemistry + Physics. Top Z-score pathway in Bio Science stream.",
    match: (s) => s.includes("biology") && s.includes("chemistry") && s.includes("physics"),
  },
  {
    id: "allied_health",
    num: "03 / ALLIED HEALTH & PHARMACY",
    cat: "science",
    title: "PHARMACY, NURSING, PHYSIOTHERAPY, MLS & BIO-SCIENCE",
    universities: "Colombo, Peradeniya, SJP, Kelaniya, Ruhuna, Jaffna, Eastern",
    note: "Open to Biology + Chemistry + Physics/Agri students with strong Z-scores.",
    match: (s) => s.includes("biology") && s.includes("chemistry"),
  },
  {
    id: "agri_food",
    num: "04 / AGRICULTURE & FOOD SCIENCE",
    cat: "science",
    title: "AGRICULTURAL TECHNOLOGY, FOOD SCIENCE & ANIMAL SCIENCE",
    universities: "Peradeniya, Ruhuna, Rajarata, Wayamba, Sabaragamuwa, Jaffna, Uva Wellassa, Eastern",
    note: "Matches Biology + Chemistry + Agri/Physics combinations.",
    match: (s) =>
      (s.includes("biology") && s.includes("chemistry")) ||
      (s.includes("agri") && s.includes("biology")) ||
      (s.includes("agri") && s.includes("chemistry")),
  },
  {
    id: "cs_ai_ugc",
    num: "05 / COMPUTING & AI",
    cat: "computing",
    title: "COMPUTER SCIENCE / SOFTWARE ENG / AI / IT",
    universities: "UCSC (Colombo), Moratuwa (IT / AI / ITM), Kelaniya, Peradeniya, SJP, Ruhuna, Sabaragamuwa, Jaffna, UWU",
    note: "High-demand computing degrees matching your Maths / Physics / ICT combination.",
    match: (s) => s.includes("maths") && s.includes("physics") && (s.includes("ict") || s.includes("chemistry")),
  },
  {
    id: "pict_ecs",
    num: "06 / PHYSICAL SCIENCE – ICT",
    cat: "computing",
    title: "PHYSICAL SCIENCE (ICT) / ELECTRONICS & COMPUTER SCIENCE",
    universities: "Sri Jayewardenepura (PICT), Kelaniya (Electronics & CS / PICT), Applied Science Faculties",
    note: "Tailored specifically for Combined Maths + Physics + ICT without Chemistry.",
    match: (s) => s.includes("maths") && s.includes("physics") && s.includes("ict"),
  },
  {
    id: "phys_sci",
    num: "07 / PHYSICAL SCIENCE & STATS",
    cat: "science",
    title: "B.SC. PHYSICAL SCIENCE / INDUSTRIAL STATS / FINANCIAL MATHS",
    universities: "Colombo, Peradeniya, SJP, Kelaniya, Ruhuna, Jaffna, Eastern, SEUSL",
    note: "Core Mathematics & Physics degree pathways with honours specialization options.",
    match: (s) => s.includes("maths") && s.includes("physics"),
  },
  {
    id: "mit_is",
    num: "08 / MANAGEMENT & IT",
    cat: "computing",
    title: "MIT / INFORMATION SYSTEMS / BUSINESS & DATA ANALYTICS",
    universities: "Kelaniya (MIT), UCSC (IS), Sabaragamuwa (CIS / IS), Rajarata, SEUSL",
    note: "Blends technology and management — accessible across Maths, Commerce, and ICT combinations.",
    match: (s) =>
      s.includes("ict") ||
      (s.includes("maths") && s.includes("econ")) ||
      (s.includes("accounting") && s.includes("bs")),
  },
  {
    id: "qs_arch",
    num: "09 / BUILT ENVIRONMENT",
    cat: "design",
    title: "QUANTITY SURVEYING / ARCHITECTURE / DESIGN / FACILITIES MGMT",
    universities: "University of Moratuwa (QS, Arch, Landscape, Design, FM, TCP), Sabaragamuwa (Surveying)",
    note: "Architecture & Design require passing the University Aptitude Test in addition to A/L Z-score.",
    match: (s) =>
      s.includes("maths") ||
      (s.includes("etech") && s.includes("sft")) ||
      (s.includes("geo") && s.includes("econ")),
  },
  {
    id: "commerce_mgmt",
    num: "10 / MANAGEMENT & COMMERCE",
    cat: "commerce",
    title: "B.SC. MANAGEMENT, ACCOUNTING, FINANCE, MARKETING & HRM",
    universities: "Sri Jayewardenepura, Colombo, Kelaniya, Peradeniya, Ruhuna, Wayamba, Rajarata, Sabaragamuwa, Jaffna",
    note: "Premier UGC Management & Commerce faculties for Commerce stream students.",
    match: (s) =>
      (s.includes("accounting") && s.includes("bs")) ||
      (s.includes("accounting") && s.includes("econ")) ||
      (s.includes("bs") && s.includes("econ")),
  },
  {
    id: "econ_stats",
    num: "11 / ECONOMICS & BUSINESS STATS",
    cat: "commerce",
    title: "B.A. / B.SC. ECONOMICS, BANKING & APPLIED STATISTICS",
    universities: "Colombo, Peradeniya, SJP, Kelaniya, Ruhuna, Jaffna, Sabaragamuwa",
    note: "Strong quantitative economics and policy degrees.",
    match: (s) => s.includes("econ") || s.includes("bstats"),
  },
  {
    id: "bet_ugc",
    num: "12 / ENGINEERING TECHNOLOGY (BET)",
    cat: "design",
    title: "BACHELOR OF ENGINEERING TECHNOLOGY (BET HONS)",
    universities: "Moratuwa, SJP, Kelaniya, Ruhuna, Wayamba, Rajarata, Sabaragamuwa, Jaffna, Uva Wellassa",
    note: "Designed for Engineering Technology + SFT + 3rd subject (ICT/Physics/etc.).",
    match: (s) => s.includes("etech") && s.includes("sft"),
  },
  {
    id: "bbst_ugc",
    num: "13 / BIOSYSTEMS TECHNOLOGY (BBST)",
    cat: "design",
    title: "BACHELOR OF BIOSYSTEMS TECHNOLOGY (BBST HONS)",
    universities: "SJP, Kelaniya, Ruhuna, Wayamba, Rajarata, Sabaragamuwa, Jaffna, Eastern, Uva Wellassa",
    note: "Designed for Bio-Systems Technology + SFT + 3rd subject (ICT/Agri/etc.).",
    match: (s) => s.includes("btech") && s.includes("sft"),
  },
  {
    id: "bict_ugc",
    num: "14 / B.ICT (TECHNOLOGY & COMPUTING)",
    cat: "computing",
    title: "BACHELOR OF INFORMATION & COMMUNICATION TECHNOLOGY (BICT)",
    universities: "SJP, Kelaniya, Ruhuna, Rajarata, Vavuniya, Uva Wellassa",
    note: "Matches ICT combined with Technology, Maths, or Commerce subjects.",
    match: (s) => s.includes("ict") && (s.includes("etech") || s.includes("btech") || s.includes("sft") || s.includes("accounting")),
  },
  {
    id: "law_ugc",
    num: "15 / LAW (LL.B. HONS)",
    cat: "arts",
    title: "BACHELOR OF LAWS (LL.B.)",
    universities: "University of Colombo, University of Peradeniya, University of Jaffna, OUSL",
    note: "Open across Arts, Commerce, and Science streams with high Z-score / Law Entrance.",
    match: (s) =>
      s.some((id) => ["polsci", "logic", "econ", "sinhala", "english", "buddhism", "geo", "media"].includes(id)) ||
      (s.includes("accounting") && s.includes("econ")),
  },
  {
    id: "arts_humanities",
    num: "16 / ARTS, MEDIA & SOCIAL SCIENCES",
    cat: "arts",
    title: "B.A. / B.A. (HONS) IN HUMANITIES, MASS MEDIA & LANGUAGES",
    universities: "Colombo, Peradeniya, Kelaniya, SJP, Ruhuna, Jaffna, Sabaragamuwa, Rajarata, Eastern, SEUSL",
    note: "Wide range of honours specializations matching your Arts & Humanities subjects.",
    match: (s) =>
      s.some((id) => ["polsci", "logic", "geo", "sinhala", "english", "buddhism", "media"].includes(id)),
  },
  {
    id: "non_ugc",
    num: "17 / NON-UGC & PRIVATE PATHWAYS",
    cat: "alt",
    title: "OUSL, KDU, SLIIT, IIT, NSBM & SLIATE (HND)",
    universities: "OUSL (B.Tech / BSc / LL.B), KDU (Engineering / CS / Management / Law), SLIIT, IIT, NSBM, SLIATE",
    note: "Flexible degree and professional pathways available regardless of UGC Z-score cutoffs.",
    match: () => true,
  },
];

function getMatchedUniversityPaths(subjectIds) {
  return UNIVERSITY_PATH_CATALOG.filter((p) => p.match(subjectIds));
}

function buildDynamicTimetable(profile) {
  const [s1, s2, s3] = profile.subjects.map((id) => SUBJECT_CATALOG[id] || SUBJECT_CATALOG.maths);
  const isPrivate = profile.schoolMode === "private";
  const isPartSchool = profile.schoolMode === "3days";
  const hrs = profile.studyHours || "4-5";

  const schoolDays = isPrivate ? [] : isPartSchool ? [1, 2, 4] : [1, 2, 3, 4, 5];

  const days = [
    { dayIndex: 1, day: "MONDAY" },
    { dayIndex: 2, day: "TUESDAY" },
    { dayIndex: 3, day: "WEDNESDAY" },
    { dayIndex: 4, day: "THURSDAY" },
    { dayIndex: 5, day: "FRIDAY" },
    { dayIndex: 6, day: "SATURDAY" },
    { dayIndex: 0, day: "SUNDAY" },
  ];

  const extraMorning = hrs === "6+" ? "6:00 – 7:00 AM" : null;

  return days.map((d, idx) => {
    const hasSchool = schoolDays.includes(d.dayIndex);
    const subjA = [s1, s2, s3][idx % 3];
    const subjB = [s2, s3, s1][idx % 3];
    const subjC = [s3, s1, s2][idx % 3];

    if (d.dayIndex === 6) {
      return {
        dayIndex: 6,
        day: "SATURDAY",
        wakeLeave: "FREE DAY • 6:30 AM",
        noSchoolWake: "FREE DAY • 6:30 AM",
        school: "—",
        classes: ["Weekend Revision / Full-Day Self-Study"],
        homeBy: "AT HOME",
        study: [
          { time: "7:30 – 9:30 AM", kind: subjA.id, offset: 0, prefix: subjA.name },
          { time: "10:00 – 12:00 PM", kind: subjB.id, offset: 0, prefix: subjB.name },
          { time: "2:00 – 4:00 PM", kind: subjC.id, offset: 0, prefix: subjC.name },
          { time: "4:30 – 6:00 PM", kind: subjA.id, offset: 1, prefix: `${subjA.short} Practice` },
          { time: "7:30 – 9:30 PM", kind: "static", text: "Past Papers & Short Notes Review" },
        ],
      };
    }

    if (d.dayIndex === 0) {
      return {
        dayIndex: 0,
        day: "SUNDAY",
        wakeLeave: "WAKE 7:00 AM",
        noSchoolWake: "WAKE 7:00 AM",
        school: "—",
        classes: [`${subjA.name} (Theory / Revision Class) • Morning`],
        homeBy: "~ 2:00 PM",
        study: [
          { time: "3:30 – 5:30 PM", kind: subjB.id, offset: 0, prefix: subjB.name },
          { time: "6:00 – 7:30 PM", kind: subjC.id, offset: 0, prefix: subjC.name },
          { time: "8:30 – 10:00 PM", kind: "static", text: "Weekly Recap + Next Week Plan" },
        ],
      };
    }

    const weekdayStudy = [
      ...(extraMorning ? [{ time: extraMorning, kind: subjC.id, offset: 0, prefix: `${subjC.short} Quick Drill` }] : []),
      { time: "7:00 – 8:30 PM", kind: subjA.id, offset: 0, prefix: subjA.name },
      { time: "8:45 – 10:15 PM", kind: subjB.id, offset: 0, prefix: subjB.name },
    ];

    const noSchoolStudy = [
      { time: "7:30 – 9:30 AM", kind: subjA.id, offset: 0, prefix: subjA.name },
      { time: "10:00 – 12:00 PM", kind: subjB.id, offset: 0, prefix: subjB.name },
      { time: "2:30 – 4:30 PM", kind: subjC.id, offset: 0, prefix: subjC.name },
      { time: "7:30 – 9:30 PM", kind: "static", text: `Review today's ${subjA.short} & ${subjB.short} notes + Past Paper MCQs` },
    ];

    return {
      dayIndex: d.dayIndex,
      day: d.day,
      wakeLeave: hasSchool ? "WAKE 5:00 AM" : "FREE MORNING • 6:30 AM",
      noSchoolWake: "NO SCHOOL • 6:30 AM",
      school: hasSchool ? "7:30 AM – 1:30 PM" : "—",
      classes: [`${subjA.name} / ${subjB.name} Class • Afternoon`],
      homeBy: hasSchool ? "~ 6:30 PM" : "AT HOME",
      study: hasSchool ? weekdayStudy : noSchoolStudy,
      noSchoolStudy,
    };
  });
}
