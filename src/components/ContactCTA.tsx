import { config } from '@/config';

export function ContactCTA() {
  return (
    <section className="mx-auto max-w-7xl px-8 py-24">
      <div className="eustify-between relative flex flex-col items-center gap-12 overflow-hidden rounded-[3rem] bg-gradient-to-r from-surface-container-high to-surface-container p-12 md:flex-row md:p-24">
        <div className="relative z-10 text-center md:text-left">
          <h2 className="mb-4 font-headline text-3xl font-bold text-on-surface md:text-5xl">
            Let&apos;s build something
            <br />
            exceptional together.
          </h2>
          <p className="text-lg text-on-surface-variant">
            I&apos;m always interested in architectural problems and challenges in the modern world.
          </p>
        </div>
        <div className="relative z-10 w-full md:w-auto">
          <a
            href={config.contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center rounded-2xl bg-on-surface px-12 py-5 text-xl font-bold text-surface shadow-xl transition-all hover:bg-primary active:scale-95 md:w-auto"
            aria-label="Connect on LinkedIn"
          >
            Let&apos;s connect!
          </a>
        </div>
        <div className="absolute -right-20 -bottom-20 h-80 w-80 rounded-full bg-primary/20 blur-[100px]" />
      </div>
    </section>
  );
}
