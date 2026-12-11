import { useEffect, useRef, useState } from 'react';
import type { CSSProperties, KeyboardEvent } from 'react';

function TechPill({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center rounded-full border border-outline-variant/30 bg-surface-container px-3 py-1 font-label text-xs text-on-surface-variant">
      {label}
    </span>
  );
}

function CardHeader({
  href,
  name,
  badge,
  badgeColor,
  period,
  periodColor,
}: {
  href: string;
  name: string;
  badge: string;
  badgeColor: string;
  period: string;
  periodColor: string;
}) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
      <div className="flex items-center gap-6">
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-surface-container-lowest bg-white sm:h-14 sm:w-14"
          aria-label={`Visit ${name} website`}
        >
          <img
            height="20"
            width="20"
            src={`https://www.google.com/s2/favicons?domain=${href}`}
            alt={`${name} favicon`}
          />
        </a>
        <div>
          <h3 className="font-headline text-2xl font-bold text-on-surface">{name}</h3>
          <span className={`${badgeColor} font-label text-xs tracking-widest uppercase`}>{badge}</span>
        </div>
      </div>
      <div className="shrink-0 text-left sm:text-right">
        <span className={`${periodColor} text-sm font-bold whitespace-nowrap`}>{period}</span>
      </div>
    </div>
  );
}

const cardClass =
  'glass-card p-6 md:p-10 rounded-2xl group border transition-transform duration-500 [transition-timing-function:cubic-bezier(0.23,1,0.32,1)] md:hover:scale-[1.02] md:hover:-translate-y-1 cursor-pointer md:cursor-default';

const contentRevealClass =
  'max-h-0 md:group-hover:max-h-[600px] opacity-0 md:group-hover:opacity-100 overflow-hidden md:group-hover:overflow-y-auto mt-0 md:group-hover:mt-6 pr-3 transition-[max-height,opacity,margin-top] duration-500 [transition-timing-function:cubic-bezier(0.23,1,0.32,1)]';

// Slide the card shell in from outside the left edge with a stopping bounce
function slideStyle(visible: boolean, slideDelay: number): CSSProperties {
  if (!visible) return { opacity: 0, transform: 'translateX(-120vw)' };
  return { animation: `slide-in-from-left 750ms ease-out ${slideDelay}ms both` };
}

// Fade content in after the card shell has arrived
function contentStyle(visible: boolean, contentDelay: number): CSSProperties {
  if (!visible) return { opacity: 0 };
  return { animation: `content-fade-in 450ms ease-out ${contentDelay}ms both` };
}

// Slide delay per card, content appears ~500ms after card starts sliding
const CARDS = [
  { slideDelay: 0, contentDelay: 500 },
  { slideDelay: 180, contentDelay: 680 },
  { slideDelay: 360, contentDelay: 860 },
] as const;

export function Experience() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const handleCardClick = (id: string) => {
    setSelectedId(selectedId === id ? null : id);
  };

  // Cards expand on click; give keyboard and screen-reader users the same toggle.
  // Keys pressed on nested links bubble up, so only react when the card itself has focus.
  const cardToggleProps = (id: string) => ({
    role: 'button',
    tabIndex: 0,
    'aria-expanded': selectedId === id,
    onClick: () => handleCardClick(id),
    onKeyDown: (e: KeyboardEvent<HTMLDivElement>) => {
      if (e.target !== e.currentTarget || (e.key !== 'Enter' && e.key !== ' ')) return;
      e.preventDefault();
      handleCardClick(id);
    },
  });

  return (
    <section ref={sectionRef} className="relative bg-surface-container-low py-32" id="experience">
      <div className="mx-auto max-w-7xl px-8">
        <div className="mb-24 flex flex-col items-end justify-between gap-6 md:flex-row">
          <div className="max-w-xl">
            <h2 className="mb-4 font-headline text-4xl font-bold tracking-tight text-on-surface md:text-5xl">
              Professional Journey
            </h2>
            <div className="h-1.5 w-24 rounded-full bg-primary" />
          </div>
          <p className="max-w-sm text-center font-body text-lg text-on-surface-variant md:text-left">
            Experience spanning both public and private sectors, delivering solutions across diverse business domains.
          </p>
        </div>

        <div className="mx-auto flex max-w-4xl flex-col gap-4">
          {/* ── AgileActors ── */}
          <div style={slideStyle(visible, CARDS[0].slideDelay)}>
            <div className={`${cardClass} border-outline-variant/20`} {...cardToggleProps('agile-actors')}>
              <div style={contentStyle(visible, CARDS[0].contentDelay)}>
                <CardHeader
                  href="https://www.agileactors.com/"
                  name="AgileActors"
                  badge="IT Professionals Acting for Businesses"
                  badgeColor="text-primary"
                  period="May 2022 — present"
                  periodColor="text-primary"
                />
              </div>

              <div
                className={`${contentRevealClass} ${selectedId === 'agile-actors' ? '!mt-6 !max-h-[600px] !overflow-y-auto !opacity-100' : ''}`}
              >
                <p className="mb-6 font-label text-sm tracking-widest text-secondary uppercase">
                  Senior Software Engineer / Tech Lead
                </p>

                <div className="space-y-8">
                  <div>
                    <p className="mb-2 font-body font-semibold text-on-surface">Sportion</p>
                    <p className="mb-4 font-body leading-relaxed text-on-surface-variant">
                      <ul className="ml-6 list-disc">
                        <li>
                          Established a structured, feature-based development approach to improve scalability and
                          maintainability.
                        </li>
                        <li>Integrated unit testing at the pipeline level to enhance code quality and reliability.</li>
                        <li>
                          Implemented consistent structured logging, improved authentication workflows and centralized
                          error handling across Backoffice products.
                        </li>
                        <li>
                          Resolved expired OKTA authentication configuration issues restoring and securing DEV
                          environments.
                        </li>
                        <li>
                          Initiated a long-term transition plan to replace an unscalable and unmaintainable role based
                          grouping system. (CASL)
                        </li>
                        <li>
                          Facilitated team discussions to encourage and document frontend innovations and best
                          practices.
                        </li>
                        <li>
                          Produced detailed technical documentation and established a standardized onboarding template
                          for new team members.
                        </li>
                        <li>
                          Refactored key application pages, increasing maintainability and establishing credibility with
                          business stakeholders.
                        </li>
                        <li>
                          Identified and remediated security vulnerabilities across multiple application layers (React,
                          Next.js, Node).
                        </li>
                        <li>
                          Launched a dedicated payment ecosystem communication channel to streamline collaboration among
                          technical leads.
                        </li>
                        <li>
                          Introduced testing branches to efficiently aggregate and validate feature sets, optimizing the
                          Dev-QA process.
                        </li>
                        <li>
                          Collaborated with QA and DevOps to resolve complex cross-team configuration issues, ensuring
                          reliable CI/CD delivery.
                        </li>
                        <li>
                          Optimized Docker image build processes, reducing image sizes by approximately 60% via
                          multi-stage builds.
                        </li>
                      </ul>
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {[
                        'Next.JS App Router / Pages Router',
                        'TypeScript',
                        'React Query v5',
                        'React Hook Form',
                        'axios',
                        'Tailwind CSS',
                        'Vite',
                        'Vitest',
                        'OKTA',
                        'Zod',
                        'Storybook',
                      ].map((t) => (
                        <TechPill key={t} label={t} />
                      ))}
                    </div>
                  </div>

                  <div>
                    <p className="mb-2 font-body font-semibold text-on-surface">
                      Allwyn Lottery Solutions — NextJS Engineer
                    </p>
                    <p className="mb-4 font-body leading-relaxed text-on-surface-variant">
                      Migrated a legacy application to the latest App Router Next.JS stack, taking ownership of
                      abstracting and modularizing existing logic. Implemented comprehensive unit and integration tests,
                      developed a centralised re-usable error-handling solution and designed an RBAC layer covering both
                      client and server. Collaborated closely with PO and TL on sprint planning, commitment and blocker
                      identification.
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {[
                        'Next.JS App Router',
                        'TypeScript',
                        'React Query v5',
                        'React Hook Form',
                        'axios',
                        'Vitest',
                        'Keycloak JS',
                        'Yup',
                      ].map((t) => (
                        <TechPill key={t} label={t} />
                      ))}
                    </div>
                  </div>

                  <div>
                    <p className="mb-2 font-body font-semibold text-on-surface">
                      Newcross Healthcare — React FE Engineer
                    </p>
                    <p className="mb-4 font-body leading-relaxed text-on-surface-variant">
                      Migrated and refactored a JavaScript codebase to TypeScript while in production. Guided a scrum
                      team to deliver an MVP React product tested at both unit and E2E level. Contributed to a
                      company-wide Component Design System and built the new HR system spanning both React frontend and
                      Java backend.
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {[
                        'React TS',
                        'React Query v5',
                        'React Hook Form',
                        'axios',
                        'Zustand',
                        'Playwright',
                        'Jest',
                        'Keycloak JS',
                        'Yup',
                        'Sentry',
                        'MSW',
                        'KafkaJS',
                        'Styled Components',
                        'Vite',
                      ].map((t) => (
                        <TechPill key={t} label={t} />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ── Netu ── */}
          <div style={slideStyle(visible, CARDS[1].slideDelay)}>
            <div className={`${cardClass} border-outline-variant/20`} {...cardToggleProps('netu')}>
              <div style={contentStyle(visible, CARDS[1].contentDelay)}>
                <CardHeader
                  href="https://www.netugroup.com/"
                  name="Netu"
                  badge="Systems Integration, Business and Technology"
                  badgeColor="text-secondary"
                  period="Mar 2021 — May 2022"
                  periodColor="text-secondary"
                />
              </div>

              <div
                className={`${contentRevealClass} ${selectedId === 'netu' ? '!mt-6 !max-h-[600px] !overflow-y-auto !opacity-100' : ''}`}
              >
                <p className="mb-4 font-label text-sm tracking-widest text-secondary uppercase">Fullstack Developer</p>
                <p className="mb-4 font-body leading-relaxed text-on-surface-variant">
                  Worked as a consultant on the new eJustice product for the Greek Police, migrating a legacy backend
                  MVC codebase to a modern REST architecture while simultaneously building the frontend.
                </p>
                <div className="flex flex-wrap gap-2">
                  {['React TS', 'MUI', 'Java Spring Boot', 'JBoss', 'Oracle DB'].map((t) => (
                    <TechPill key={t} label={t} />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* ── Dataverse ── */}
          <div style={slideStyle(visible, CARDS[2].slideDelay)}>
            <div className={`${cardClass} border-primary/20`} {...cardToggleProps('dataverse')}>
              <div style={contentStyle(visible, CARDS[2].contentDelay)}>
                <CardHeader
                  href="https://www.dataverse.gr/"
                  name="Dataverse Ltd."
                  badge="Management platform of digital and printed documents"
                  badgeColor="text-primary"
                  period="Feb 2020 — March 2021"
                  periodColor="text-primary"
                />
              </div>

              <div
                className={`${contentRevealClass} ${selectedId === 'dataverse' ? '!mt-6 !max-h-[600px] !overflow-y-auto !opacity-100' : ''}`}
              >
                <p className="mb-4 font-label text-sm tracking-widest text-secondary uppercase">
                  Junior Software Engineer
                </p>
                <p className="mb-4 font-body leading-relaxed text-on-surface-variant">
                  Delivered fullstack solutions in small agile teams for public sector clients including EVEA and AADE.
                </p>
                <div className="flex flex-wrap gap-2">
                  {['React JS', 'Java Spring Boot', 'JSP', 'Hibernate', 'MariaDB', 'Oracle DB'].map((t) => (
                    <TechPill key={t} label={t} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
