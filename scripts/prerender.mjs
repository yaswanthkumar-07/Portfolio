import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve(process.cwd(), 'dist');
const templatePath = path.join(distDir, 'index.html');

if (!fs.existsSync(templatePath)) {
  console.error('dist/index.html missing — run vite build first.');
  process.exit(1);
}

const SITE_URL = 'https://yaswanthkumar.xyz';
const baseHtml = fs.readFileSync(templatePath, 'utf8');

const routes = [
  {
    route: '/',
    title: 'Yaswanth Kumar Kolla — Software Developer | YK / ORBIT',
    description:
      'YK / ORBIT — Portfolio of Yaswanth Kumar Kolla (Kolla Yaswanth Kumar), Software Developer specializing in Backend Development, Cloud Computing, and Full Stack Engineering in Visakhapatnam, India.',
  },
  {
    route: '/about',
    title: 'SPECS — About Yaswanth Kumar Kolla | YK / ORBIT',
    description:
      'Identity dossier, B.Sc. Computer Science education with Cloud Computing minor, technical interests, and interactive developer ID card for Yaswanth Kumar Kolla.',
  },
  {
    route: '/experience',
    title: 'STINTS — Experience & Internships | Yaswanth Kumar Kolla',
    description:
      'Internship experience at Adhoc Networking Technologies (MERN stack team lead and ongoing Python & AI/ML internship) plus campus leadership.',
  },
  {
    route: '/jarvis',
    title: 'JARVIS — Portfolio Intelligence Assistant | YK / ORBIT',
    description:
      'Interactive local knowledge assistant for exploring Yaswanth Kumar Kolla’s projects, skills, education, internships, and recruiter contact options.',
  },
  {
    route: '/projects',
    title: 'BUILDS — Projects & Architecture | Yaswanth Kumar Kolla',
    description:
      'Flagship builds including Presentia, Satya Setu, ResumeShastra, MediaVault, Trendora, StickySpace, and Synapse with interactive architecture X-Ray diagrams.',
  },
  {
    route: '/source',
    title: 'SOURCE — Code Repositories | Yaswanth Kumar Kolla',
    description:
      'Interactive repository exhibition indexing Yaswanth Kumar Kolla’s GitHub projects and architecture layers.',
  },
  {
    route: '/achievements',
    title: 'SPRINTS — Achievements & Hackathons | Yaswanth Kumar Kolla',
    description:
      'Verified achievements including First Prize for Trendora at ADHOC ADITYA IDEASTORM hackathon, campus representation, and technical leadership.',
  },
  {
    route: '/skills',
    title: 'STACK — Skills & Technologies | Yaswanth Kumar Kolla',
    description:
      'Interactive technology constellation covering C, Python, Java, JavaScript, TypeScript, React, Vue, Node.js, Spring Boot, MongoDB, MySQL, AWS, and Firebase.',
  },
  {
    route: '/certifications',
    title: 'CERTS — Credential Vault | Yaswanth Kumar Kolla',
    description:
      'Consolidated learning credentials spanning Google, AWS, Cisco, Red Hat, Coursera, Infosys Springboard, and TCS iON.',
  },
  {
    route: '/contact',
    title: 'PING — Contact & Boarding Pass | Yaswanth Kumar Kolla',
    description:
      'Interactive VTZ to YOU digital boarding pass to reach Yaswanth Kumar Kolla for entry-level software developer opportunities.',
  },
  {
    route: '/projects/presentia',
    title: 'Presentia — Smart Attendance Management System | Yaswanth Kumar Kolla',
    description:
      'MERN-based attendance platform featuring student, faculty and administrative modules, QR-based attendance sessions, centralized records, and analytics.',
  },
  {
    route: '/projects/satya-setu',
    title: 'Satya Setu — Civic Transparency Prototype | Yaswanth Kumar Kolla',
    description:
      'Corruption awareness and responsible reporting educational prototype developed under the ICT Academy and Google CSR initiative.',
  },
  {
    route: '/projects/resume-shastra',
    title: 'ResumeShastra — Resume Building Concept | Yaswanth Kumar Kolla',
    description:
      'AI-assisted resume-building concept built with Vue, Vite, Axios, Java Spring Boot, JPA/Hibernate, and MySQL.',
  },
  {
    route: '/projects/media-vault',
    title: 'MediaVault — Entertainment Management Platform | Yaswanth Kumar Kolla',
    description:
      'Personal entertainment management platform for movies, TV series, anime, and music using React, Firebase, TMDB API, Node.js, Express, and MongoDB Atlas.',
  },
  {
    route: '/projects/trendora',
    title: 'Trendora — Hackathon Fashion Storefront | Yaswanth Kumar Kolla',
    description:
      'First-prize-winning ADHOC ADITYA IDEASTORM digital fashion storefront featuring cart state, GST calculation, order IDs, and PDF invoice generation.',
  },
  {
    route: '/projects/stickyspace',
    title: 'StickySpace — Notes & Organization App | Yaswanth Kumar Kolla',
    description:
      'Lightweight React notes and organization application persisting locally via browser LocalStorage.',
  },
  {
    route: '/projects/synapse',
    title: 'Synapse — Knowledge Graph Backend API | Yaswanth Kumar Kolla',
    description:
      'Node.js, Express, MongoDB, and Mongoose REST API supporting knowledge graph nodes and relationships.',
  },
];

function escapeAttr(str) {
  return str.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

const personGraph = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': `${SITE_URL}/#person`,
      name: 'Yaswanth Kumar Kolla',
      givenName: 'Yaswanth',
      additionalName: 'Kumar',
      familyName: 'Kolla',
      alternateName: ['Kolla Yaswanth Kumar', 'Yaswanth Kumar', 'YK'],
      url: SITE_URL,
      jobTitle: 'Software Developer',
      email: 'mailto:kyaswanth865@gmail.com',
      sameAs: [
        'https://github.com/yaswanthkumar-07',
        'https://linkedin.com/in/yaswanth-kumar-kolla',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: SITE_URL,
      name: 'YK / ORBIT',
      publisher: { '@id': `${SITE_URL}/#person` },
    },
  ],
};

for (const entry of routes) {
  const url = `${SITE_URL}${entry.route}`;
  let html = baseHtml
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeAttr(entry.title)}</title>`)
    .replace(
      /<meta\s+name="description"\s+content="[\s\S]*?"\s*\/>/,
      `<meta name="description" content="${escapeAttr(entry.description)}" />`
    )
    .replace(
      /<link\s+rel="canonical"\s+href="[\s\S]*?"\s*\/>/,
      `<link rel="canonical" href="${url}" />`
    )
    .replace(
      /<meta\s+property="og:title"\s+content="[\s\S]*?"\s*\/>/,
      `<meta property="og:title" content="${escapeAttr(entry.title)}" />`
    )
    .replace(
      /<meta\s+property="og:description"\s+content="[\s\S]*?"\s*\/>/,
      `<meta property="og:description" content="${escapeAttr(entry.description)}" />`
    )
    .replace(
      /<meta\s+property="og:url"\s+content="[\s\S]*?"\s*\/>/,
      `<meta property="og:url" content="${url}" />`
    )
    .replace(
      /<meta\s+name="twitter:title"\s+content="[\s\S]*?"\s*\/>/,
      `<meta name="twitter:title" content="${escapeAttr(entry.title)}" />`
    )
    .replace(
      /<meta\s+name="twitter:description"\s+content="[\s\S]*?"\s*\/>/,
      `<meta name="twitter:description" content="${escapeAttr(entry.description)}" />`
    )
    .replace(
      /<script id="yk-jsonld" type="application\/ld\+json"><\/script>/,
      `<script id="yk-jsonld" type="application/ld+json">${JSON.stringify(personGraph)}</script>`
    );

  if (entry.route === '/') {
    fs.writeFileSync(templatePath, html, 'utf8');
  } else {
    const outDir = path.join(distDir, entry.route.replace(/^\//, ''));
    fs.mkdirSync(outDir, { recursive: true });
    fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf8');
  }
}

// Generate fresh sitemap.xml
const today = new Date().toISOString().slice(0, 10);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .map(
    (r) => `  <url>
    <loc>${SITE_URL}${r.route}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${r.route === '/' ? 'weekly' : 'monthly'}</changefreq>
    <priority>${r.route === '/' ? '1.0' : r.route.startsWith('/projects/') ? '0.8' : '0.9'}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`;
fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemap, 'utf8');
fs.writeFileSync(path.resolve(process.cwd(), 'public', 'sitemap.xml'), sitemap, 'utf8');

console.log(`Prerendered ${routes.length} routes and generated sitemap.xml.`);
