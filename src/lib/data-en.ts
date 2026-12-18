export const personalDataEn = {
  name: "Aníbal Álvarez",
  title: "Computer Engineer | Frontend Developer",
  location: "Chile",
  contacts: [
    { type: "email", value: "anibal.alvarezg@gmail.com" },
    { type: "linkedin", value: "linkedin.com/in/anibalalvarezg" },
    { type: "github", value: "github.com/anibalalvarezg" },
  ],
  summary: [
    "Frontend developer with a background in data engineering. Specialized in building scalable SaaS applications, distributed scraping systems, and real-time dashboards.",
    "Diploma in Data Science & AI (2025). Passionate about innovation, continuous improvement, and multidisciplinary teamwork.",
  ],
};

export const professionalExperienceEn = [
  {
    company: "MyHotel",
    role: "Frontend Developer",
    period: "July 2021 - Present",
    stack: ["Angular 15+", "TypeScript", "TailwindCSS", "NGXS", "Python", "Scrapy", "Redis", "SQS", "AWS", "Docker"],
    descriptions: [
      "I build features in Angular and manage application state with NGXS.",
      "I also deploy Docker containers to AWS using ECS and ECR."
    ]
  },
  {
    company: "MiningTag",
    role: "Systems Engineer",
    period: "September 2020 - June 2021",
    stack: ["Angular 11+", "WebSockets", "RxJS", "Bootstrap", "SCSS"],
    descriptions: [
      "I worked on two applications in a shared repository, building reusable components and live reports.",
      "I also investigated production bugs and fixed performance issues."
    ]
  },
  {
    company: "Readiness IT",
    role: "Software Analyst",
    period: "April 2019 - September 2020",
    stack: ["Angular 8+", "Bootstrap", "HTML/SCSS", "Node.js", "Ericsson EOC"],
    descriptions: [
      "I built order management screens in Angular and Bootstrap and maintained the service connecting them to Ericsson Order Care."
    ]
  }
];

export const educationDataEn = [
  {
    institution: "Pontifical Catholic University of Valparaíso",
    degree: "Diploma in Data Science, Artificial Intelligence",
    period: "2025",
    description: "Machine Learning, Artificial Intelligence, Deep Learning (VERSION 24)"
  },
  {
    institution: "Pontifical Catholic University of Valparaíso",
    degree: "Bachelor's Degree, Computer Engineering",
    period: "2013 - 2018",
    description: ""
  }
];

export const projectsDataEn = [
  {
    id: "myhotel-scraping",
    company: "MyHotel",
    title: "Guest reviews",
    description: "I built a system that processes over 50,000 reviews a day from at least 12 travel platforms. I used Scrapy to collect comments and Amazon SQS queues to distribute the work.",
    stack: ["Python", "Scrapy", "Redis", "SQS", "AWS", "Docker"],
    icon: "scraping",
    highlights: ["50,000+ reviews/day", "12+ OTA platforms", "Rotating proxies"]
  },
  {
    id: "miningtag-dashboards",
    company: "MiningTag",
    title: "Live fleet monitoring",
    description: "I built dashboards that let mining teams track vehicles without refreshing the page. Updates arrived over WebSockets and we shared Angular components across two applications.",
    stack: ["Angular 11+", "WebSockets", "RxJS", "Bootstrap", "SCSS"],
    icon: "dashboard",
    highlights: ["Real-time", "WebSockets", "Monorepo"]
  },
  {
    id: "readiness-bff",
    company: "Readiness IT",
    title: "Service orders",
    description: "I connected the Angular interface to Ericsson Order Care and maintained the Node.js service that gathers the data each order management screen needs.",
    stack: ["Angular 8+", "Node.js", "Ericsson EOC", "Bootstrap"],
    icon: "architecture",
    highlights: ["Decoupled architecture", "Scalable", "Ericsson EOC"]
  }
];

export const interestAreasEn = ["Web Development", "Data Science", "Artificial Intelligence"];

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

export const publicationsDataEn = [
  {
    title: "A VNS-Based Matheuristic to Solve the Districting Problem in Bicycle-Sharing Systems",
    authors: "Guillermo Cabrera-Guerrero, Aníbal Álvarez, Joaquín Vásquez, Lucas Villavicencio",
    type: "Article",
    date: "Nov 2022",
    venue: "Mathematics",
    link: "https://www.researchgate.net/publication/365239150_A_VNS-Based_Matheuristic_to_Solve_the_Districting_Problem_in_Bicycle-Sharing_Systems"
  },
  {
    title: "A hybrid VNS and Mathematical Programming Algorithm for a Public Bicycles-Sharing System",
    authors: "Guillermo Cabrera-Guerrero, Pablo Maya, Aníbal Álvarez",
    type: "Conference Paper",
    date: "Jul 2019",
    venue: "",
    link: "https://www.researchgate.net/publication/334770775_A_hybrid_VNS_and_Mathematical_Programming_Algorithm_for_a_Public_Bicycles-Sharing_System"
  }
];

export const skillsDataEn = {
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
      name: "Data & Tools",
      skills: ["PostgreSQL", "MongoDB", "Git", "Jira"]
    }
  ],
  otherTitle: "Other technologies",
  other: [] as string[]
};
