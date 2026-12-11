import avatarImg from '@/assets/avatar.webp';
import { config } from '@/config';

const AVATAR_URL = avatarImg;

export function Hero() {
  return (
    <section
      className="relative flex min-h-screen items-center justify-center overflow-hidden pt-28 hero-glow"
      id="hero"
    >
      {/* Decorative background blobs */}
      <div className="absolute top-1/4 -left-20 h-96 w-96 rounded-full bg-primary/10 blur-[120px]" />
      <div className="absolute -right-20 bottom-1/4 h-96 w-96 rounded-full bg-secondary/10 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-4xl px-8 text-center">
        {/* Avatar */}
        <div className="relative mb-10 inline-block" style={{ animation: 'hero-fade-in 600ms ease-out 100ms both' }}>
          <div className="absolute inset-0 scale-110 rounded-full bg-primary/20 blur-2xl" />
          <div className="relative mx-auto h-32 w-32 rounded-full bg-gradient-to-tr from-primary/50 to-secondary/50 p-1 avatar-glow md:h-40 md:w-40">
            <img
              alt="Georgios Georgiou"
              className="h-full w-full rounded-full border-4 border-surface object-cover grayscale transition-all duration-500 hover:grayscale-0"
              src={AVATAR_URL}
            />
          </div>
        </div>

        <div
          className="mx-auto mb-6 w-fit rounded-full border border-outline-variant/20 bg-surface-container-highest/50 px-4 py-1.5 text-center text-sm font-medium tracking-wider text-secondary uppercase backdrop-blur-md"
          style={{ animation: 'hero-fade-in 600ms ease-out 250ms both' }}
        >
          Available for Engineering &amp; Development Consulting
        </div>

        <h1
          className="mb-6 font-headline text-5xl leading-tight font-bold tracking-tighter text-on-surface sm:text-6xl md:text-8xl"
          style={{ animation: 'hero-fade-in 600ms ease-out 400ms both' }}
        >
          Georgios{' '}
          <span className="bg-gradient-to-br from-primary to-primary-container bg-clip-text text-transparent">
            Georgiou
          </span>
        </h1>

        <p
          className="mx-auto mb-12 max-w-2xl font-body text-xl leading-relaxed font-light text-on-surface-variant md:text-2xl"
          style={{ animation: 'hero-fade-in 600ms ease-out 550ms both' }}
        >
          Software Engineer Tech Lead building seamless, high-performance UIs with the modern JS stack. Catering for Web
          apps to deliver frictionless, delightful UX.
        </p>

        <div
          className="flex flex-col justify-center gap-4 sm:flex-row"
          style={{ animation: 'hero-fade-in 600ms ease-out 700ms both' }}
        >
          <a
            href={config.contact.github}
            target="_blank"
            rel="noopener noreferrer"
            className="mx-auto inline-flex w-fit items-center justify-center rounded-xl bg-gradient-to-br from-primary to-primary-container px-10 py-4 text-lg font-bold text-on-primary transition-all hover:shadow-[0_10px_30px_rgba(45,98,228,0.3)] active:scale-95 sm:mx-0"
          >
            View Projects
          </a>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 flex hidden -translate-x-1/2 flex-col items-center gap-2 opacity-40 lg:flex">
        <span className="font-label text-xs tracking-widest text-outline uppercase">Scroll to explore</span>
        <div className="h-12 w-[1px] bg-gradient-to-b from-primary to-transparent" />
      </div>
    </section>
  );
}
