import { describe, expect, it } from 'vitest';
import {
  circularDistance,
  computeUnboundedRotation,
  DESKTOP_ORBIT,
  getNodeVisuals,
  ORBIT_COUNT,
  ORBIT_STEP_DEG,
  polarToCartesian,
  shortestIndexDelta,
} from '../orbit/geometry';
import { parseRoute } from '../stores/orbitStore';
import { queryJarvis } from '../utilities/jarvisEngine';
import { FLAGSHIP_PROJECTS, ORBIT_DESTINATIONS } from '../data/portfolio';
import { buildJsonLdGraph } from '../seo/structuredData';

describe('Decagonal Orbit Mathematical Engine', () => {
  it('defines N=10 destinations spaced evenly at 36 degrees', () => {
    expect(ORBIT_COUNT).toBe(10);
    expect(ORBIT_STEP_DEG).toBe(36);
    expect(ORBIT_DESTINATIONS).toHaveLength(10);
  });

  it('computes accurate polar coordinates for 3 o’clock active position', () => {
    const p = polarToCartesian(DESKTOP_ORBIT.cx, DESKTOP_ORBIT.cy, DESKTOP_ORBIT.radius, 0);
    expect(p.x).toBe(290);
    expect(p.y).toBe(380);
  });

  it('handles shortest-path wraparound between PING (9) and INIT (0)', () => {
    expect(shortestIndexDelta(9, 0)).toBe(1);
    expect(shortestIndexDelta(0, 9)).toBe(-1);
    expect(computeUnboundedRotation(-324, 9, 0)).toBe(-360);
    expect(computeUnboundedRotation(0, 0, 9)).toBe(36);
  });

  it('computes circular distances and node hierarchy correctly', () => {
    expect(circularDistance(0, 9)).toBe(1);
    expect(circularDistance(0, 5)).toBe(5);
    expect(getNodeVisuals(0, 0, DESKTOP_ORBIT).tier).toBe('active');
    expect(getNodeVisuals(9, 0, DESKTOP_ORBIT).tier).toBe('adjacent');
    expect(getNodeVisuals(4, 0, DESKTOP_ORBIT).tier).toBe('rest');
  });
});

describe('Route Synchronization', () => {
  it('resolves all ten orbital routes and project detail slugs', () => {
    for (const dest of ORBIT_DESTINATIONS) {
      const match = parseRoute(dest.path);
      expect(match.orbitIndex).toBe(dest.index);
      expect(match.isNotFound).toBe(false);
    }
    for (const proj of FLAGSHIP_PROJECTS) {
      const match = parseRoute(`/projects/${proj.slug}`);
      expect(match.orbitIndex).toBe(4);
      expect(match.projectSlug).toBe(proj.slug);
      expect(match.isNotFound).toBe(false);
    }
  });

  it('flags unknown URLs as not found', () => {
    expect(parseRoute('/nonexistent-trajectory').isNotFound).toBe(true);
  });
});

describe('JARVIS Local Knowledge Engine', () => {
  it('answers core identity, project, award, and contact intents accurately', () => {
    expect(queryJarvis('Who is Yaswanth?').intent).toBe('identity');
    expect(queryJarvis('Tell me about Presentia').intent).toBe('project:presentia');
    expect(queryJarvis('What hackathon prize did he win?').intent).toBe('achievements');
    expect(queryJarvis('How can recruiters contact him?').intent).toBe('contact');
    expect(queryJarvis('Where is his GitHub?').intent).toBe('source');
  });

  it('never misrepresents fallback as an external LLM', () => {
    const res = queryJarvis('xyz unknown query 123');
    expect(res.intent).toBe('fallback');
    expect(res.text.toLowerCase()).toContain('local knowledge assistant');
  });
});

describe('Structured Data (JSON-LD)', () => {
  it('generates valid Person and WebSite graph with canonical ID', () => {
    const ld = buildJsonLdGraph('/') as { '@graph': Record<string, unknown>[] };
    const person = ld['@graph'].find((n) => n['@type'] === 'Person');
    expect(person?.['@id']).toBe('https://yaswanthkumar.xyz/#person');
    expect(person?.name).toBe('Yaswanth Kumar Kolla');
  });

  it('adds SoftwareApplication schema on project detail routes', () => {
    const ld = buildJsonLdGraph('/projects/presentia') as { '@graph': Record<string, unknown>[] };
    const app = ld['@graph'].find((n) => n['@type'] === 'SoftwareApplication');
    expect(app?.name).toBe('Presentia');
  });
});
