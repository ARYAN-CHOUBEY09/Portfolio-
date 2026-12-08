export const skills = [
  { name: "React.js", category: "Frontend", symbol: "⚛", color: "cyan" },
  { name: "JavaScript", category: "Frontend", symbol: "JS", color: "yellow" },
  { name: "HTML5", category: "Frontend", symbol: "5", color: "orange" },
  { name: "CSS3", category: "Frontend", symbol: "3", color: "blue" },
  { name: "Tailwind CSS", category: "Frontend", symbol: "≈", color: "sky" },
  { name: "Node.js", category: "Backend", symbol: "⬡", color: "green" },
  { name: "Express.js", category: "Backend", symbol: "ex", color: "slate" },
  { name: "REST APIs", category: "Backend", symbol: "API", color: "dark" },
  { name: "Socket.IO", category: "Backend", symbol: "WS", color: "blue" },
  { name: "JWT", category: "Backend", symbol: "JWT", color: "python" },
  { name: "MongoDB", category: "Database", symbol: "◖", color: "leaf" },
  { name: "SQL", category: "Database", symbol: "SQL", color: "dark" },
  { name: "Python", category: "Others", displayCategory: "Programming language", symbol: "Py", color: "python" },
  { name: "Pandas", category: "Others", symbol: "Pd", color: "blue" },
  { name: "NumPy", category: "Others", symbol: "np", color: "python" },
  { name: "Git", category: "Tools", symbol: "⌘", color: "dark" },
  { name: "GitHub", category: "Tools", symbol: "GH", color: "slate" },
  { name: "VS Code", category: "Tools", symbol: "VS", color: "blue" },
  { name: "Jupyter Notebook", category: "Tools", symbol: "Jp", color: "orange" },
  { name: "MS Excel", category: "Tools", symbol: "X", color: "green" },
  { name: "MS Word", category: "Tools", symbol: "W", color: "blue" },
  { name: "Google Sheets", category: "Tools", symbol: "G", color: "leaf" },
];

export const experiences = [
  {
    role: "Zone Technical Officer (ZTO)",
    company: "Municipal Corporation Zone 06",
    date: "Mar 2026 – Present",
    icon: "building",
    highlights: [
      "Troubleshoot portal UI, browser compatibility, layout, and functional issues.",
      "Support CM Helpline, E-Office, SPARROW, and e-Penalty; escalate backend issues to the technical team.",
      "Validate fixes, user access, and data consistency; maintain operational reports.",
    ],
  },
  {
    role: "MERN Stack Developer",
    company: "AdAlchemy Marketing Pvt. Ltd.",
    date: "Mar 2025 – Mar 2026",
    icon: "code",
    highlights: [
      "Developed and maintained full-stack features using React, Node.js, Express, and MongoDB.",
      "Built responsive, reusable interfaces and integrated REST APIs for application workflows.",
    ],
  },
  {
    role: "Web Developer Intern",
    company: "Nexus Info",
    date: "1-month internship",
    icon: "cap",
    highlights: [
      "Fixed frontend issues and assisted with backend debugging and resolution.",
      "Tested responsive layouts and browser compatibility; collaborated with Git and GitHub.",
    ],
  },
];

export const services = [
  {
    title: "Full Stack Development",
    description: "Build complete web applications from responsive interfaces to database-backed APIs.",
    tags: ["React.js", "Node.js", "MongoDB"],
    color: "blue",
    icon: "code",
  },
  {
    title: "Frontend Development",
    description: "Create responsive interfaces with reusable React components and modern CSS.",
    tags: ["React.js", "JavaScript", "Tailwind CSS"],
    color: "green",
    icon: "monitor",
  },
  {
    title: "API Integration",
    description: "Connect application workflows with REST APIs and real-time communication.",
    tags: ["REST APIs", "JWT", "Socket.IO"],
    color: "purple",
    icon: "layers",
  },
  {
    title: "Application Support",
    description: "Troubleshoot portal issues, verify fixes, and support reliable day-to-day operations.",
    tags: ["Debugging", "Portal support", "Data validation"],
    color: "peach",
    icon: "wrench",
  },
];

export const projects = [
  {
    title: "Aurevia Realty",
    description:
      "A real estate frontend where property enquiries are collected in Google Sheets.",
    tags: ["Real Estate", "Google Sheets"],
    image: "/projects/aurevia-realty.png",
    ownership: "Freelance build",
    tagLabel: "Focus & integration",
    demo: "https://aurevia-real-estate.netlify.app/",
    highlights: [],
  },
  {
    title: "HRM Pro",
    description:
      "A MERN-stack human resource management application available as a live project.",
    tags: ["MERN Stack"],
    image: "/projects/hrm-pro.png",
    ownership: "Freelance build",
    tagLabel: "Tech stack",
    demo: "https://hrm-iota-eight.vercel.app/",
    highlights: [],
  },
  {
    title: "AdAlchemy Marketing",
    description:
      "The live company website for AdAlchemy Marketing Pvt. Ltd.",
    tags: ["Marketing", "Company website"],
    image: "/projects/adalchemy-marketing.png",
    ownership: "Freelance build",
    tagLabel: "Project focus",
    demo: "https://adalchemymarketing.com/",
    highlights: [],
  },
  {
    title: "The Aham Space",
    description:
      "A React and Tailwind CSS website for a motherhood-focused wellness space, with enquiries routed to WhatsApp.",
    tags: ["React", "Tailwind CSS"],
    image: "/projects/aham-space.png",
    ownership: "Freelance build",
    tagLabel: "Tech stack",
    demo: "https://magical-eclair-4189e4.netlify.app/",
    highlights: [],
  },
  {
    title: "Visual Workflow Builder",
    description:
      "A drag-and-drop workflow editor with reusable nodes and a FastAPI pipeline analysis endpoint.",
    tags: ["React Flow", "Zustand", "Tailwind CSS", "FastAPI"],
    theme: "workflow",
    preview: ["Workflow", "Input", "Transform"],
    github: "https://github.com/ARYAN-CHOUBEY09/visual-workflow-builder",
    highlights: [
      "Built a reusable node foundation for eight workflow node types.",
      "Added dynamic handles for variables detected in text nodes.",
      "Connected workflows to an API that reports node, edge, and DAG analysis.",
    ],
  },
  {
    title: "CRM Pro",
    description:
      "A full-stack CRM for customer and lead workflows, with a React dashboard and MongoDB-backed API.",
    tags: ["React", "Express", "MongoDB", "Recharts"],
    theme: "crm",
    preview: ["CRM dashboard", "Customers", "Reports"],
    github: "https://github.com/ARYAN-CHOUBEY09/CRM-PRO-",
    highlights: [
      "Built responsive dashboard views and reusable React interfaces.",
      "Connected customer and lead workflows to Express services and MongoDB.",
    ],
  },
  {
    title: "AI-COLLAB",
    description:
      "A full-stack collaboration workspace with AI-assisted features and real-time communication.",
    tags: ["React", "Node.js", "Express", "MongoDB", "Socket.IO", "JWT"],
    theme: "collab",
    preview: ["Workspace", "AI assistant", "Team chat"],
    github: "https://github.com/ARYAN-CHOUBEY09/MERN-PROJECT/tree/main/AI-COLLAB",
    highlights: [
      "Created a shared workspace for AI-assisted collaboration and chat.",
      "Implemented user authentication and real-time updates with Socket.IO.",
      "Structured the product with separate frontend and backend applications.",
    ],
  },
];

export const navItems = [
  ["Home", "home"],
  ["About", "about"],
  ["Skills", "skills"],
  ["Projects", "projects"],
  ["Experience", "experience"],
  ["Services", "services"],
  ["Contact", "contact"],
];
