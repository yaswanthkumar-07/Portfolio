import {
  ACHIEVEMENTS,
  CREDENTIALS,
  EXPERIENCES,
  FLAGSHIP_PROJECTS,
  IDENTITY,
  SKILLS,
} from '../data/portfolio';

export interface JarvisReply {
  text: string;
  action?: {
    label: string;
    path: string;
  };
  secondaryAction?: {
    label: string;
    externalUrl?: string;
    path?: string;
  };
  intent: string;
}

export const JARVIS_SUGGESTIONS = [
  'Who is Yaswanth?',
  'What projects has he built?',
  'What technologies does he know?',
  'What is his educational background?',
  'What internships has he completed?',
  'Is he available for opportunities?',
  'How can recruiters contact him?',
  'Where are his GitHub repositories?',
];

export function queryJarvis(rawInput: string): JarvisReply {
  const q = rawInput.trim().toLowerCase();

  if (!q) {
    return {
      intent: 'empty',
      text: 'Specify a query about Yaswanth’s builds, stack, internships, education, or recruiter contact options.',
    };
  }

  // Specific project lookup first
  for (const project of FLAGSHIP_PROJECTS) {
    if (
      q.includes(project.slug.replace('-', ' ')) ||
      q.includes(project.name.toLowerCase())
    ) {
      const disclaimer = project.disclaimer ? ` Note: ${project.disclaimer}` : '';
      return {
        intent: `project:${project.slug}`,
        text: `${project.name} (${project.subtitle}) — ${project.overview} Core stack: ${project.tech.join(', ')}.${disclaimer}`,
        action: { label: `Open ${project.name} Case Study`, path: `/projects/${project.slug}` },
        secondaryAction: { label: 'GitHub Repo', externalUrl: project.github },
      };
    }
  }

  // Who / identity
  if (/(who|about|introduce|yaswanth|name|background|bio|vizag|visakhapatnam)/.test(q)) {
    return {
      intent: 'identity',
      text: `${IDENTITY.displayName} (legal: ${IDENTITY.fullName}) is an emerging software developer based in ${IDENTITY.location}. He focuses on ${IDENTITY.headline} and is currently pursuing a ${IDENTITY.education.degree} with a minor in ${IDENTITY.education.minor} at ${IDENTITY.education.institution} (${IDENTITY.education.affiliation}).`,
      action: { label: 'Open 02 SPECS Dossier', path: '/about' },
    };
  }

  // Education
  if (/(educat|college|degree|cgpa|gpa|university|graduat|study|minor)/.test(q)) {
    return {
      intent: 'education',
      text: `${IDENTITY.education.degree} (Minor: ${IDENTITY.education.minor}) at ${IDENTITY.education.institution}, ${IDENTITY.education.affiliation}. Period: ${IDENTITY.education.period}. Current CGPA: ${IDENTITY.education.cgpa}. Expected graduation: ${IDENTITY.education.graduationYear}.`,
      action: { label: 'View Education in SPECS', path: '/about' },
    };
  }

  // Internships / experience
  if (/(intern|experience|stint|adhoc|work|job|role|lead|report|132)/.test(q)) {
    return {
      intent: 'experience',
      text: `${EXPERIENCES[0].organization}: (1) Completed a ~45-day short-term MERN stack internship serving as project team lead and authoring a 132-page report. (2) Currently pursuing an ongoing long-term Python & AI/ML internship focused on foundational skills. He has also served as Class Representative at ${IDENTITY.education.institution}.`,
      action: { label: 'Inspect 03 STINTS Timeline', path: '/experience' },
    };
  }

  // Awards / achievements / hackathon
  if (/(award|prize|win|won|hackathon|trendora|ideastorm|achievement|sprint)/.test(q)) {
    return {
      intent: 'achievements',
      text: `Verified highlight: ${ACHIEVEMENTS[0].title} at ${ACHIEVEMENTS[0].context} — a team project featuring shopping cart logic, GST math, order IDs, and PDF invoices. Also includes internship project leadership (132-page report) and Class Representative service.`,
      action: { label: 'Open 07 SPRINTS', path: '/achievements' },
    };
  }

  // Contact / hire / availability
  if (/(contact|email|mail|reach|hire|recruit|opportunit|avail|linkedin|boarding|ping)/.test(q)) {
    return {
      intent: 'contact',
      text: `Status: ${IDENTITY.status}. Direct email: ${IDENTITY.email}. LinkedIn: linkedin.com/in/yaswanth-kumar-kolla. You can also launch the interactive VTZ → YOU digital boarding pass in 10 PING.`,
      action: { label: 'Open 10 PING Boarding Pass', path: '/contact' },
      secondaryAction: { label: 'Email Yaswanth', externalUrl: `mailto:${IDENTITY.email}` },
    };
  }

  // GitHub / source
  if (/(github|repo|source|code|git)/.test(q)) {
    return {
      intent: 'source',
      text: `All featured repositories are published on GitHub under @yaswanthkumar-07, including Presentia, Satya Setu, ResumeShastra, MediaVault, Trendora, StickySpace, and Synapse.`,
      action: { label: 'Open 06 SOURCE Index', path: '/source' },
      secondaryAction: { label: 'Visit GitHub Profile', externalUrl: IDENTITY.github },
    };
  }

  // Projects list
  if (/(project|build|portfolio|app|system|demo|live)/.test(q)) {
    const names = FLAGSHIP_PROJECTS.map((p) => p.name).join(', ');
    return {
      intent: 'projects',
      text: `Seven flagship builds are indexed in BUILDS: ${names}. Each case study includes problem statements, honest status notes, GitHub links, and interactive Engineering X-Ray architecture diagrams.`,
      action: { label: 'Explore 05 BUILDS', path: '/projects' },
    };
  }

  // Skills / stack
  if (/(skill|stack|tech|language|framework|database|cloud|react|node|java|spring|python|mongo|aws)/.test(q)) {
    const langs = SKILLS.filter((s) => s.category === 'Programming').map((s) => s.name).join(', ');
    const web = SKILLS.filter((s) => s.category === 'Frontend' || s.category === 'Backend')
      .map((s) => s.name)
      .join(', ');
    return {
      intent: 'skills',
      text: `Programming: ${langs}. Web & APIs: ${web}. Databases: MongoDB, MySQL, SQL. Cloud & Hosting: AWS, Firebase, Cloudflare Pages, Render, Railway, Aiven. Zero fake proficiency percentages are used.`,
      action: { label: 'Explore 08 STACK', path: '/skills' },
    };
  }

  // Credentials / certs
  if (/(cert|credential|badge|google|cisco|red hat|coursera|infosys|tcs)/.test(q)) {
    const issuers = CREDENTIALS.map((c) => c.issuer).join(', ');
    return {
      intent: 'certs',
      text: `More than 20 consolidated learning credentials spanning ${issuers}, including Google AI learning coursework, AWS Cloud Support Associate coursework, Cisco Python Essentials, and Red Hat Python Programming.`,
      action: { label: 'Open 09 CERTS Vault', path: '/certifications' },
    };
  }

  return {
    intent: 'fallback',
    text: `I am a deterministic local knowledge assistant (no external LLM API) grounded strictly in Yaswanth’s verified portfolio data. Try asking about Presentia, Trendora, his MERN internship, his tech stack, education, certifications, or how to contact him.`,
    action: { label: 'Jump to 05 BUILDS', path: '/projects' },
  };
}
