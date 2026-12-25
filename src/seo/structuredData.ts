import {
  FLAGSHIP_PROJECTS,
  IDENTITY,
  ORBIT_DESTINATIONS,
  SITE_URL,
} from '../data/portfolio';

export function buildJsonLdGraph(pathname: string) {
  const clean = pathname.replace(/\/+$/, '') || '/';
  const personId = `${SITE_URL}/#person`;
  const websiteId = `${SITE_URL}/#website`;

  const graph: Record<string, unknown>[] = [
    {
      '@type': 'Person',
      '@id': personId,
      name: IDENTITY.displayName,
      givenName: 'Yaswanth',
      additionalName: 'Kumar',
      familyName: 'Kolla',
      alternateName: [IDENTITY.fullName, 'Yaswanth Kumar', 'YK'],
      url: SITE_URL,
      jobTitle: 'Software Developer',
      description: IDENTITY.bio,
      email: `mailto:${IDENTITY.email}`,
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Visakhapatnam',
        addressRegion: 'Andhra Pradesh',
        addressCountry: 'IN',
      },
      alumniOf: {
        '@type': 'CollegeOrUniversity',
        name: `${IDENTITY.education.institution} (${IDENTITY.education.affiliation})`,
      },
      knowsAbout: [
        'Backend Development',
        'Full Stack Engineering',
        'Cloud Computing',
        'React',
        'TypeScript',
        'Node.js',
        'Express',
        'MongoDB',
        'Java',
        'Spring Boot',
        'MySQL',
        'Python',
      ],
      sameAs: [IDENTITY.github, IDENTITY.linkedin],
    },
    {
      '@type': 'WebSite',
      '@id': websiteId,
      url: SITE_URL,
      name: IDENTITY.projectTitle,
      description: IDENTITY.headline,
      publisher: { '@id': personId },
      inLanguage: 'en',
    },
  ];

  if (clean.startsWith('/projects/')) {
    const slug = clean.slice('/projects/'.length);
    const project = FLAGSHIP_PROJECTS.find((p) => p.slug === slug);
    if (project) {
      graph.push({
        '@type': 'SoftwareApplication',
        name: project.name,
        applicationCategory: 'WebApplication',
        operatingSystem: 'Web',
        description: project.overview,
        url: project.liveUrl ?? `${SITE_URL}/projects/${project.slug}`,
        codeRepository: project.github,
        author: { '@id': personId },
      });
      graph.push({
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'INIT', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'BUILDS', item: `${SITE_URL}/projects` },
          {
            '@type': 'ListItem',
            position: 3,
            name: project.name,
            item: `${SITE_URL}/projects/${project.slug}`,
          },
        ],
      });
    }
  } else {
    const dest = ORBIT_DESTINATIONS.find((d) => d.path === clean) ?? ORBIT_DESTINATIONS[0];
    graph.push({
      '@type': clean === '/about' ? 'AboutPage' : 'ProfilePage',
      url: `${SITE_URL}${dest.path === '/' ? '/' : dest.path}`,
      name: dest.title,
      description: dest.metaDescription,
      isPartOf: { '@id': websiteId },
      about: { '@id': personId },
      mainEntity: { '@id': personId },
    });
    if (dest.path !== '/') {
      graph.push({
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'INIT', item: `${SITE_URL}/` },
          {
            '@type': 'ListItem',
            position: 2,
            name: dest.label,
            item: `${SITE_URL}${dest.path}`,
          },
        ],
      });
    }
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}
