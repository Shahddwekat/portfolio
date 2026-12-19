// ============================================================
// ALL THE TEXT ON YOUR PORTFOLIO LIVES IN THIS FILE.
// Change words here, save, and the page updates.
// ============================================================

export const me = {
  logo: "shahd.dwekat",
  name: ["Shahd", "Dwekat"], // shown on two lines
  status: "Open to AI/ML and backend internships",
  role: "Computer engineering student building AI that answers real questions.",
  intro:
    "I'm a fifth-year computer engineering student at An-Najah National University in Palestine, passionate about AI and machine learning. I enjoy making projects that answer questions, from football tactics to knee rehab.",
  email: "shahddwekat525@gmail.com",
  github: "https://github.com/Shahddwekat",
  linkedin: "https://linkedin.com/in/shahd-dwekat",
  place: "Nablus, Palestine",
  contactTitle: "Looking for an AI/ML or backend intern?",
  contactLine: "I'd like to hear from you.",
};

// The four numbers under the top section
export const stats = [
  { value: "0.55 F1", label: "PaliGo vs 0.20 baseline" },
  { value: "12", label: "Projects on GitHub & live" },
  { value: "86%", label: "Test coverage, scheduling app" },
  { value: "2027", label: "Expected graduation" },
];

// The filter buttons above your projects. "All" is added automatically.
export const categories = ["AI", "Web", "Hardware", "Software"] as const;
export type Category = (typeof categories)[number];

export type Project = {
  id: string;
  title: string;
  label: string; // the small green tag at the top of the card
  meta?: string; // the small grey note on the right of it
  text: string[]; // first paragraph is larger, the rest are grey
  tags: string[];
  code?: string; // GitHub link, shows "View code"
  live?: string; // live site
  liveLabel?: string; // words for the live link
  cats: Category[]; // which filter buttons show this project
};

// The six big cards
export const projects: Project[] = [
  {
    id: "paligo",
    title: "PaliGo: who has the ball?",
    label: "AI · Sports analytics",
    meta: "More than a Hack 2027",
    cats: ["AI"],
    text: [
      "Works out which team has the ball in every frame of a football match, even in the 41% of frames where tracking loses the ball.",
      "On five unseen test matches it scored 0.55 F1, against 0.20 for the organisers' baseline. Built in a team of four.",
    ],
    tags: ["Python", "NumPy", "Pandas", "Hidden Markov model"],
    code: "https://github.com/Shahddwekat/PaliGo-mtah2027",
  },
  {
    id: "injury-risk",
    title: "Premier League injury risk analyzer",
    label: "AI · Web app",
    meta: "Live",
    cats: ["AI", "Web"],
    text: [
      "Pick any of the 20 Premier League teams and see the three players most at risk of injury.",
      "Weighs minutes, age, position, form, xG and upcoming fixtures, then gives a squad fitness score, a low-risk starting XI and Fantasy advice.",
    ],
    tags: ["React", "Tailwind CSS", "Groq (Llama 3.3 70B)", "FPL API", "Vercel"],
    code: "https://github.com/Shahddwekat/Premier-League-Injury-Risk-Analyzer",
    live: "https://premier-league-injury-risk-analyzer.vercel.app/",
    liveLabel: "Open app",
  },
  {
    id: "lira",
    title: "Lira: ACL rehabilitation station",
    label: "Hardware · Graduation project",
    meta: "In progress",
    cats: ["Hardware", "Web"],
    text: [
      "A sports rehabilitation station that helps athletes return to play after an ACL knee injury.",
      "A motor assists the knee through its exercises while sensors measure the movement. A web platform compares the injured leg with the healthy one to track recovery.",
    ],
    tags: ["Arduino", "ESP32", "C++", "Web"],
    code: "https://github.com/Shahddwekat/LIRA-Mobile-App",
  },
  {
    id: "qaryati",
    title: "Qaryati: an API for Palestinian villages",
    label: "Backend · API",
    meta: "Team of four",
    cats: ["Web", "Software"],
    text: [
      "Sourced, verified information about Palestinian villages, from their geography to their population and heritage.",
      "I built the villages and geography modules and the base everyone works on: database, Docker, CI and load tests.",
    ],
    tags: ["NestJS", "TypeScript", "MySQL", "Prisma", "Docker"],
    code: "https://github.com/Shahddwekat/qaryati-api",
  },
  {
    id: "world-cup",
    title: "World Cup Storyteller",
    label: "AI · Web app",
    meta: "Live",
    cats: ["AI", "Web"],
    text: [
      "Tells the story of each 2026 World Cup match in under a minute: the stadium, the rivalry and the players to watch.",
      "Made for casual fans, with the full schedule, standings, knockout bracket, top scorers and AI previews of group matches.",
    ],
    tags: ["React", "Vite", "Tailwind CSS", "Groq"],
    code: "https://github.com/Shahddwekat/world-cup-storyteller",
    live: "https://world-cup-storyteller.vercel.app/",
    liveLabel: "Open app",
  },
  {
    id: "mothers-school",
    title: "Mothers School Society website",
    label: "Web · Client work",
    meta: "Live",
    cats: ["Web"],
    text: [
      "The website of a Palestinian women's organisation that has worked near Nablus since 1999.",
      "Built the whole front end on WordPress for desktop and mobile, and fixed vulnerabilities in authentication, user access and data handling.",
    ],
    tags: ["HTML", "CSS", "JavaScript", "WordPress"],
    live: "https://msspal.org",
    liveLabel: "Visit website",
  },
  {
    id: "paliroots",
    title: "Paliroots: Palestinian heritage store",
    label: "Web · Full stack",
    meta: "Course project",
    cats: ["Web", "Software"],
    text: [
      "An online store for Palestinian heritage products, recreating the real Paliroots brand, with collections, a slide-out cart, a wishlist and a full checkout.",
      "Customers sign up with email verification, and admins manage products, stock and orders from their own dashboard. My first web project, built for a Web Programming course.",
    ],
    tags: ["PHP", "MySQL", "HTML", "CSS", "JavaScript"],
    code: "https://github.com/Shahddwekat/Paliroots-store",
  },
];

// The list under the cards
export const moreProjects: Project[] = [
  {
    id: "ghost-defender",
    title: "Ghost Defender",
    label: "AI",
    cats: ["AI"],
    text: ["Shows where a defender should have been standing, testing nearby positions and picking the one that lowers the threat most."],
    tags: ["Python", "pitch control", "Jupyter"],
    code: "https://github.com/Shahddwekat/ghost-defender",
  },
  {
    id: "appointments",
    title: "Appointment scheduling system",
    label: "Software",
    cats: ["Software"],
    text: ["Desktop app for booking seven appointment types, with email notifications and an AI summary. 78 unit tests, 86% coverage."],
    tags: ["Java", "Swing", "JUnit", "Mockito", "Maven"],
    code: "https://github.com/appoitmentNajah2026/software-project",
  },
  {
    id: "breast-cancer",
    title: "Breast cancer classification",
    label: "AI",
    cats: ["AI"],
    text: ["Compares logistic regression, a decision tree and an SVM on 569 samples, with and without PCA, using 5-fold cross-validation."],
    tags: ["Python", "scikit-learn", "Pandas"],
    code: "https://github.com/Shahddwekat/breast-cancer-pca-dmml",
  },
  {
    id: "maillite",
    title: "MailLite",
    label: "Software",
    cats: ["Software"],
    text: ["An email-style system built from scratch on TCP and UDP sockets, with live online status, search and an archive."],
    tags: ["Java", "TCP", "UDP", "Swing"],
    code: "https://github.com/Shahddwekat/NetworksPro",
  },
  {
    id: "graph-coloring",
    title: "Graph coloring",
    label: "Software",
    cats: ["Software"],
    text: ["Colors a graph so no two connected points match, using simulated annealing. Draw your own graph and watch it solve."],
    tags: ["Python", "Tkinter", "matplotlib"],
    code: "https://github.com/Shahddwekat/graph-coloring-sa",
  },
];

export type Entry = { title: string; where?: string; text?: string; date?: string };

export const experience: Entry[] = [
  {
    title: "Front-end developer",
    where: "Mothers School Society, Nablus",
    date: "September to October 2026",
    text: "Built every page of the society's website with HTML, CSS and JavaScript on WordPress, for desktop and mobile, then reviewed its security and fixed the vulnerabilities I found.",
  },
  {
    title: "Web and Flutter development trainee",
    where: "Tap",
    // date: "Month Year to Month Year",   <- add your dates here
    text: "Trained in web development and in building mobile apps with Flutter.",
  },
];

// The first one is shown in the dark box
export const education: Entry[] = [
  { title: "B.Sc. in Computer Engineering", where: "An-Najah National University, Nablus", date: "Expected graduation 2027" },
  { title: "AI Programming with Python Nanodegree", where: "Udacity", date: "Aug 2025 – Jan 2026" },
  { title: "Node.js and Deno.js", where: "Udemy", date: "Feb – Mar 2026" },
  { title: "Problem Solving Training", where: "Prime Academy", date: "Jul – Sep 2024" },
];

export const skills: Entry[] = [
  { title: "AI and data", text: "Machine learning, hidden Markov models, classification, LLM integration, prompt engineering, NumPy, Pandas" },
  { title: "Programming", text: "Python, JavaScript, TypeScript, Java, C++, SQL" },
  { title: "Web and mobile", text: "HTML, CSS, Node.js, NestJS, React, Vite, Tailwind CSS, Flutter, WordPress, REST APIs, JWT, Swagger" },
  { title: "Databases and tools", text: "MySQL, Prisma ORM, Git, GitHub, Docker, CI/CD, Vercel, k6, Jest, Arduino, ESP32" },
  { title: "Languages", text: "Arabic (native), English (professional working proficiency), Spanish (beginner)" },
  { title: "Working style", text: "Creative problem-solving, teamwork, public speaking, working under tight deadlines" },
];
