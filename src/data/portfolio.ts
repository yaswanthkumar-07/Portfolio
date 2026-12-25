/* ==========================================================================
   YK / ORBIT — Verified Single Source of Truth
   Strict accuracy policy: zero fabricated roles, metrics, dates, or cert IDs.
   ========================================================================== */

export interface OrbitDestination {
  index: number;
  code: string;
  label: string;
  path: string;
  title: string;
  metaDescription: string;
  shortDesc: string;
  angleDeg: number;
}

export const SITE_URL = 'https://yaswanthkumar.xyz';

export const IDENTITY = {
  fullName: 'Kolla Yaswanth Kumar',
  displayName: 'Yaswanth Kumar Kolla',
  shortId: 'YK',
  projectTitle: 'YK / ORBIT',
  domain: SITE_URL,
  location: 'Visakhapatnam, Andhra Pradesh, India',
  airportCode: 'VTZ',
  headline: 'Software Developer | Backend Development & Cloud Computing | Full Stack',
  status: 'Open to entry-level software development opportunities',
  email: 'kyaswanth865@gmail.com',
  github: 'https://github.com/yaswanthkumar-07',
  linkedin: 'https://linkedin.com/in/yaswanth-kumar-kolla',
  education: {
    degree: 'B.Sc. Computer Science',
    minor: 'Cloud Computing',
    institution: 'Aditya Degree College',
    affiliation: 'Affiliated with Andhra University',
    period: '2024–2027',
    cgpa: '8.01',
    graduationYear: '2027',
  },
  roles: [
    'Backend Developer',
    'Frontend Developer',
    'Full Stack Developer',
    'Cloud Computing Enthusiast',
    'AI/ML Enthusiast',
    'Software Developer',
    'Creative Technologist',
  ],
  interests: [
    'Backend Development',
    'Frontend Development',
    'Full-Stack Engineering',
    'Cloud Computing',
    'Artificial Intelligence',
    'Machine Learning',
    'Creative Web Engineering',
    'Software Architecture',
  ],
  stats: [
    { value: '8.01', label: 'CGPA', sub: 'B.Sc. CS · Cloud Minor' },
    { value: '20+', label: 'Credentials', sub: 'Verified Learning Portfolio' },
    { value: '2027', label: 'Graduation', sub: 'Andhra University' },
  ],
  bio: 'Ambitious emerging software developer pursuing a B.Sc. in Computer Science with a minor in Cloud Computing at Aditya Degree College (Andhra University). Drawn to reliable backend architecture, modern full-stack engineering, cloud platforms, and disciplined visual craftsmanship on the web.',
  careerAmbition:
    'Seeking entry-level software development opportunities where I can contribute to backend systems, full-stack web products, and cloud-ready applications while learning from strong engineering teams.',
};

export const ORBIT_DESTINATIONS: OrbitDestination[] = [
  {
    index: 0,
    code: '01',
    label: 'INIT',
    path: '/',
    title: 'Yaswanth Kumar Kolla — Software Developer | YK / ORBIT',
    metaDescription:
      'YK / ORBIT — Portfolio of Yaswanth Kumar Kolla (Kolla Yaswanth Kumar), emerging Software Developer focused on Backend Development, Cloud Computing, and Full Stack Engineering.',
    shortDesc: 'Arrival & Identity',
    angleDeg: 0,
  },
  {
    index: 1,
    code: '02',
    label: 'SPECS',
    path: '/about',
    title: 'SPECS — About Yaswanth Kumar Kolla | YK / ORBIT',
    metaDescription:
      'Identity dossier, B.Sc. Computer Science education with Cloud Computing minor, technical interests, and interactive developer ID card for Yaswanth Kumar Kolla.',
    shortDesc: 'Personal Dossier',
    angleDeg: 36,
  },
  {
    index: 2,
    code: '03',
    label: 'STINTS',
    path: '/experience',
    title: 'STINTS — Experience & Internships | Yaswanth Kumar Kolla',
    metaDescription:
      'Internship experience at Adhoc Networking Technologies (MERN stack team lead and ongoing Python & AI/ML internship) plus campus leadership.',
    shortDesc: 'Internships & Leadership',
    angleDeg: 72,
  },
  {
    index: 3,
    code: '04',
    label: 'JARVIS',
    path: '/jarvis',
    title: 'JARVIS — Portfolio Intelligence Assistant | YK / ORBIT',
    metaDescription:
      'Interactive local knowledge assistant for exploring Yaswanth Kumar Kolla’s projects, skills, education, internships, and recruiter contact options.',
    shortDesc: 'Local Intelligence',
    angleDeg: 108,
  },
  {
    index: 4,
    code: '05',
    label: 'BUILDS',
    path: '/projects',
    title: 'BUILDS — Projects & Architecture | Yaswanth Kumar Kolla',
    metaDescription:
      'Flagship builds including Presentia, Satya Setu, ResumeShastra, MediaVault, Trendora, StickySpace, and Synapse with interactive architecture X-Ray diagrams.',
    shortDesc: 'Project Universe',
    angleDeg: 144,
  },
  {
    index: 5,
    code: '06',
    label: 'SOURCE',
    path: '/source',
    title: 'SOURCE — Code Repositories | Yaswanth Kumar Kolla',
    metaDescription:
      'Interactive repository exhibition indexing Yaswanth Kumar Kolla’s open GitHub projects, architecture layers, and technology classifications.',
    shortDesc: 'Repository Index',
    angleDeg: 180,
  },
  {
    index: 6,
    code: '07',
    label: 'SPRINTS',
    path: '/achievements',
    title: 'SPRINTS — Achievements & Hackathons | Yaswanth Kumar Kolla',
    metaDescription:
      'Verified achievements including First Prize for Trendora at ADHOC ADITYA IDEASTORM hackathon, campus representation, and technical leadership.',
    shortDesc: 'Awards & Honors',
    angleDeg: 216,
  },
  {
    index: 7,
    code: '08',
    label: 'STACK',
    path: '/skills',
    title: 'STACK — Skills & Technologies | Yaswanth Kumar Kolla',
    metaDescription:
      'Interactive technology constellation covering C, Python, Java, JavaScript, TypeScript, React, Vue, Node.js, Spring Boot, MongoDB, MySQL, AWS, and Firebase.',
    shortDesc: 'Technology System',
    angleDeg: 252,
  },
  {
    index: 8,
    code: '09',
    label: 'CERTS',
    path: '/certifications',
    title: 'CERTS — Credential Vault | Yaswanth Kumar Kolla',
    metaDescription:
      'Consolidated learning credentials spanning Google, AWS, Cisco, Red Hat, Coursera, Infosys Springboard, and TCS iON.',
    shortDesc: 'Credential Vault',
    angleDeg: 288,
  },
  {
    index: 9,
    code: '10',
    label: 'PING',
    path: '/contact',
    title: 'PING — Contact & Boarding Pass | Yaswanth Kumar Kolla',
    metaDescription:
      'Interactive VTZ to YOU digital boarding pass to reach Yaswanth Kumar Kolla for entry-level software developer opportunities.',
    shortDesc: 'Contact Dispatch',
    angleDeg: 324,
  },
];

export interface ArchNode {
  id: string;
  label: string;
  sub: string;
  layer: 'client' | 'api' | 'auth' | 'service' | 'data' | 'cloud';
  x: number; // in 0..680 SVG viewBox
  y: number; // in 0..250 SVG viewBox
}

export interface ArchEdge {
  from: string;
  to: string;
  label?: string;
}

export interface ProjectItem {
  slug: string;
  index: string;
  name: string;
  subtitle: string;
  category: 'Full Stack' | 'Backend' | 'Frontend' | 'Hackathon';
  status: string;
  disclaimer?: string;
  problem: string;
  solution: string;
  overview: string;
  contribution: string;
  features: string[];
  challenges: string[];
  tech: string[];
  github: string;
  liveUrl?: string;
  award?: string;
  architecture: {
    summary: string;
    nodes: ArchNode[];
    edges: ArchEdge[];
  };
}

export const FLAGSHIP_PROJECTS: ProjectItem[] = [
  {
    slug: 'presentia',
    index: '01',
    name: 'Presentia',
    subtitle: 'Smart Attendance Management System',
    category: 'Full Stack',
    status: 'Deployed Full-Stack Application',
    disclaimer:
      'Planned enhancements such as facial recognition or future biometric auth extensions are not presented here as completed functionality.',
    problem:
      'Manual paper attendance tracking across college sections creates tallying errors, consumes lecture time, and gives students and faculty slow visibility into cumulative records.',
    solution:
      'A centralized MERN-based attendance platform separating student, faculty, and administrative workflows, powered by live QR-based attendance sessions and analytics dashboards.',
    overview:
      'Presentia brings structured session creation, QR-based check-ins, and aggregated attendance reporting into a single TypeScript-first web platform backed by MongoDB Atlas.',
    contribution:
      'Designed and implemented the full-stack application architecture, role-based UI modules, Express REST APIs, Mongoose schemas, and Recharts analytics views.',
    features: [
      'Dedicated student, faculty, and administrative modules',
      'QR-based attendance session workflows',
      'Centralized attendance records and reporting',
      'Interactive analytics visualizations with Recharts',
    ],
    challenges: [
      'Coordinating clean state across multi-role views using TanStack Router',
      'Structuring attendance record schemas in Mongoose for reliable aggregation',
      'Balancing real-time session clarity with responsive mobile ergonomics',
    ],
    tech: [
      'React',
      'TypeScript',
      'TanStack Router',
      'Tailwind CSS',
      'Axios',
      'Recharts',
      'Node.js',
      'Express',
      'MongoDB',
      'Cloudflare Pages',
    ],
    github: 'https://github.com/yaswanthkumar-07/attendance-management-system',
    liveUrl: 'https://attendance-management-system-u4p.pages.dev',
    architecture: {
      summary: 'Role-segmented React + TypeScript client communicating via Axios to an Express REST API and MongoDB Atlas.',
      nodes: [
        { id: 'ui', label: 'React + TS', sub: 'TanStack Router · Recharts', layer: 'client', x: 70, y: 125 },
        { id: 'api', label: 'Axios Client', sub: 'Typed HTTP Layer', layer: 'api', x: 245, y: 125 },
        { id: 'srv', label: 'Node + Express', sub: 'QR Session & Role APIs', layer: 'service', x: 420, y: 125 },
        { id: 'db', label: 'MongoDB Atlas', sub: 'Mongoose Schemas', layer: 'data', x: 595, y: 125 },
        { id: 'edge', label: 'Cloudflare Pages', sub: 'Frontend Hosting', layer: 'cloud', x: 70, y: 40 },
      ],
      edges: [
        { from: 'edge', to: 'ui' },
        { from: 'ui', to: 'api', label: 'REST' },
        { from: 'api', to: 'srv', label: 'JSON' },
        { from: 'srv', to: 'db', label: 'ODM' },
      ],
    },
  },
  {
    slug: 'satya-setu',
    index: '02',
    name: 'Satya Setu',
    subtitle: 'Civic Transparency & Responsible Reporting Prototype',
    category: 'Full Stack',
    status: 'Educational Prototype · Deployed',
    disclaimer:
      'Satya Setu is an educational prototype developed under the ICT Academy and Google CSR Digital Empowerment and Smart Living Skills initiative. It is NOT an official government complaint portal.',
    problem:
      'Students and citizens often lack an approachable educational reference explaining how anti-corruption awareness, civic accountability, and responsible reporting workflows operate.',
    solution:
      'Built an accessible educational prototype illustrating structured awareness resources, reporting concepts, and civic transparency flows in a clean web interface.',
    overview:
      'Created as part of the ICT Academy & Google CSR Digital Empowerment and Smart Living Skills initiative to bridge digital literacy with responsible civic awareness.',
    contribution:
      'Architected the React/Vite interface, Tailwind styling, backend API integration concepts, and authentication exploration aligned with initiative objectives.',
    features: [
      'Civic transparency and anti-corruption educational content',
      'Responsible reporting workflow prototype',
      'Clear non-government prototype disclaimer throughout the UX',
      'Responsive React + Vite + Tailwind CSS interface',
    ],
    challenges: [
      'Communicating sensitive civic topics responsibly and unambiguously',
      'Maintaining strict clarity that the prototype is educational rather than official',
    ],
    tech: ['React', 'Vite', 'Tailwind CSS', 'Node.js', 'Express', 'MongoDB', 'Firebase', 'Cloudflare Pages'],
    github: 'https://github.com/yaswanthkumar-07/satya-setu',
    liveUrl: 'https://satya-setu.pages.dev',
    architecture: {
      summary: 'React + Vite prototype paired with Express/MongoDB backend architecture and Firebase Authentication (per repo scope).',
      nodes: [
        { id: 'ui', label: 'React + Vite', sub: 'Tailwind CSS UI', layer: 'client', x: 80, y: 125 },
        { id: 'auth', label: 'Firebase Auth', sub: 'Identity Prototype', layer: 'auth', x: 260, y: 52 },
        { id: 'srv', label: 'Express API', sub: 'Node.js Service', layer: 'service', x: 340, y: 165 },
        { id: 'db', label: 'MongoDB', sub: 'Prototype Records', layer: 'data', x: 560, y: 165 },
      ],
      edges: [
        { from: 'ui', to: 'auth', label: 'Auth' },
        { from: 'ui', to: 'srv', label: 'HTTP' },
        { from: 'srv', to: 'db', label: 'Store' },
      ],
    },
  },
  {
    slug: 'resume-shastra',
    index: '03',
    name: 'ResumeShastra',
    subtitle: 'AI-Assisted Resume Building Concept',
    category: 'Full Stack',
    status: 'Active Concept · Deployed Frontend',
    disclaimer:
      'Represents implemented Vue/Spring Boot architecture and core resume-building flows; incomplete AI automation features are not claimed as operational.',
    problem:
      'Students and entry-level candidates frequently struggle to structure clear, ATS-friendly resumes without wrestling with brittle document editors.',
    solution:
      'A Vue + Spring Boot full-stack concept separating structured candidate data management (JPA/Hibernate + MySQL) from a responsive editing client.',
    overview:
      'Explores combining a Java Spring Boot backend with a lightweight Vue 3 frontend to model structured resume sections for emerging developers.',
    contribution:
      'Built the Vue + Vite client integration with Axios and modeled the Maven, Spring Boot, JPA/Hibernate, and MySQL persistence foundation.',
    features: [
      'Structured Vue + Vite resume-building workspace',
      'REST integration layer built with Axios',
      'Java Spring Boot backend with Maven build setup',
      'Relational persistence using JPA, Hibernate, and MySQL',
    ],
    challenges: [
      'Designing clean DTO boundaries between Vue reactive forms and Java entities',
      'Coordinating relational MySQL schema evolution with Hibernate',
    ],
    tech: ['Vue', 'Vite', 'Axios', 'Java', 'Spring Boot', 'Maven', 'MySQL', 'Cloudflare Pages'],
    github: 'https://github.com/yaswanthkumar-07/resume-shastra',
    liveUrl: 'https://resumeshastra.pages.dev',
    architecture: {
      summary: 'Vue frontend communicating over REST/Axios with a layered Java Spring Boot + JPA/Hibernate + MySQL backend.',
      nodes: [
        { id: 'vue', label: 'Vue + Vite', sub: 'Axios HTTP Client', layer: 'client', x: 75, y: 125 },
        { id: 'api', label: 'Spring Boot', sub: 'REST Controllers', layer: 'api', x: 260, y: 125 },
        { id: 'orm', label: 'JPA / Hibernate', sub: 'Maven Build Layer', layer: 'service', x: 440, y: 125 },
        { id: 'sql', label: 'MySQL', sub: 'Relational Schema', layer: 'data', x: 605, y: 125 },
      ],
      edges: [
        { from: 'vue', to: 'api', label: 'Axios' },
        { from: 'api', to: 'orm', label: 'Entity' },
        { from: 'orm', to: 'sql', label: 'JDBC' },
      ],
    },
  },
  {
    slug: 'media-vault',
    index: '04',
    name: 'MediaVault',
    subtitle: 'Personal Entertainment Management Platform',
    category: 'Full Stack',
    status: 'Deployed Application',
    problem:
      'Watchlists and personal favorites across movies, TV series, anime, and music get scattered across disconnected streaming services and notes.',
    solution:
      'A unified personal vault integrating TMDB metadata discovery, Firebase Authentication, smooth Framer Motion transitions, and persistent MongoDB Atlas libraries.',
    overview:
      'MediaVault consolidates entertainment tracking into a cohesive, authenticated web app hosted on Firebase.',
    contribution:
      'Implemented the React/Vite UI with Framer Motion, Firebase Auth integration, TMDB API consumption, and the Node.js/Express/MongoDB backend.',
    features: [
      'Unified tracking across movies, TV series, anime, and music',
      'Metadata discovery powered by the TMDB API',
      'Firebase Authentication for personal vaults',
      'Choreographed motion built with Framer Motion',
    ],
    challenges: [
      'Normalizing external TMDB API responses with user-saved MongoDB records',
      'Keeping Firebase auth tokens synchronized cleanly with Express routes',
    ],
    tech: ['React', 'Vite', 'Tailwind CSS', 'Framer Motion', 'Node.js', 'Express', 'MongoDB', 'Firebase'],
    github: 'https://github.com/yaswanthkumar-07/media-vault',
    liveUrl: 'https://themediavault.web.app',
    architecture: {
      summary: 'React client authenticated via Firebase Auth, pulling catalog metadata from TMDB and persisting libraries in MongoDB Atlas.',
      nodes: [
        { id: 'ui', label: 'React + Vite', sub: 'Tailwind · Motion', layer: 'client', x: 75, y: 125 },
        { id: 'auth', label: 'Firebase Auth', sub: 'Hosting & Auth', layer: 'auth', x: 265, y: 46 },
        { id: 'tmdb', label: 'TMDB API', sub: 'External Metadata', layer: 'cloud', x: 265, y: 204 },
        { id: 'srv', label: 'Node + Express', sub: 'Library REST API', layer: 'service', x: 435, y: 125 },
        { id: 'db', label: 'MongoDB Atlas', sub: 'User Vaults', layer: 'data', x: 600, y: 125 },
      ],
      edges: [
        { from: 'ui', to: 'auth', label: 'Verify' },
        { from: 'ui', to: 'tmdb', label: 'Fetch' },
        { from: 'ui', to: 'srv', label: 'REST' },
        { from: 'srv', to: 'db', label: 'ODM' },
      ],
    },
  },
  {
    slug: 'trendora',
    index: '05',
    name: 'Trendora',
    subtitle: 'Digital Fashion Storefront · 1st Prize Hackathon Build',
    category: 'Hackathon',
    status: '1st Prize Winner — ADHOC ADITYA IDEASTORM',
    award: '1st Prize · ADHOC ADITYA IDEASTORM',
    problem:
      'Small digital fashion concepts need a crisp, zero-dependency storefront demonstrating real checkout mechanics—cart totals, GST calculations, order IDs, and downloadable invoices.',
    solution:
      'Rapidly engineered a clean vanilla HTML, CSS, and JavaScript storefront under hackathon pressure, featuring accurate GST math, deterministic order identifiers, and instant PDF invoice generation.',
    overview:
      'Winner of First Prize at the ADHOC ADITYA IDEASTORM hackathon as a team project built with fundamentals-first web craftsmanship.',
    contribution:
      'Collaborated as part of the winning team to deliver the interactive cart flow, GST pricing logic, order tracking ID generation, and PDF invoice export.',
    features: [
      'Interactive shopping cart state management',
      'Automated GST tax computation',
      'Unique order identifier generation',
      'Client-side PDF invoice generation',
    ],
    challenges: [
      'Shipping a polished end-to-end checkout and invoice flow within hackathon time constraints',
      'Ensuring GST calculations and invoice formatting remained crystal clear',
    ],
    tech: ['HTML', 'CSS', 'JavaScript'],
    github: 'https://github.com/yaswanthkumar-07/Trendora',
    architecture: {
      summary: 'Zero-build storefront executing catalog browsing, cart state, GST math, order IDs, and PDF export directly in the browser.',
      nodes: [
        { id: 'cat', label: 'Storefront UI', sub: 'HTML · CSS Grid', layer: 'client', x: 95, y: 125 },
        { id: 'cart', label: 'Cart & GST Engine', sub: 'Vanilla JavaScript', layer: 'service', x: 340, y: 125 },
        { id: 'inv', label: 'PDF Invoice', sub: 'Order ID + Export', layer: 'data', x: 585, y: 125 },
      ],
      edges: [
        { from: 'cat', to: 'cart', label: 'Events' },
        { from: 'cart', to: 'inv', label: 'Compute' },
      ],
    },
  },
  {
    slug: 'stickyspace',
    index: '06',
    name: 'StickySpace',
    subtitle: 'Personal Notes & Organization Application',
    category: 'Frontend',
    status: 'Deployed Application',
    problem:
      'Quick thoughts and reminders need an instant, zero-friction scratchpad without account sign-ups or backend latency.',
    solution:
      'A focused React application persisting notes locally in browser LocalStorage for instant load times and offline-ready simplicity.',
    overview:
      'Lightweight personal workspace built to sharpen React component state modeling and persistent client-side storage patterns.',
    contribution:
      'Designed and implemented the complete React frontend, CSS styling, and LocalStorage persistence layer.',
    features: [
      'Instant note creation and organization',
      'Zero-latency LocalStorage persistence',
      'No account required to capture ideas',
      'Deployed cleanly on Cloudflare Pages',
    ],
    challenges: [
      'Keeping LocalStorage serialization resilient against empty or malformed browser states',
      'Maintaining clean spatial clarity as note count grows',
    ],
    tech: ['React', 'CSS', 'Cloudflare Pages'],
    github: 'https://github.com/yaswanthkumar-07/StickySpace',
    liveUrl: 'https://stickyspace.pages.dev',
    architecture: {
      summary: 'Pure client-side React workspace synchronizing directly with browser LocalStorage.',
      nodes: [
        { id: 'edge', label: 'Cloudflare Pages', sub: 'Static Delivery', layer: 'cloud', x: 100, y: 125 },
        { id: 'react', label: 'React App', sub: 'Notes UI & State', layer: 'client', x: 340, y: 125 },
        { id: 'ls', label: 'LocalStorage', sub: 'JSON Persistence', layer: 'data', x: 580, y: 125 },
      ],
      edges: [
        { from: 'edge', to: 'react', label: 'Load' },
        { from: 'react', to: 'ls', label: 'Sync' },
      ],
    },
  },
  {
    slug: 'synapse',
    index: '07',
    name: 'Synapse',
    subtitle: 'Knowledge Graph Backend API',
    category: 'Backend',
    status: 'Backend Repository',
    problem:
      'Linear notes struggle to represent interconnected concepts; applications need a structured API to model nodes and typed relationships.',
    solution:
      'A dedicated REST API backend built with Node.js, Express, MongoDB, and Mongoose for managing knowledge nodes, edges, and structured graph data.',
    overview:
      'Focused backend engineering exercise demonstrating clean schema modeling, RESTful endpoints, and relationship querying in MongoDB.',
    contribution:
      'Architected and built the Express REST API routes, Mongoose node/relationship schemas, and modular backend structure.',
    features: [
      'Node creation and structured metadata management',
      'Relationship modeling between connected nodes',
      'Modular Express + Mongoose REST architecture',
      'Designed as a clean backend foundation for graph clients',
    ],
    challenges: [
      'Preventing orphaned edge references when nodes are modified or deleted',
      'Designing intuitive REST route semantics for directed relationships',
    ],
    tech: ['Node.js', 'Express', 'MongoDB', 'REST APIs'],
    github: 'https://github.com/yaswanthkumar-07/synapse-backend',
    architecture: {
      summary: 'Headless REST API modeling interconnected knowledge nodes and relationships over MongoDB via Mongoose.',
      nodes: [
        { id: 'req', label: 'API Consumer', sub: 'HTTP / REST Client', layer: 'client', x: 85, y: 125 },
        { id: 'exp', label: 'Express Router', sub: 'Nodes & Edges API', layer: 'api', x: 270, y: 125 },
        { id: 'odm', label: 'Mongoose Layer', sub: 'Schema Validation', layer: 'service', x: 455, y: 125 },
        { id: 'db', label: 'MongoDB', sub: 'Graph Documents', layer: 'data', x: 615, y: 125 },
      ],
      edges: [
        { from: 'req', to: 'exp', label: 'REST' },
        { from: 'exp', to: 'odm', label: 'Model' },
        { from: 'odm', to: 'db', label: 'Query' },
      ],
    },
  },
];

export const EXPLORATORY_PROJECTS = [
  {
    name: 'MirrorYou',
    status: 'Exploratory / Pending verification',
    note: 'Repository under review — public case-study metrics and deployment links withheld until verified.',
  },
  {
    name: 'Atmos',
    status: 'Exploratory / Pending verification',
    note: 'Listed transparently without fabricated features or unverified live URLs.',
  },
  {
    name: 'Cinema Format Explorer',
    status: 'Exploratory / Pending verification',
    note: 'Public summary awaiting final repository documentation.',
  },
  {
    name: 'AWS S3 Static Hosting',
    status: 'Cloud Lab / Exercise',
    note: 'Hands-on cloud hosting practice exploring AWS S3 static website delivery.',
  },
];

export interface ExperienceItem {
  id: string;
  index: string;
  role: string;
  organization: string;
  period: string;
  type: string;
  status: 'Completed' | 'Ongoing' | 'Campus';
  highlights: string[];
  note?: string;
}

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'adhoc-mern',
    index: '01',
    role: 'MERN Stack Intern & Project Team Lead',
    organization: 'Adhoc Networking Technologies',
    period: 'Short-Term · Approx. 45 Days',
    type: 'Internship',
    status: 'Completed',
    highlights: [
      'Completed intensive short-term MERN stack internship covering frontend, backend, and full-stack project workflows.',
      'Took responsibility as project team lead coordinating deliverables and module integration.',
      'Authored and submitted a comprehensive 132-page internship report documenting architecture and implementation.',
      'Developed practical software engineering discipline across REST APIs, database modeling, and UI delivery.',
    ],
  },
  {
    id: 'adhoc-aiml',
    index: '02',
    role: 'Python & AI/ML Intern',
    organization: 'Adhoc Networking Technologies',
    period: 'Long-Term · Ongoing',
    type: 'Internship',
    status: 'Ongoing',
    highlights: [
      'Currently building foundational fluency in Python programming and core AI/ML concepts.',
      'Exploring structured learning pathways toward applied machine learning engineering.',
    ],
    note: 'Future project assignments are anticipated as the internship progresses and are not yet claimed as completed deliverables.',
  },
  {
    id: 'campus-leadership',
    index: '03',
    role: 'Class Representative & Technical Team Lead',
    organization: 'Aditya Degree College · Andhra University',
    period: '2024–Present',
    type: 'Leadership',
    status: 'Campus',
    highlights: [
      'Served as Class Representative coordinating communication and academic activities.',
      'Led peer teams during technical project sprints and collaborative software development.',
      'Participated actively in hackathons including ADHOC ADITYA IDEASTORM (1st Prize team).',
    ],
  },
];

export interface AchievementItem {
  id: string;
  code: string;
  title: string;
  context: string;
  badge: string;
  detail: string;
  link?: { label: string; url: string };
}

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'ideastorm-first',
    code: '01',
    title: 'First Prize — Trendora',
    context: 'ADHOC ADITYA IDEASTORM Hackathon',
    badge: '1st Place · Team',
    detail:
      'Won First Prize with the Trendora team for building a digital fashion storefront featuring a working shopping cart, GST calculation, order identifier generation, and PDF invoice export.',
    link: { label: 'View Trendora Repository', url: 'https://github.com/yaswanthkumar-07/Trendora' },
  },
  {
    id: 'internship-lead',
    code: '02',
    title: 'Project Team Lead & 132-Page Report',
    context: 'Adhoc Networking Technologies · MERN Internship',
    badge: 'Leadership',
    detail:
      'Stepped up as project team lead during the ~45-day MERN stack internship and completed a structured 132-page technical internship report.',
  },
  {
    id: 'class-rep',
    code: '03',
    title: 'Class Representative',
    context: 'Aditya Degree College (Andhra University)',
    badge: 'Campus',
    detail:
      'Represented peers, facilitated faculty-student coordination, and helped organize collaborative academic and technical activities.',
  },
  {
    id: 'credentials-milestone',
    code: '04',
    title: '20+ Consolidated Learning Credentials',
    context: 'Google · AWS · Cisco · Red Hat · Coursera · Infosys · TCS iON',
    badge: 'Continuous Learning',
    detail:
      'Maintained a structured portfolio of more than 20 verified learning certificates across AI fundamentals, cloud computing, Python programming, and software development.',
  },
];

export type SkillCategory =
  | 'Programming'
  | 'Frontend'
  | 'Backend'
  | 'Databases'
  | 'Cloud'
  | 'Tools';

export interface SkillItem {
  name: string;
  category: SkillCategory;
  note: string;
  projects: string[]; // slugs
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  'Programming',
  'Frontend',
  'Backend',
  'Databases',
  'Cloud',
  'Tools',
];

export const SKILLS: SkillItem[] = [
  { name: 'C', category: 'Programming', note: 'Core procedural programming and computer science foundations.', projects: [] },
  { name: 'Python', category: 'Programming', note: 'Used in ongoing AI/ML internship, Cisco & Red Hat coursework.', projects: [] },
  { name: 'Java', category: 'Programming', note: 'Object-oriented programming and Spring Boot backend development.', projects: ['resume-shastra'] },
  { name: 'JavaScript', category: 'Programming', note: 'Full-stack scripting, DOM architecture, and async API flows.', projects: ['trendora', 'presentia', 'media-vault', 'synapse'] },
  { name: 'TypeScript', category: 'Programming', note: 'Typed React interfaces and safer frontend architecture.', projects: ['presentia'] },

  { name: 'HTML', category: 'Frontend', note: 'Semantic HTML5 markup and accessible document structure.', projects: ['trendora'] },
  { name: 'CSS', category: 'Frontend', note: 'Responsive layout systems, grid, custom properties, and motion.', projects: ['trendora', 'stickyspace'] },
  { name: 'React', category: 'Frontend', note: 'Component-driven UI engineering for full-stack apps.', projects: ['presentia', 'satya-setu', 'media-vault', 'stickyspace'] },
  { name: 'Vue', category: 'Frontend', note: 'Reactive frontend workspace used in ResumeShastra.', projects: ['resume-shastra'] },
  { name: 'Tailwind CSS', category: 'Frontend', note: 'Rapid utility-first styling paired with design tokens.', projects: ['presentia', 'satya-setu', 'media-vault'] },
  { name: 'Vite', category: 'Frontend', note: 'Modern bundler powering React and Vue projects.', projects: ['satya-setu', 'resume-shastra', 'media-vault'] },
  { name: 'TanStack Router', category: 'Frontend', note: 'Typed client routing powering Presentia modules.', projects: ['presentia'] },
  { name: 'Framer Motion', category: 'Frontend', note: 'UI choreography used in MediaVault.', projects: ['media-vault'] },

  { name: 'Node.js', category: 'Backend', note: 'JavaScript runtime powering Express APIs and services.', projects: ['presentia', 'satya-setu', 'media-vault', 'synapse'] },
  { name: 'Express', category: 'Backend', note: 'REST API routing, middleware, and service orchestration.', projects: ['presentia', 'satya-setu', 'media-vault', 'synapse'] },
  { name: 'Spring Boot', category: 'Backend', note: 'Java backend framework used with JPA/Hibernate in ResumeShastra.', projects: ['resume-shastra'] },
  { name: 'REST APIs', category: 'Backend', note: 'Structured HTTP endpoints and JSON data contracts.', projects: ['presentia', 'satya-setu', 'resume-shastra', 'media-vault', 'synapse'] },

  { name: 'MongoDB', category: 'Databases', note: 'Document database (MongoDB Atlas + Mongoose ODM).', projects: ['presentia', 'satya-setu', 'media-vault', 'synapse'] },
  { name: 'MySQL', category: 'Databases', note: 'Relational database backing ResumeShastra via Hibernate.', projects: ['resume-shastra'] },
  { name: 'SQL', category: 'Databases', note: 'Structured querying and relational schema concepts.', projects: ['resume-shastra'] },

  { name: 'AWS', category: 'Cloud', note: 'Minor coursework & S3 static hosting practice.', projects: [] },
  { name: 'Firebase', category: 'Cloud', note: 'Authentication and static hosting for web apps.', projects: ['media-vault', 'satya-setu'] },
  { name: 'Cloudflare Pages', category: 'Cloud', note: 'Edge deployment for React & Vue applications.', projects: ['presentia', 'satya-setu', 'resume-shastra', 'stickyspace'] },
  { name: 'Render', category: 'Cloud', note: 'Cloud service deployment platform for backend apps.', projects: [] },
  { name: 'Railway', category: 'Cloud', note: 'Container and API hosting workflow familiarity.', projects: [] },
  { name: 'Aiven', category: 'Cloud', note: 'Managed database hosting platform familiarity.', projects: [] },

  { name: 'Git', category: 'Tools', note: 'Version control, branching, and collaborative workflows.', projects: [] },
  { name: 'GitHub', category: 'Tools', note: 'Repository hosting, project documentation, and sharing.', projects: ['presentia', 'satya-setu', 'resume-shastra', 'media-vault', 'trendora', 'stickyspace', 'synapse'] },
  { name: 'Linux', category: 'Tools', note: 'Command-line navigation and development environment comfort.', projects: [] },
  { name: 'Postman', category: 'Tools', note: 'REST API testing and endpoint verification.', projects: ['synapse', 'presentia'] },
  { name: 'Maven', category: 'Tools', note: 'Java dependency and build lifecycle management.', projects: ['resume-shastra'] },
  { name: 'npm', category: 'Tools', note: 'Node.js package ecosystem and build scripting.', projects: ['presentia', 'media-vault', 'synapse'] },
  { name: 'VS Code', category: 'Tools', note: 'Primary development editor and debugging environment.', projects: [] },
];

export interface CredentialGroup {
  id: string;
  issuer: string;
  kind: 'Course Completion' | 'Foundational Track';
  focus: string;
  summary: string;
  highlights: string[];
}

export const CREDENTIAL_ISSUERS = [
  'All',
  'Google',
  'AWS',
  'Cisco',
  'Red Hat',
  'Coursera',
  'Infosys Springboard',
  'TCS iON',
] as const;

export const CREDENTIALS: CredentialGroup[] = [
  {
    id: 'google-ai',
    issuer: 'Google',
    kind: 'Course Completion',
    focus: 'AI Learning Credentials',
    summary: 'Structured learning credentials exploring foundational artificial intelligence and digital empowerment concepts.',
    highlights: ['Google AI learning coursework', 'ICT Academy & Google CSR initiative (Satya Setu context)'],
  },
  {
    id: 'aws-cloud',
    issuer: 'AWS',
    kind: 'Foundational Track',
    focus: 'AWS Cloud Support Associate Coursework',
    summary: 'Cloud computing fundamentals supporting the B.Sc. Computer Science minor in Cloud Computing.',
    highlights: ['AWS Cloud Support Associate coursework', 'Hands-on AWS S3 static hosting practice'],
  },
  {
    id: 'cisco-python',
    issuer: 'Cisco',
    kind: 'Course Completion',
    focus: 'Cisco Python Essentials',
    summary: 'Core Python programming syntax, control structures, and problem-solving fundamentals.',
    highlights: ['Cisco Python Essentials course track'],
  },
  {
    id: 'redhat-python',
    issuer: 'Red Hat',
    kind: 'Course Completion',
    focus: 'Red Hat Python Programming',
    summary: 'Practical Python development fundamentals from Red Hat’s academic learning catalog.',
    highlights: ['Red Hat Python Programming course completion'],
  },
  {
    id: 'coursera',
    issuer: 'Coursera',
    kind: 'Course Completion',
    focus: 'Programming & Cloud Coursework',
    summary: 'Online university and industry-backed coursework strengthening software engineering fundamentals.',
    highlights: ['Multi-platform software and cloud learning modules'],
  },
  {
    id: 'infosys',
    issuer: 'Infosys Springboard',
    kind: 'Course Completion',
    focus: 'Programming & Technical Foundations',
    summary: 'Self-paced software development and computing foundations completed through Infosys Springboard.',
    highlights: ['Technical programming & professional readiness modules'],
  },
  {
    id: 'tcs-ion',
    issuer: 'TCS iON',
    kind: 'Course Completion',
    focus: 'Professional Development',
    summary: 'Career readiness, communication, and foundational industry awareness learning modules.',
    highlights: ['Professional development & career skills coursework'],
  },
];

export const REPO_INDEX = FLAGSHIP_PROJECTS.map((p) => ({
  slug: p.slug,
  repoName: p.github.split('/').pop() ?? p.slug,
  displayName: p.name,
  category: p.category,
  primaryStack: p.tech.slice(0, 4),
  github: p.github,
  liveUrl: p.liveUrl,
  summary: p.subtitle,
  files: [
    'README.md',
    p.category === 'Backend' ? 'src/routes/' : 'src/components/',
    p.tech.includes('Spring Boot') ? 'pom.xml' : 'package.json',
    p.tech.includes('MongoDB') ? 'src/models/' : p.tech.includes('MySQL') ? 'src/main/java/' : 'src/assets/',
  ],
}));
