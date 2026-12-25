import { useEffect } from 'react';
import {
  FLAGSHIP_PROJECTS,
  ORBIT_DESTINATIONS,
  SITE_URL,
} from '../data/portfolio';
import { buildJsonLdGraph } from '../seo/structuredData';

function setMeta(attr: 'name' | 'property', key: string, value: string) {
  let el = document.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', value);
}

export function useDocumentMeta(activeIndex: number, projectSlug: string | null, isNotFound: boolean) {
  useEffect(() => {
    let title = ORBIT_DESTINATIONS[activeIndex]?.title ?? ORBIT_DESTINATIONS[0].title;
    let description =
      ORBIT_DESTINATIONS[activeIndex]?.metaDescription ?? ORBIT_DESTINATIONS[0].metaDescription;
    let path = ORBIT_DESTINATIONS[activeIndex]?.path ?? '/';

    if (isNotFound) {
      title = 'Off Orbit (404) — YK / ORBIT';
      description = 'Requested trajectory was not found on the YK / ORBIT portfolio.';
    } else if (projectSlug) {
      const project = FLAGSHIP_PROJECTS.find((p) => p.slug === projectSlug);
      if (project) {
        title = `${project.name} — ${project.subtitle} | Yaswanth Kumar Kolla`;
        description = project.overview;
        path = `/projects/${project.slug}`;
      }
    }

    document.title = title;
    setMeta('name', 'description', description);
    setMeta('property', 'og:title', title);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:url', `${SITE_URL}${path}`);
    setMeta('name', 'twitter:title', title);
    setMeta('name', 'twitter:description', description);
    setMeta('name', 'robots', isNotFound ? 'noindex, follow' : 'index, follow');

    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) {
      canonical.setAttribute('href', `${SITE_URL}${path}`);
    }

    const ldScript = document.getElementById('yk-jsonld');
    if (ldScript) {
      ldScript.textContent = JSON.stringify(buildJsonLdGraph(path));
    }
  }, [activeIndex, projectSlug, isNotFound]);
}
