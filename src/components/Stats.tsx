import { useEffect, useRef, useState } from 'react';

const STATS = [
  { value: '6+', label: 'Years of Experience' },
  { value: '3+', label: 'Certifications' },
  { value: '5+', label: 'Companies Worked With' },
];

const DELAYS = ['delay-0', 'delay-150', 'delay-300'] as const;

export function Stats() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.3 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="flex min-h-[30vh] items-center justify-center bg-surface py-20">
      <div className="flex w-full max-w-7xl items-center justify-center px-8">
        <div className="grid w-full grid-cols-1 justify-items-center gap-12 sm:grid-cols-3">
          {STATS.map((stat, i) => (
            <div key={stat.label} className="flex flex-col items-center text-center">
              <div
                className={`mb-2 font-headline text-4xl font-bold text-primary transition-all duration-700 ease-out md:text-5xl ${DELAYS[i]} ${visible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}
              >
                {stat.value}
              </div>
              <div className="font-label text-sm tracking-widest text-on-surface-variant uppercase">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
