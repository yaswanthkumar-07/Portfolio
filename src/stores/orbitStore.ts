import { create } from 'zustand';
import {
  computeUnboundedRotation,
  ORBIT_COUNT,
} from '../orbit/geometry';
import {
  FLAGSHIP_PROJECTS,
  ORBIT_DESTINATIONS,
} from '../data/portfolio';

export interface RouteMatch {
  orbitIndex: number;
  projectSlug: string | null;
  isNotFound: boolean;
}

export function parseRoute(pathname: string): RouteMatch {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (clean.startsWith('/projects/')) {
    const slug = clean.slice('/projects/'.length);
    const project = FLAGSHIP_PROJECTS.find((p) => p.slug === slug);
    if (project) {
      return { orbitIndex: 4, projectSlug: project.slug, isNotFound: false };
    }
    return { orbitIndex: 4, projectSlug: null, isNotFound: true };
  }
  const dest = ORBIT_DESTINATIONS.find((d) => d.path === clean);
  if (dest) {
    return { orbitIndex: dest.index, projectSlug: null, isNotFound: false };
  }
  return { orbitIndex: 0, projectSlug: null, isNotFound: true };
}

function getInitialReducedMotion(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
}

function getInitialIntroDone(): boolean {
  if (typeof window === 'undefined') return true;
  try {
    return window.sessionStorage.getItem('yk_intro_seen') === '1';
  } catch {
    return false;
  }
}

interface OrbitState {
  activeIndex: number;
  rotationDeg: number;
  direction: 1 | -1;
  projectSlug: string | null;
  isNotFound: boolean;
  recruiterMode: boolean;
  commandOpen: boolean;
  mobileDrawerOpen: boolean;
  reducedMotion: boolean;
  motionPaused: boolean;
  soundEnabled: boolean;
  introDone: boolean;
  toast: string | null;

  navigateToIndex: (targetIndex: number, opts?: { replace?: boolean; projectSlug?: string | null }) => void;
  navigateToPath: (pathname: string, opts?: { replace?: boolean; syncHistory?: boolean }) => void;
  stepOrbit: (delta: 1 | -1) => void;
  openProject: (slug: string) => void;
  closeProject: () => void;
  toggleRecruiterMode: (force?: boolean) => void;
  setCommandOpen: (open: boolean) => void;
  setMobileDrawerOpen: (open: boolean) => void;
  toggleMotionPaused: () => void;
  setReducedMotion: (val: boolean) => void;
  toggleSound: () => void;
  completeIntro: () => void;
  showToast: (message: string) => void;
}

const initialMatch =
  typeof window !== 'undefined' ? parseRoute(window.location.pathname) : { orbitIndex: 0, projectSlug: null, isNotFound: false };

let toastTimer: number | null = null;

export const useOrbitStore = create<OrbitState>((set, get) => ({
  activeIndex: initialMatch.orbitIndex,
  rotationDeg: -initialMatch.orbitIndex * 36,
  direction: 1,
  projectSlug: initialMatch.projectSlug,
  isNotFound: initialMatch.isNotFound,
  recruiterMode: false,
  commandOpen: false,
  mobileDrawerOpen: false,
  reducedMotion: getInitialReducedMotion(),
  motionPaused: false,
  soundEnabled: false,
  introDone: getInitialIntroDone() || initialMatch.orbitIndex !== 0 || Boolean(initialMatch.projectSlug),
  toast: null,

  navigateToIndex: (targetIndex, opts) => {
    const normalized = ((targetIndex % ORBIT_COUNT) + ORBIT_COUNT) % ORBIT_COUNT;
    const state = get();
    const nextRotation = computeUnboundedRotation(state.rotationDeg, state.activeIndex, normalized);
    const direction: 1 | -1 = nextRotation <= state.rotationDeg ? 1 : -1;
    const dest = ORBIT_DESTINATIONS[normalized];
    const nextSlug = opts?.projectSlug ?? null;
    const nextPath = nextSlug ? `/projects/${nextSlug}` : dest.path;

    if (typeof window !== 'undefined' && window.location.pathname !== nextPath) {
      if (opts?.replace) {
        window.history.replaceState({ orbitIndex: normalized, projectSlug: nextSlug }, '', nextPath);
      } else {
        window.history.pushState({ orbitIndex: normalized, projectSlug: nextSlug }, '', nextPath);
      }
    }

    set({
      activeIndex: normalized,
      rotationDeg: nextRotation,
      direction,
      projectSlug: nextSlug,
      isNotFound: false,
      recruiterMode: false,
      mobileDrawerOpen: false,
    });
  },

  navigateToPath: (pathname, opts) => {
    const match = parseRoute(pathname);
    const state = get();
    const nextRotation = computeUnboundedRotation(state.rotationDeg, state.activeIndex, match.orbitIndex);
    const direction: 1 | -1 = nextRotation <= state.rotationDeg ? 1 : -1;

    if (opts?.syncHistory !== false && typeof window !== 'undefined' && window.location.pathname !== pathname) {
      if (opts?.replace) {
        window.history.replaceState({ orbitIndex: match.orbitIndex, projectSlug: match.projectSlug }, '', pathname);
      } else {
        window.history.pushState({ orbitIndex: match.orbitIndex, projectSlug: match.projectSlug }, '', pathname);
      }
    }

    set({
      activeIndex: match.orbitIndex,
      rotationDeg: nextRotation,
      direction,
      projectSlug: match.projectSlug,
      isNotFound: match.isNotFound,
      recruiterMode: false,
      mobileDrawerOpen: false,
    });
  },

  stepOrbit: (delta) => {
    const state = get();
    state.navigateToIndex(state.activeIndex + delta);
  },

  openProject: (slug) => {
    get().navigateToIndex(4, { projectSlug: slug });
  },

  closeProject: () => {
    get().navigateToIndex(4, { projectSlug: null });
  },

  toggleRecruiterMode: (force) => {
    set((s) => ({
      recruiterMode: typeof force === 'boolean' ? force : !s.recruiterMode,
      commandOpen: false,
      mobileDrawerOpen: false,
    }));
  },

  setCommandOpen: (open) => set({ commandOpen: open }),
  setMobileDrawerOpen: (open) => set({ mobileDrawerOpen: open }),
  toggleMotionPaused: () => set((s) => ({ motionPaused: !s.motionPaused })),
  setReducedMotion: (val) => set({ reducedMotion: val }),
  toggleSound: () => set((s) => ({ soundEnabled: !s.soundEnabled })),

  completeIntro: () => {
    if (typeof window !== 'undefined') {
      try {
        window.sessionStorage.setItem('yk_intro_seen', '1');
      } catch {
        // Ignore storage errors
      }
    }
    set({ introDone: true });
  },

  showToast: (message) => {
    if (toastTimer !== null) {
      window.clearTimeout(toastTimer);
    }
    set({ toast: message });
    if (typeof window !== 'undefined') {
      toastTimer = window.setTimeout(() => {
        set({ toast: null });
        toastTimer = null;
      }, 2600);
    }
  },
}));
