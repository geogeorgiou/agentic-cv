import { useEffect, useRef, useState } from 'react';

import techStackBg from '@/assets/techstack-bg.webp';
import { useIsDesktop } from '@/hooks/useIsDesktop';

const BACKGROUND_IMG = techStackBg;

const BACKEND_SKILLS = ['Node.js / NestJS', 'Java / Spring Boot', 'SQL', 'Hibernate'];
const FRONTEND_SKILLS = [
  'React / Next.js',
  'TypeScript / ESNext',
  'Redux / Zustand',
  'TanStack Query',
  'Tailwind / SCSS / CSS Modules',
  'Framer Motion',
  'Vitest / Jest / Playwright',
];
const PIPELINE_SKILLS = ['Docker / Kubernetes', 'GitHub / GitLab Actions'];

const FLIP_DURATION = 1300;

const CARD_CONFIG = [
  { flipDelay: 0, color: '#b5c4ff', icon: 'dns', iconColor: 'text-primary' },
  { flipDelay: 220, color: '#d0bcff', icon: 'devices', iconColor: 'text-secondary' },
  { flipDelay: 440, color: '#ffb59b', icon: 'rocket_launch', iconColor: 'text-tertiary' },
] as const;

// Shared SVG turbulence filter — same technique as the CodePen
function TurbulenceFilter() {
  return (
    <svg className="absolute h-0 w-0 overflow-hidden" aria-hidden="true">
      <defs>
        <filter id="electric-turbulence" colorInterpolationFilters="sRGB" x="-20%" y="-20%" width="140%" height="140%">
          <feTurbulence type="turbulence" baseFrequency="0.02" numOctaves="10" result="noise1" seed="1" />
          <feOffset in="noise1" dx="0" dy="0" result="offsetNoise1">
            <animate attributeName="dy" values="700; 0" dur="6s" repeatCount="indefinite" calcMode="linear" />
          </feOffset>
          <feTurbulence type="turbulence" baseFrequency="0.02" numOctaves="10" result="noise2" seed="1" />
          <feOffset in="noise2" dx="0" dy="0" result="offsetNoise2">
            <animate attributeName="dy" values="0; -700" dur="6s" repeatCount="indefinite" calcMode="linear" />
          </feOffset>
          <feTurbulence type="turbulence" baseFrequency="0.02" numOctaves="10" result="noise1" seed="2" />
          <feOffset in="noise1" dx="0" dy="0" result="offsetNoise3">
            <animate attributeName="dx" values="490; 0" dur="6s" repeatCount="indefinite" calcMode="linear" />
          </feOffset>
          <feTurbulence type="turbulence" baseFrequency="0.02" numOctaves="10" result="noise2" seed="2" />
          <feOffset in="noise2" dx="0" dy="0" result="offsetNoise4">
            <animate attributeName="dx" values="0; -490" dur="6s" repeatCount="indefinite" calcMode="linear" />
          </feOffset>
          <feComposite in="offsetNoise1" in2="offsetNoise2" result="part1" />
          <feComposite in="offsetNoise3" in2="offsetNoise4" result="part2" />
          <feBlend in="part1" in2="part2" mode="color-dodge" result="combinedNoise" />
          <feDisplacementMap
            in="SourceGraphic"
            in2="combinedNoise"
            scale="30"
            xChannelSelector="R"
            yChannelSelector="B"
          />
        </filter>
      </defs>
    </svg>
  );
}

// Shared border layers — used by both the post-flip animation and the hover state
function ElectricBorderLayers({ color }: { color: string }) {
  return (
    <>
      <div className="absolute inset-0 rounded-[2rem]" style={{ border: `2px solid ${color}55` }} />
      <div
        className="absolute rounded-[2rem]"
        style={{ inset: '-2px', border: `2px solid ${color}`, filter: 'url(#electric-turbulence)' }}
      />
      <div
        className="absolute inset-0 rounded-[2rem]"
        style={{ border: `2px solid ${color}99`, filter: 'blur(1px)' }}
      />
      <div className="absolute inset-0 rounded-[2rem]" style={{ border: `2px solid ${color}`, filter: 'blur(5px)' }} />
      <div
        className="absolute inset-0 rounded-[2rem]"
        style={{
          background: 'linear-gradient(-30deg, white, transparent 30%, transparent 70%, white)',
          filter: 'blur(10px)',
          transform: 'scale(1.1)',
          mixBlendMode: 'overlay',
          opacity: 0.5,
        }}
      />
      <div
        className="absolute -z-10 rounded-[2rem]"
        style={{
          inset: '-4px',
          background: `linear-gradient(-30deg, ${color}, transparent, ${color})`,
          filter: 'blur(10px)',
          transform: 'scale(1.08)',
          opacity: 0.35,
        }}
      />
    </>
  );
}

// Animated version — fires after flip, runs one turbulence cycle then fades
function ElectricBorder({ color, appearDelay }: { color: string; appearDelay: number }) {
  return (
    <div
      className="pointer-events-none absolute inset-0 z-10 rounded-[2rem]"
      style={{ animation: `electric-appear 5s ease-in-out ${appearDelay}ms both` }}
    >
      <ElectricBorderLayers color={color} />
    </div>
  );
}

interface PokerCardProps {
  index: number;
  visible: boolean;
  front: React.ReactNode;
  badge?: React.ReactNode;
}

function PokerCard({ index, visible, front, badge }: PokerCardProps) {
  const { flipDelay, color, icon, iconColor } = CARD_CONFIG[index];
  const electricDelay = flipDelay + FLIP_DURATION;
  const [hovered, setHovered] = useState(false);
  const isDesktop = useIsDesktop();

  // On mobile: show front immediately, no flip, no electric effects
  if (!isDesktop) {
    return (
      <div className="relative">
        {front}
        {badge}
      </div>
    );
  }

  return (
    <div
      className="relative transition-transform duration-300 [perspective:1200px]"
      style={{ transform: hovered ? 'translateY(-8px)' : 'translateY(0)' }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Card inner — rotates in 3D space */}
      <div
        className="relative [transform-style:preserve-3d]"
        style={{
          transform: visible ? undefined : 'rotateY(180deg)',
          animation: visible
            ? `poker-flip ${FLIP_DURATION}ms cubic-bezier(0.4, 0, 0.2, 1) ${flipDelay}ms both`
            : 'none',
        }}
      >
        {/* ── Front face — full card content ── */}
        <div className="[backface-visibility:hidden]">{front}</div>

        {/* ── Back face — face-down, icon only ── */}
        <div className="absolute inset-0 [transform:rotateY(180deg)] [backface-visibility:hidden]">
          <div
            className="flex h-full flex-col items-center justify-center overflow-hidden rounded-[2rem] border border-outline-variant/20 glass-card"
            style={{ minHeight: '200px' }}
          >
            <div
              className="absolute inset-0 opacity-[0.04]"
              style={{
                backgroundImage: `repeating-linear-gradient(45deg, ${color} 0, ${color} 1px, transparent 0, transparent 50%)`,
                backgroundSize: '12px 12px',
              }}
            />
            <span className={`absolute top-4 left-4 text-sm opacity-30 material-symbols-outlined ${iconColor}`}>
              {icon}
            </span>
            <span
              className={`absolute right-4 bottom-4 text-sm opacity-30 material-symbols-outlined ${iconColor} rotate-180`}
            >
              {icon}
            </span>
            <div
              className="relative flex h-20 w-20 items-center justify-center rounded-2xl"
              style={{ background: `${color}18`, boxShadow: `0 0 30px 8px ${color}22` }}
            >
              <div className="absolute inset-0 rounded-2xl blur-xl" style={{ background: `${color}30` }} />
              <span
                className={`relative z-10 text-5xl material-symbols-outlined ${iconColor}`}
                style={{ fontVariationSettings: "'FILL' 1", filter: `drop-shadow(0 0 8px ${color}88)` }}
              >
                {icon}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Post-flip electric border — animated, one cycle */}
      {visible && <ElectricBorder color={color} appearDelay={electricDelay} />}

      {/* Hover electric border — CSS transition, stays while hovered */}
      <div
        className="pointer-events-none absolute inset-0 z-10 rounded-[2rem]"
        style={{ opacity: hovered ? 1 : 0, transition: 'opacity 0.3s ease' }}
      >
        <ElectricBorderLayers color={color} />
      </div>

      {/* Badge — sits above the electric border for depth */}
      {badge}
    </div>
  );
}

export function TechStack() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.15 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="relative overflow-x-hidden py-32" id="tech-stack">
      <TurbulenceFilter />

      <div className="pointer-events-none absolute top-0 right-0 h-full w-full opacity-5">
        <img className="h-full w-full object-cover" src={BACKGROUND_IMG} alt="" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-8">
        <div className="mb-20 text-center">
          <h2 className="mb-6 font-headline text-4xl font-bold tracking-tight text-on-surface md:text-5xl">
            Technical Expertise
          </h2>
          <p className="mx-auto max-w-xl text-lg text-on-surface-variant">
            Engineering toolkit optimized for performance, scalability, and developer experience.
          </p>
        </div>

        <div className="grid grid-cols-1 items-start gap-8 md:grid-cols-3">
          {/* ── Backend ── */}
          <PokerCard
            index={0}
            visible={visible}
            front={
              <div className="flex flex-col rounded-[2rem] border border-outline-variant/10 p-8 glass-card transition-transform duration-300">
                <div className="mb-8 flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                    <span className="text-primary material-symbols-outlined">dns</span>
                  </div>
                  <h3 className="font-headline text-xl font-bold">Backend</h3>
                </div>
                <ul className="space-y-4">
                  {BACKEND_SKILLS.map((skill) => (
                    <li key={skill} className="flex items-center gap-3 text-on-surface-variant">
                      <span
                        className="text-sm text-primary material-symbols-outlined"
                        style={{ fontVariationSettings: "'FILL' 1" }}
                      >
                        check_circle
                      </span>
                      <span className="font-body">{skill}</span>
                    </li>
                  ))}
                </ul>
              </div>
            }
          />

          {/* ── Frontend ── */}
          <PokerCard
            index={1}
            visible={visible}
            badge={
              <div className="absolute -top-4 right-7 z-20 rounded-full bg-primary px-5 py-1.5 text-xs font-bold tracking-[0.2em] text-on-primary uppercase shadow-lg">
                Mastery
              </div>
            }
            front={
              <div className="flex flex-col rounded-[2rem] border border-outline-variant/10 p-8 glass-card transition-transform duration-300">
                <div className="mb-10 flex items-center gap-6">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-secondary/20">
                    <span className="text-4xl text-secondary material-symbols-outlined">devices</span>
                  </div>
                  <div>
                    <h3 className="font-headline text-3xl font-bold">Frontend</h3>
                    <p className="mt-1 font-label text-sm tracking-widest text-on-surface-variant uppercase">
                      Core Specialization
                    </p>
                  </div>
                </div>
                <ul className="space-y-4">
                  {FRONTEND_SKILLS.map((skill) => (
                    <li key={skill} className="flex items-center gap-3 text-on-surface-variant">
                      <span
                        className="text-base text-secondary material-symbols-outlined"
                        style={{ fontVariationSettings: "'FILL' 1" }}
                      >
                        check_circle
                      </span>
                      <span className="font-body font-medium">{skill}</span>
                    </li>
                  ))}
                </ul>
              </div>
            }
          />

          {/* ── Pipelines ── */}
          <PokerCard
            index={2}
            visible={visible}
            front={
              <div className="flex flex-col rounded-[2rem] border border-outline-variant/10 p-8 glass-card transition-transform duration-300">
                <div className="mb-8 flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-tertiary/10">
                    <span className="text-tertiary material-symbols-outlined">rocket_launch</span>
                  </div>
                  <h3 className="font-headline text-xl font-bold">Pipelines</h3>
                </div>
                <ul className="space-y-4">
                  {PIPELINE_SKILLS.map((skill) => (
                    <li key={skill} className="flex items-center gap-3 text-on-surface-variant">
                      <span
                        className="text-sm text-tertiary material-symbols-outlined"
                        style={{ fontVariationSettings: "'FILL' 1" }}
                      >
                        check_circle
                      </span>
                      <span className="font-body">{skill}</span>
                    </li>
                  ))}
                </ul>
              </div>
            }
          />
        </div>
      </div>
    </section>
  );
}
