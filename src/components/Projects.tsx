import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Braces, ExternalLink, NotebookPen, Radio, Utensils, type LucideIcon } from 'lucide-react';

interface ReleaseInfo {
  tag: string;
  url: string;
}

interface CachedRelease {
  tag: string | null;
  url: string | null;
  fetchedAt: number;
}

interface Project {
  code: string;
  title: string;
  description: string;
  stack: string;
  link: string;
  releaseRepo?: string;
  hasKnownRelease?: boolean;
  secondaryLink?: {
    label: string;
    url: string;
  };
  cardClass: string;
  badgeClass: string;
  badgeColor: string;
  iconWrapClass: string;
  textColor: string;
  icon: LucideIcon;
}

const RELEASE_CACHE_TTL_MS = 24 * 60 * 60 * 1000; // 1 day

const projects: Project[] = [
  {
    code: 'PRJ_01 // ANDROID',
    title: 'Sideglance',
    description:
      'Minimal Jetpack Compose Android app for partners to share presence, expiring activity statuses, and on-device Haversine relative distance in real time. Includes Credential Manager Google Sign-In, CameraX/ZXing QR pairing, Jetpack Glance widgets, WorkManager notifications, and location opt-out privacy.',
    stack: 'Kotlin · Compose · Firebase · Glance',
    link: 'https://github.com/anuraj07/Sideglance',
    releaseRepo: 'anuraj07/Sideglance',
    hasKnownRelease: true,
    cardClass: 'neu-clay-white',
    badgeClass: 'neu-clay-mint-inset',
    badgeColor: 'var(--primary)',
    iconWrapClass: 'neu-clay-raised-sm',
    textColor: 'var(--on-surface-variant)',
    icon: Radio,
  },
  {
    code: 'PRJ_02 // ANDROID + AI',
    title: 'FreezerToFeast',
    description:
      'Serverless Android meal-tracking and recipe-suggestion app built with MVVM, Google Auth, and Cloud Firestore real-time sync. Tracks daily meals across four slots and queries client-side Generative AI (gemini-2.5-flash via Firebase Vertex AI SDK) to generate structured JSON recipes from pantry staples.',
    stack: 'Kotlin · MVVM · Firestore · Vertex AI',
    link: 'https://github.com/anuraj07/FreezerToFeast',
    releaseRepo: 'anuraj07/FreezerToFeast',
    hasKnownRelease: false,
    cardClass: 'neu-clay-raised',
    badgeClass: 'neu-clay-amber',
    badgeColor: 'var(--on-cyber-yellow)',
    iconWrapClass: 'neu-clay-inset',
    textColor: 'var(--on-surface-variant)',
    icon: Utensils,
  },
  {
    code: 'PRJ_03 // OFFLINE-FIRST',
    title: 'Notify',
    description:
      'Offline-first Android note-taking app using Jetpack Compose, Material 3, and MVVM clean architecture with manual DI. Features Room SQLite storage, real-time search, list and staggered grid layouts, a Markdown formatting toolbar, category tags, and SAF JSON backup/restore.',
    stack: 'Kotlin · Compose · Room · Material 3',
    link: 'https://github.com/anuraj07/notify',
    releaseRepo: 'anuraj07/notify',
    hasKnownRelease: true,
    cardClass: 'neu-clay-mint',
    badgeClass: 'neu-clay-white',
    badgeColor: 'var(--primary)',
    iconWrapClass: 'neu-clay-mint-inset',
    textColor: 'var(--on-secondary-container)',
    icon: NotebookPen,
  },
  {
    code: 'PRJ_04 // WEB TOOL',
    title: 'JsonToonConverter',
    description:
      'Privacy-focused browser tool that converts JSON locally (no server uploads) into the LLM-optimized TOON format to cut token usage by 30–60% while keeping data readable. Includes real-time token savings stats, clipboard copy, and Dark/Light mode.',
    stack: 'React · TypeScript · Vite · MUI',
    link: 'https://github.com/anuraj07/JsonToonConverter',
    secondaryLink: {
      label: 'LIVE DEMO',
      url: 'https://anuraj07.github.io/JsonToonConverter/',
    },
    cardClass: 'neu-clay-white',
    badgeClass: 'neu-clay-mint-inset',
    badgeColor: 'var(--primary)',
    iconWrapClass: 'neu-clay-raised-sm',
    textColor: 'var(--on-surface-variant)',
    icon: Braces,
  },
];

const readCachedRelease = (repo: string): ReleaseInfo | null | undefined => {
  try {
    const raw = localStorage.getItem(`gh_latest_release:${repo}`);
    if (!raw) return undefined;
    const parsed = JSON.parse(raw) as Partial<CachedRelease>;
    if (
      typeof parsed.fetchedAt === 'number' &&
      Date.now() - parsed.fetchedAt < RELEASE_CACHE_TTL_MS
    ) {
      if (parsed.tag === null && parsed.url === null) return null;
      if (
        typeof parsed.tag === 'string' &&
        typeof parsed.url === 'string' &&
        parsed.url.startsWith('https://github.com/')
      ) {
        return { tag: parsed.tag, url: parsed.url };
      }
    }
  } catch {
    // Ignore storage or JSON errors and fall back to network/static URL
  }
  return undefined;
};

const writeCachedRelease = (repo: string, info: ReleaseInfo | null): void => {
  try {
    const payload: CachedRelease = {
      tag: info?.tag ?? null,
      url: info?.url ?? null,
      fetchedAt: Date.now(),
    };
    localStorage.setItem(`gh_latest_release:${repo}`, JSON.stringify(payload));
  } catch {
    // Ignore storage quota/privacy mode errors
  }
};

const fetchLatestRelease = async (
  repo: string,
  signal: AbortSignal
): Promise<ReleaseInfo | null> => {
  try {
    const response = await fetch(`https://api.github.com/repos/${repo}/releases/latest`, {
      signal,
      headers: { Accept: 'application/vnd.github+json' },
    });
    if (response.status === 404) {
      writeCachedRelease(repo, null);
      return null;
    }
    if (!response.ok) return null;
    const data = (await response.json()) as { tag_name?: unknown; html_url?: unknown };
    if (
      typeof data.tag_name === 'string' &&
      typeof data.html_url === 'string' &&
      data.html_url.startsWith('https://github.com/')
    ) {
      const info: ReleaseInfo = { tag: data.tag_name, url: data.html_url };
      writeCachedRelease(repo, info);
      return info;
    }
  } catch {
    // Fall back silently to GitHub's /releases/latest redirect
  }
  return null;
};

export const Projects = () => {
  const [latestReleases, setLatestReleases] = useState<Record<string, ReleaseInfo>>({});

  useEffect(() => {
    const repos = projects
      .map((project) => project.releaseRepo)
      .filter((repo): repo is string => Boolean(repo));

    if (repos.length === 0) return;

    const cached: Record<string, ReleaseInfo> = {};
    const toFetch: string[] = [];

    for (const repo of repos) {
      const hit = readCachedRelease(repo);
      if (hit !== undefined) {
        if (hit !== null) cached[repo] = hit;
      } else {
        toFetch.push(repo);
      }
    }

    if (Object.keys(cached).length > 0) {
      setLatestReleases(cached);
    }

    if (toFetch.length === 0) return;

    const controller = new AbortController();

    void Promise.all(
      toFetch.map(async (repo) => ({
        repo,
        info: await fetchLatestRelease(repo, controller.signal),
      }))
    ).then((results) => {
      if (controller.signal.aborted) return;
      const updates: Record<string, ReleaseInfo> = {};
      for (const { repo, info } of results) {
        if (info) updates[repo] = info;
      }
      if (Object.keys(updates).length > 0) {
        setLatestReleases((prev) => ({ ...prev, ...updates }));
      }
    });

    return () => {
      controller.abort();
    };
  }, []);

  return (
    <section id="projects" className="page-container section-pad">
      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', marginBottom: '32px' }}>
        <h2 className="section-heading">My projects</h2>
        <p style={{ fontSize: '1rem', color: 'var(--on-surface-variant)' }}>
          Jetpack Compose Android apps, Firebase + AI tools, and privacy-first web utilities.
        </p>
      </div>

      <div className="projects-grid">
        {projects.map((project, index) => {
          const Icon = project.icon;
          const releaseInfo = project.releaseRepo ? latestReleases[project.releaseRepo] : undefined;
          const actionLink = project.releaseRepo
            ? releaseInfo
              ? {
                  label: `RELEASE ${releaseInfo.tag}`,
                  url: releaseInfo.url,
                }
              : project.hasKnownRelease
                ? {
                    label: 'LATEST RELEASE',
                    url: `https://github.com/${project.releaseRepo}/releases/latest`,
                  }
                : undefined
            : project.secondaryLink;

          return (
            <motion.article
              key={project.code}
              className={project.cardClass}
              style={{
                height: '100%',
                padding: '32px',
                borderRadius: '24px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '24px',
              }}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: index * 0.06, ease: [0.2, 0, 0, 1] }}
              whileHover={{ y: -4 }}
            >
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span
                    className={`${project.badgeClass} font-mono-code`}
                    style={{
                      padding: '6px 14px',
                      borderRadius: '9999px',
                      fontSize: '0.75rem',
                      fontWeight: 500,
                      color: project.badgeColor,
                    }}
                  >
                    {project.code}
                  </span>
                  <span
                    className={project.iconWrapClass}
                    style={{
                      width: '40px',
                      height: '40px',
                      borderRadius: '9999px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'var(--primary)',
                    }}
                  >
                    <Icon size={18} aria-hidden="true" />
                  </span>
                </div>

                <h3 className="font-headline" style={{ fontSize: '1.375rem', fontWeight: 600 }}>
                  {project.title}
                </h3>

                <p style={{ fontSize: '1rem', lineHeight: 1.55, color: project.textColor }}>
                  {project.description}
                </p>
              </div>

              <div
                style={{
                  paddingTop: '12px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: '12px',
                }}
              >
                <span className="font-mono-code" style={{ fontSize: '0.75rem', color: project.textColor }}>
                  {project.stack}
                </span>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                  {actionLink && (
                    <a
                      href={actionLink.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="neu-clay-raised-sm font-mono-code"
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '4px',
                        padding: '6px 12px',
                        borderRadius: '9999px',
                        fontSize: '0.72rem',
                        fontWeight: 500,
                        color: 'var(--primary)',
                      }}
                    >
                      {actionLink.label}
                      <ExternalLink size={12} aria-hidden="true" />
                    </a>
                  )}
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="neu-clay-amber font-mono-code"
                    style={{
                      padding: '6px 14px',
                      borderRadius: '9999px',
                      fontSize: '0.75rem',
                      fontWeight: 500,
                      color: 'var(--on-cyber-yellow)',
                    }}
                  >
                    INSPECT -&gt;
                  </a>
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
};
