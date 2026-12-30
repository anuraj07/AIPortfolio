import { motion } from 'framer-motion';
import { formatDateRange, formatDuration, type YearMonth } from '../utils/date';

interface Role {
  title: string;
  start: YearMonth;
  end?: YearMonth; // Omit for current ("Present") role
  workMode: string;
  details?: string;
}

interface CompanyExperience {
  company: string;
  location: string;
  badge?: { text: string; className: string; color: string };
  cardClass: string;
  roles: Role[];
}

const formatRoleMeta = (role: Role): string => {
  const base = `${formatDateRange(role.start, role.end)} · ${formatDuration(role.start, role.end)} · ${role.workMode}`;
  return role.details ? `${base} — ${role.details}` : base;
};

const experiences: CompanyExperience[] = [
  {
    company: 'Fluke Corporation',
    location: 'Bengaluru',
    badge: { text: 'CURRENT', className: 'neu-clay-amber', color: 'var(--on-cyber-yellow)' },
    cardClass: 'neu-clay-raised',
    roles: [
      {
        title: 'Software Engineer - 2',
        start: { year: 2025, month: 4 },
        workMode: 'Hybrid',
      },
      {
        title: 'Software Engineer',
        start: { year: 2024, month: 3 },
        end: { year: 2025, month: 4 },
        workMode: 'Hybrid',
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
        start: { year: 2023, month: 4 },
        end: { year: 2024, month: 3 },
        workMode: 'Hybrid',
        details: 'Android Jetpack, Hilt and +3 skills',
      },
      {
        title: 'Software Development Engineer - Android (SDE1)',
        start: { year: 2021, month: 11 },
        end: { year: 2023, month: 4 },
        workMode: 'Hybrid',
        details: 'Retrofit, Problem Solving and +6 skills',
      },
      {
        title: 'Intern - Software Development',
        start: { year: 2021, month: 5 },
        end: { year: 2021, month: 11 },
        workMode: 'Remote',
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
        start: { year: 2020, month: 6 },
        end: { year: 2020, month: 10 },
        workMode: 'Remote',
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
        start: { year: 2019, month: 7 },
        end: { year: 2019, month: 7 },
        workMode: 'On-site · Patna, Bihar',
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
                            color: !role.end ? 'var(--primary)' : 'var(--on-surface-variant)',
                          }}
                        >
                          {formatRoleMeta(role)}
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
                    {formatRoleMeta(exp.roles[0])}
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
