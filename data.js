// ================================================================
//  JOUW PROFIEL — pas hier ALLES aan. De website leest dit bestand.
//  Tekst in 3 talen: { nl: "...", en: "...", fr: "..." }
//  Ontbreekt een vertaling, dan wordt de Nederlandse tekst getoond.
// ================================================================

const PROFILE = {
  name: "Moussa Albikawi",
  headline: {
    nl: "Student Graduaat Systeem- en Netwerkbeheer @ HOGENT · Open voor werk, technologie & samenwerkingen",
    en: "Systems & Network Administration student @ HOGENT · Open to work, technology & collaborations",
    fr: "Étudiant en Gestion des systèmes et réseaux @ HOGENT · Ouvert au travail, à la technologie & aux collaborations",
  },
  location: { nl: "Oost-Vlaanderen, België", en: "East Flanders, Belgium", fr: "Flandre-Orientale, Belgique" },
  photo: "photo.jpg",

  // Wisselende tekst bovenaan (typ-animatie)
  roles: {
    nl: ["Systeem- & netwerkbeheer", "IT-infrastructuur", "Windows Server & Active Directory", "Data-analyse", "Troubleshooting"],
    en: ["Systems & network administration", "IT infrastructure", "Windows Server & Active Directory", "Data analysis", "Troubleshooting"],
    fr: ["Gestion des systèmes & réseaux", "Infrastructure IT", "Windows Server & Active Directory", "Analyse de données", "Dépannage"],
  },
  photoPosition: "center 50%", // verschuif de uitsnede (lager % = meer naar boven)
  email: "moussa.albikawi05@gmail.com",
  links: {
    linkedin: "https://www.linkedin.com/in/moussa-albikawi-34377b345/",
    github: "https://github.com/M-albikawi",
    instagram: "https://www.instagram.com/m_bikawi/",
    discord: "https://discord.com/users/962727484456042496",
  },
  cv: "", // bv. "CV_Moussa_Albikawi.pdf" — leeg = knop wordt verborgen. Let op: dit bestand wordt openbaar online!

  about: {
    nl:
      "Ik ben altijd al gefascineerd geweest door technologie en door hoe computers en systemen achter de schermen werken. " +
      "Die nieuwsgierigheid bracht me uiteindelijk bij IT en coding. Tijdens mijn studies ben ik steeds meer gaan " +
      "experimenteren met eigen projecten, en daar ontdekte ik hoe graag ik nieuwe dingen leer en problemen oplos.\n\n" +
      "Ik ben nieuwsgierig, sociaal en leergierig. Momenteel studeer ik Systeem- en Netwerkbeheer aan HOGENT, en later wil ik " +
      "groeien in de IT-sector, vooral richting systeembeheer of data-analyse. Mijn doel: van mijn passie mijn beroep maken " +
      "en mezelf blijven ontwikkelen.\n\n" +
      "Ik sta open voor werk, nieuwe technologie en samenwerkingen aan projecten. Contacteer me gerust!",
    en:
      "I have always been fascinated by technology and by how computers and systems work behind the scenes. " +
      "That curiosity eventually led me to IT and coding. During my studies I started experimenting more and more with " +
      "my own projects, and that is where I discovered how much I enjoy learning new things and solving problems.\n\n" +
      "I am curious, sociable and eager to learn. I am currently studying Systems & Network Administration at HOGENT, and I want " +
      "to grow in the IT sector, especially towards system administration or data analysis. My goal: to turn my passion into " +
      "my profession and keep developing myself.\n\n" +
      "I am open to work, new technology and project collaborations. Feel free to contact me!",
    fr:
      "J'ai toujours été fasciné par la technologie et par la façon dont les ordinateurs et les systèmes fonctionnent en coulisses. " +
      "Cette curiosité m'a finalement mené vers l'informatique et la programmation. Pendant mes études, j'ai commencé à " +
      "expérimenter de plus en plus avec mes propres projets, et j'y ai découvert à quel point j'aime apprendre et résoudre des problèmes.\n\n" +
      "Je suis curieux, sociable et avide d'apprendre. J'étudie actuellement la Gestion des systèmes et réseaux à HOGENT, et je " +
      "souhaite évoluer dans le secteur IT, surtout vers l'administration système ou l'analyse de données. Mon objectif : faire " +
      "de ma passion mon métier et continuer à me développer.\n\n" +
      "Je suis ouvert au travail, aux nouvelles technologies et aux collaborations sur des projets. N'hésitez pas à me contacter !",
  },

  // Snelle feiten bovenaan
  stats: [
    { value: "2", label: { nl: "Certificaten", en: "Certificates", fr: "Certificats" } },
    { value: "16", label: { nl: "Technische skills", en: "Technical skills", fr: "Compétences techniques" } },
    { value: "2", label: { nl: "Studentenjobs", en: "Student jobs", fr: "Jobs étudiants" } },
  ],

  passions: [
    {
      icon: "🌐",
      title: { nl: "IT-infrastructuur & netwerken", en: "IT infrastructure & networking", fr: "Infrastructure IT & réseaux" },
      text: {
        nl: "Systemen, netwerken en servers opzetten en beheren, en begrijpen hoe alles met elkaar verbonden is.",
        en: "Setting up and managing systems, networks and servers, and understanding how everything is connected.",
        fr: "Mettre en place et gérer des systèmes, des réseaux et des serveurs, et comprendre comment tout est connecté.",
      },
    },
    {
      icon: "📊",
      title: { nl: "Data-analyse", en: "Data analysis", fr: "Analyse de données" },
      text: {
        nl: "Cijfers en data omzetten naar duidelijke inzichten en dashboards.",
        en: "Turning numbers and data into clear insights and dashboards.",
        fr: "Transformer des chiffres et des données en informations claires et en tableaux de bord.",
      },
    },
    {
      icon: "🛠️",
      title: { nl: "Technologie & troubleshooting", en: "Technology & troubleshooting", fr: "Technologie & dépannage" },
      text: {
        nl: "Technische problemen oplossen, dingen uittesten en ontdekken hoe technologie werkt.",
        en: "Solving technical problems, testing things out and discovering how technology works.",
        fr: "Résoudre des problèmes techniques, tester des choses et découvrir comment la technologie fonctionne.",
      },
    },
    {
      icon: "🥋",
      title: { nl: "Judo & sport", en: "Judo & sports", fr: "Judo & sport" },
      text: {
        nl: "Judo is een grote passie die me discipline, doorzettingsvermogen en teamwork heeft geleerd.",
        en: "Judo is a big passion that has taught me discipline, perseverance and teamwork.",
        fr: "Le judo est une grande passion qui m'a appris la discipline, la persévérance et l'esprit d'équipe.",
      },
    },
  ],

  // Studies — bovenste = meest recent. current: true = "Huidig"
  education: [
    {
      school: "HOGENT",
      degree: {
        nl: "Graduaat Systeem- en Netwerkbeheer",
        en: "Associate Degree in Systems & Network Administration",
        fr: "Graduat en Gestion des systèmes et réseaux",
      },
      period: { nl: "2025 – heden", en: "2025 – present", fr: "2025 – aujourd'hui" },
      current: true,
      text: {
        nl: "Praktijkgerichte opleiding rond het opzetten, beheren en beveiligen van servers, netwerken en IT-infrastructuur.",
        en: "Hands-on programme focused on setting up, managing and securing servers, networks and IT infrastructure.",
        fr: "Formation pratique axée sur l'installation, la gestion et la sécurisation de serveurs, de réseaux et d'infrastructures IT.",
      },
    },
    {
      school: "HOGENT",
      degree: { nl: "Bachelor Toegepaste Informatica", en: "Bachelor in Applied Computer Science", fr: "Bachelier en Informatique appliquée" },
      period: "2024 – 2025",
      text: {
        nl: "Eerste kennismaking met programmeren, databanken en IT op hoger onderwijsniveau. Daarna bewust gekozen voor een meer praktijkgerichte richting.",
        en: "First introduction to programming, databases and IT in higher education. Afterwards I deliberately chose a more hands-on programme.",
        fr: "Première découverte de la programmation, des bases de données et de l'IT dans l'enseignement supérieur. J'ai ensuite choisi une formation plus pratique.",
      },
    },
    {
      school: "KTA Aalst",
      degree: {
        nl: "ICT & Engineering (TSO) — 3de graad",
        en: "ICT & Engineering (technical secondary education) — final stage",
        fr: "ICT & Engineering (secondaire technique) — 3e degré",
      },
      period: "2022 – 2024",
      text: {
        nl: "Technische richting met focus op ICT, hardware, netwerken en engineering.",
        en: "Technical programme focused on ICT, hardware, networking and engineering.",
        fr: "Orientation technique axée sur l'ICT, le matériel, les réseaux et l'ingénierie.",
      },
    },
    {
      school: "Lucerna College Gent",
      degree: {
        nl: "Economie-Wetenschappen (ASO) — 2de graad",
        en: "Economics & Sciences (general secondary education) — 2nd stage",
        fr: "Économie-Sciences (secondaire général) — 2e degré",
      },
      period: "2020 – 2022",
    },
    {
      school: "Lucerna College Gent",
      degree: {
        nl: "Moderne Wetenschappen (ASO) — 1ste graad",
        en: "Modern Sciences (general secondary education) — 1st stage",
        fr: "Sciences modernes (secondaire général) — 1er degré",
      },
      period: "2018 – 2020",
    },
  ],

  // Werk, stages, studentenjobs (mag leeg: [])
  experience: [
    {
      role: { nl: "Inpakker (studentenjob)", en: "Packer (student job)", fr: "Emballeur (job étudiant)" },
      company: "Barry Callebaut",
      period: { nl: "jul. 2026 – aug. 2026", en: "Jul 2026 – Aug 2026", fr: "juil. 2026 – août 2026" },
      text: {
        nl: "Inpakken en klaarmaken van producten in een productieomgeving, met aandacht voor kwaliteit, tempo en teamwork.",
        en: "Packing and preparing products in a production environment, with attention to quality, pace and teamwork.",
        fr: "Emballage et préparation de produits dans un environnement de production, avec attention à la qualité, au rythme et au travail d'équipe.",
      },
    },
    {
      role: { nl: "IT-medewerker (studentenjob)", en: "IT assistant (student job)", fr: "Collaborateur IT (job étudiant)" },
      company: "TD SYNNEX",
      period: { nl: "jul. 2025 – aug. 2025", en: "Jul 2025 – Aug 2025", fr: "juil. 2025 – août 2025" },
      text: {
        nl: "Installeren en configureren van besturingssystemen op laptops van klanten, klaar voor gebruik.",
        en: "Installing and configuring operating systems on customer laptops, ready for use.",
        fr: "Installation et configuration de systèmes d'exploitation sur les ordinateurs portables des clients, prêts à l'emploi.",
      },
    },
  ],

  certificates: [
    {
      name: "FortiGate 7.6 Operator Self-Paced",
      issuer: "Fortinet",
      date: { nl: "10 okt. 2026", en: "Oct 10, 2026", fr: "10 oct. 2026" },
      link: "",
    },
    {
      name: "English for IT 1",
      issuer: "Cisco Networking Academy",
      date: { nl: "26 okt. 2026", en: "Oct 26, 2026", fr: "26 oct. 2026" },
      link: "",
    },
  ],

  // Vaardigheden: level van 0 tot 100
  skills: [
    {
      group: { nl: "Systemen & infrastructuur", en: "Systems & infrastructure", fr: "Systèmes & infrastructure" },
      items: [
        { name: "Windows Server", level: 85 },
        { name: "Active Directory / Entra ID", level: 85 },
        { name: "Windows", level: 80 },
        { name: { nl: "Hardware & troubleshooting", en: "Hardware & troubleshooting", fr: "Matériel & dépannage" }, level: 80 },
        { name: "VMware / Proxmox", level: 70 },
        { name: "Linux", level: 65 },
      ],
    },
    {
      group: { nl: "Netwerken", en: "Networking", fr: "Réseaux" },
      items: [
        { name: { nl: "Netwerken (TCP/IP, DNS, DHCP)", en: "Networking (TCP/IP, DNS, DHCP)", fr: "Réseaux (TCP/IP, DNS, DHCP)" }, level: 80 },
        { name: "Cisco / Packet Tracer", level: 75 },
      ],
    },
    {
      group: { nl: "Programmeren & scripting", en: "Programming & scripting", fr: "Programmation & scripting" },
      items: [
        { name: "HTML / CSS", level: 90 },
        { name: { nl: "SQL / Databases", en: "SQL / Databases", fr: "SQL / Bases de données" }, level: 75 },
        { name: "JavaScript", level: 70 },
        { name: "PowerShell", level: 70 },
        { name: "Java", level: 40 },
        { name: "Python", level: 25 },
      ],
    },
    {
      group: { nl: "Office & tools", en: "Office & tools", fr: "Bureautique & outils" },
      items: [
        { name: "Excel", level: 95 },
        { name: "Microsoft 365", level: 90 },
      ],
    },
    {
      group: { nl: "Soft skills", en: "Soft skills", fr: "Savoir-être" },
      items: [
        {
          name: { nl: "Teamwork", en: "Teamwork", fr: "Travail d'équipe" }, level: 95,
          text: {
            nl: "Ik werk graag samen met anderen en help waar nodig.",
            en: "I enjoy working with others and help out where needed.",
            fr: "J'aime travailler avec les autres et j'aide là où c'est nécessaire.",
          },
        },
        {
          name: { nl: "Leergierig", en: "Eager to learn", fr: "Soif d'apprendre" }, level: 95,
          text: {
            nl: "Ik wil voortdurend nieuwe dingen leren en mezelf verbeteren.",
            en: "I constantly want to learn new things and improve myself.",
            fr: "Je veux sans cesse apprendre de nouvelles choses et m'améliorer.",
          },
        },
        {
          name: { nl: "Doorzettingsvermogen", en: "Perseverance", fr: "Persévérance" }, level: 95,
          text: {
            nl: "Ik geef niet snel op, ook wanneer iets moeilijk is.",
            en: "I don't give up easily, even when things get difficult.",
            fr: "Je n'abandonne pas facilement, même quand c'est difficile.",
          },
        },
        {
          name: { nl: "Empathie", en: "Empathy", fr: "Empathie" }, level: 90,
          text: {
            nl: "Ik probeer anderen te begrijpen en rekening te houden met hun gevoelens.",
            en: "I try to understand others and take their feelings into account.",
            fr: "J'essaie de comprendre les autres et de tenir compte de leurs sentiments.",
          },
        },
        {
          name: { nl: "Communicatie", en: "Communication", fr: "Communication" }, level: 85,
          text: {
            nl: "Ik praat vlot met mensen, luister goed en sta open voor andere meningen.",
            en: "I talk easily with people, listen well and am open to other opinions.",
            fr: "Je communique facilement, j'écoute bien et je suis ouvert aux autres opinions.",
          },
        },
        {
          name: { nl: "Probleemoplossend vermogen", en: "Problem solving", fr: "Résolution de problèmes" }, level: 85,
          text: {
            nl: "Ik probeer problemen te begrijpen en zoek naar oplossingen.",
            en: "I try to understand problems and look for solutions.",
            fr: "J'essaie de comprendre les problèmes et je cherche des solutions.",
          },
        },
        {
          name: { nl: "Flexibiliteit", en: "Flexibility", fr: "Flexibilité" }, level: 85,
          text: {
            nl: "Ik kan me aanpassen aan verschillende situaties.",
            en: "I can adapt to different situations.",
            fr: "Je sais m'adapter à différentes situations.",
          },
        },
        {
          name: { nl: "Verantwoordelijkheid", en: "Responsibility", fr: "Sens des responsabilités" }, level: 85,
          text: {
            nl: "Ik neem mijn taken serieus en kom mijn afspraken na.",
            en: "I take my tasks seriously and keep my commitments.",
            fr: "Je prends mes tâches au sérieux et je respecte mes engagements.",
          },
        },
        {
          name: { nl: "Stressbestendigheid", en: "Stress resistance", fr: "Résistance au stress" }, level: 80,
          text: {
            nl: "Ik blijf rustig en behoud mijn focus wanneer het moeilijk wordt.",
            en: "I stay calm and keep my focus when things get tough.",
            fr: "Je reste calme et concentré quand les choses deviennent difficiles.",
          },
        },
        {
          name: { nl: "Zelfstandigheid", en: "Independence", fr: "Autonomie" }, level: 80,
          text: {
            nl: "Ik werk zelfstandig, maar vraag hulp wanneer dat nodig is.",
            en: "I work independently, but ask for help when needed.",
            fr: "Je travaille de manière autonome, mais je demande de l'aide si nécessaire.",
          },
        },
      ],
    },
  ],

  languages: [
    // dots = niveau op 5
    { name: { nl: "Arabisch", en: "Arabic", fr: "Arabe" }, dots: 5, level: { nl: "Moedertaal", en: "Native", fr: "Langue maternelle" } },
    { name: { nl: "Nederlands", en: "Dutch", fr: "Néerlandais" }, dots: 4, level: { nl: "Zeer goed", en: "Very good", fr: "Très bon" } },
    { name: { nl: "Engels", en: "English", fr: "Anglais" }, dots: 4, level: { nl: "Goed — vlotte conversatie", en: "Good — fluent conversation", fr: "Bon — conversation fluide" } },
    { name: { nl: "Frans", en: "French", fr: "Français" }, dots: 1, level: { nl: "Basis", en: "Basic", fr: "Notions de base" } },
  ],
};
