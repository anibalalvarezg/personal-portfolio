export const personalDataEs = {
  name: "Aníbal Álvarez",
  title: "Ingeniero Civil en Informática | Frontend Developer",
  location: "Chile",
  contacts: [
    { type: "email", value: "anibal.alvarezg@gmail.com" },
    { type: "linkedin", value: "linkedin.com/in/anibalalvarezg" },
    { type: "github", value: "github.com/anibalalvarezg" },
  ],
  summary: [
    "Desarrollador frontend con background en data engineering. Especializado en construir aplicaciones SaaS escalables, sistemas de scraping distribuidos y dashboards en tiempo real.",
    "Diplomado en Data Science e IA (2025). Apasionado por la innovación, la mejora continua y el trabajo en equipos multidisciplinarios.",
  ],
};

export const professionalExperienceEs = [
  {
    company: "MyHotel",
    role: "Frontend Developer",
    period: "Julio 2021 - Actualidad",
    stack: ["Angular 15+", "TypeScript", "TailwindCSS", "NGXS", "Python", "Scrapy", "Redis", "SQS", "AWS", "Docker"],
    descriptions: [
      "Desarrollo nuevas funciones en Angular y gestiono el estado de la aplicación con NGXS.",
      "También me encargo de desplegar los contenedores de Docker en AWS con ECS y ECR."
    ]
  },
  {
    company: "MiningTag",
    role: "Ingeniero de Sistemas",
    period: "Septiembre 2020 - Junio 2021",
    stack: ["Angular 11+", "WebSockets", "RxJS", "Bootstrap", "SCSS"],
    descriptions: [
      "Trabajé en dos aplicaciones que compartían un repositorio. Desarrollé componentes reutilizables y reportes que se actualizaban en vivo.",
      "En producción, investigaba errores y corregía problemas de rendimiento."
    ]
  },
  {
    company: "Readiness IT",
    role: "Analista de Software",
    period: "Abril 2019 - Septiembre 2020",
    stack: ["Angular 8+", "Bootstrap", "HTML/SCSS", "Node.js", "Ericsson EOC"],
    descriptions: [
      "Desarrollé las pantallas de gestión de órdenes con Angular y Bootstrap. También mantuve el servicio que las conectaba con Ericsson Order Care."
    ]
  }
];

export const educationDataEs = [
  {
    institution: "Pontificia Universidad Católica de Valparaíso",
    degree: "Diplomado Data Science, Inteligencia Artificial",
    period: "2025",
    description: "Machine Learning, Inteligencia Artificial, Deep Learning (VERSIÓN 24)"
  },
  {
    institution: "Pontificia Universidad Católica de Valparaíso",
    degree: "Pregrado, Ingeniería Civil Informática",
    period: "2013 - 2018",
    description: ""
  }
];

export const projectsDataEs = [
  {
    id: "myhotel-scraping",
    company: "MyHotel",
    title: "Reseñas de huéspedes",
    description: "Creé un sistema que procesa más de 50.000 reseñas al día de al menos 12 plataformas de viaje. Usé Scrapy para extraer los comentarios y colas de Amazon SQS para distribuir el trabajo.",
    stack: ["Python", "Scrapy", "Redis", "SQS", "AWS", "Docker"],
    icon: "scraping",
    highlights: ["50,000+ reviews/día", "12+ plataformas OTAs", "Proxies rotativos"]
  },
  {
    id: "miningtag-dashboards",
    company: "MiningTag",
    title: "Flotas mineras en vivo",
    description: "Desarrollé paneles para seguir la flota sin tener que recargar la página. Los datos llegaban por WebSockets y compartíamos los componentes de Angular entre dos aplicaciones.",
    stack: ["Angular 11+", "WebSockets", "RxJS", "Bootstrap", "SCSS"],
    icon: "dashboard",
    highlights: ["Tiempo real", "WebSockets", "Monorepo"]
  },
  {
    id: "readiness-bff",
    company: "Readiness IT",
    title: "Órdenes de servicio",
    description: "Conecté la interfaz de Angular con Ericsson Order Care. En Node.js mantuve el servicio que reúne los datos que necesita cada pantalla para gestionar las órdenes.",
    stack: ["Angular 8+", "Node.js", "Ericsson EOC", "Bootstrap"],
    icon: "architecture",
    highlights: ["Arquitectura desacoplada", "Escalable", "Ericsson EOC"]
  }
];

export const interestAreasEs = ["Desarrollo Web", "Ciencia de Datos", "Inteligencia Artificial"];

export const skillsTyping = [
  "Angular",
  "TypeScript",
  "Python",
  "Scrapy",
  "Redis",
  "AWS",
  "Docker",
  "WebSockets",
  "NGXS",
  "TailwindCSS",
];

export const publicationsDataEs = [
  {
    title: "A VNS-Based Matheuristic to Solve the Districting Problem in Bicycle-Sharing Systems",
    authors: "Guillermo Cabrera-Guerrero, Aníbal Álvarez, Joaquín Vásquez, Lucas Villavicencio",
    type: "Artículo",
    date: "Nov 2022",
    venue: "Mathematics",
    link: "https://www.researchgate.net/publication/365239150_A_VNS-Based_Matheuristic_to_Solve_the_Districting_Problem_in_Bicycle-Sharing_Systems"
  },
  {
    title: "A hybrid VNS and Mathematical Programming Algorithm for a Public Bicycles-Sharing System",
    authors: "Guillermo Cabrera-Guerrero, Pablo Maya, Aníbal Álvarez",
    type: "Conferencia",
    date: "Jul 2019",
    venue: "",
    link: "https://www.researchgate.net/publication/334770775_A_hybrid_VNS_and_Mathematical_Programming_Algorithm_for_a_Public_Bicycles-Sharing_System"
  }
];

export const skillsDataEs = {
  title: "Tech Stack",
  categories: [
    {
      id: "frontend",
      name: "Frontend",
      skills: ["Angular", "TypeScript", "TailwindCSS", "WebSockets"]
    },
    {
      id: "backend",
      name: "Backend",
      skills: ["Python", "Scrapy", "Redis", "Node.js"]
    },
    {
      id: "cloud",
      name: "Cloud & DevOps",
      skills: ["AWS", "Docker", "SQS", "CI/CD"]
    },
    {
      id: "data",
      name: "Data & Herramientas",
      skills: ["PostgreSQL", "MongoDB", "Git", "Jira"]
    }
  ],
  otherTitle: "Otras tecnologías",
  other: [] as string[]
};
