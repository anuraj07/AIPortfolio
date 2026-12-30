import { motion } from 'framer-motion';

const formatDurationSince = (startYear: number, startMonth: number): string => {
  const now = new Date();
  const totalMonths = Math.max(
    1,
    (now.getFullYear() - startYear) * 12 + (now.getMonth() + 1 - startMonth) + 1
  );
  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;
  const parts: string[] = [];
  if (years > 0) parts.push(`${years} yr${years > 1 ? 's' : ''}`);
  if (months > 0) parts.push(`${months} mo${months > 1 ? 's' : ''}`);
  return parts.join(' ');
};

interface Role {
  title: string;
  meta: string;
  highlight?: boolean;
}

interface CompanyExperience {
  company: string;
  location: string;
  badge?: { text: string; className: string; color: string };
  cardClass: string;
  roles: Role[];
}

const experiences: CompanyExperience[] = [
  {
    company: 'Fluke Corporation',
    location: 'Bengaluru',
    badge: { text: 'CURRENT', className: 'neu-clay-amber', color: 'var(--on-cyber-yellow)' },
    cardClass: 'neu-clay-raised',
    roles: [
      {
        title: 'Software Engineer - 2',
        meta: `Apr 2025 - Present · ${formatDurationSince(2025, 4)} · Hybrid`,
        highlight: true,
      },
      {
        title: 'Software Engineer',
        meta: 'Mar 2024 - Apr 2025 · 1 yr 2 mos · Hybrid',
      },
    ],
  },
  {
    company: 'Awign',
    location: 'Bengaluru',
    badge: { text: '3 ROLES', className: 'neu-clay-mint', color: 'var(--primary)' },
    cardClass: 'neu-clay-white',
    roles: [
      {
        title: 'Software Development Engineer - Android (SDE-2)',
        meta: 'Apr 2023 - Mar 2024 · 1 yr · Hybrid — Android Jetpack, Hilt and +3 skills',
      },
      {
        title: 'Software Development Engineer - Android (SDE1)',
        meta: 'Nov 2021 - Apr 2023 · 1 yr 6 mos · Hybrid — Retrofit, Problem Solving and +6 skills',
      },
      {
        title: 'Intern - Software Development',
        meta: 'May 2021 - Nov 2021 · 7 mos · Remote',
      },
    ],
  },
  {
    company: 'DOJO Sports',
    location: 'Remote',
    cardClass: 'neu-clay-mint',
    roles: [
      {
        title: 'Android Developer - Intern',
        meta: 'June 2020 - Oct 2020 · 5 mos · Remote',
      },
    ],
  },
  {
    company: 'National Informatics Center',
    location: 'Patna, Bihar',
    cardClass: 'neu-clay-raised',
    roles: [
      {
        title: 'Android Developer - Intern',
        meta: 'July 2019 - July 2019 · 1 mos · On-site · Patna, Bihar',
      },
    ],
  },
];

export const Experience = () => {
  return (
    <section id="experience" className="section-surface-low">
      <div className="page-container section-pad">
        <h2 className="section-heading" style={{ marginBottom: '32px' }}>
          Experience
        </h2>

        <div className="experience-grid">
          {experiences.map((exp, index) => (
            <motion.article
              key={exp.company}
              className={exp.cardClass}
              style={{
                padding: '32px',
                borderRadius: '24px',
                display: 'flex',
                flexDirection: 'column',
                gap: exp.roles.length > 1 ? '20px' : '8px',
              }}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: index * 0.06, ease: [0.2, 0, 0, 1] }}
            >
              {exp.roles.length > 1 ? (
                <>
                  <header style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingBottom: '4px' }}>
                    <div>
                      <h3 className="font-headline" style={{ fontSize: '1.375rem', fontWeight: 600 }}>
                        {exp.company}
                      </h3>
                      <span className="font-mono-code" style={{ fontSize: '0.75rem', color: 'var(--on-surface-variant)' }}>
                        {exp.location}
                      </span>
                    </div>
                    {exp.badge && (
                      <span
                        className={`${exp.badge.className} font-mono-code`}
                        style={{
                          padding: '6px 14px',
                          borderRadius: '9999px',
                          fontSize: '0.75rem',
                          fontWeight: 500,
                          color: exp.badge.color,
                        }}
                      >
                        {exp.badge.text}
                      </span>
                    )}
                  </header>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {exp.roles.map((role) => (
                      <div
                        key={role.title}
                        className="neu-clay-inset"
                        style={{
                          padding: '16px',
                          borderRadius: '14px',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '4px',
                        }}
                      >
                        <h4 style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--on-surface)' }}>
                          {role.title}
                        </h4>
                        <span
                          className="font-mono-code tabular-nums"
                          style={{
                            fontSize: '0.75rem',
                            color: role.highlight ? 'var(--primary)' : 'var(--on-surface-variant)',
                          }}
                        >
                          {role.meta}
                        </span>
                      </div>
                    ))}
                  </div>
                </>
              ) : (
                <>
                  <h3 className="font-headline" style={{ fontSize: '1.375rem', fontWeight: 600 }}>
                    {exp.company}
                  </h3>
                  <h4 style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--on-secondary-container)' }}>
                    {exp.roles[0].title}
                  </h4>
                  <span
                    className="font-mono-code tabular-nums"
                    style={{ fontSize: '0.75rem', color: 'var(--primary)' }}
                  >
                    {exp.roles[0].meta}
                  </span>
                </>
              )}
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
