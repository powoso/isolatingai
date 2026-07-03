import Link from "next/link";
import AmbientBackground from "./AmbientBackground";
import ScrollReveal from "./ScrollReveal";
import Footer from "./Footer";

type PageShellProps = {
  title: string;
  /** Optional short line under the title. */
  intro?: string;
  children: React.ReactNode;
};

/**
 * Shared shell for content pages (about, privacy, terms): the ambient
 * background, a back link home, a serif page title, and the footer. Keeps the
 * void aesthetic consistent across secondary pages.
 */
export default function PageShell({ title, intro, children }: PageShellProps) {
  return (
    <>
      <AmbientBackground />

      <main className="relative z-10 flex-grow px-6 pb-32 pt-24 sm:pt-32">
        <article className="mx-auto w-full max-w-2xl">
          <ScrollReveal>
            <Link
              href="/"
              className="mb-16 inline-flex items-center gap-2 border-b border-white/10 pb-1 text-xs font-medium text-text-secondary transition-colors duration-500 hover:border-accent/40 hover:text-accent"
            >
              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M20 12H4M10 6l-6 6 6 6" />
              </svg>
              Back
            </Link>

            <h1 className="mb-4 font-serif text-3xl font-medium leading-tight tracking-tight text-heading sm:text-4xl md:text-5xl">
              {title}
            </h1>

            {intro ? (
              <p className="mb-12 text-sm font-light leading-relaxed text-text-secondary sm:text-base">
                {intro}
              </p>
            ) : (
              <div className="mb-12" />
            )}
          </ScrollReveal>

          <ScrollReveal
            delay={150}
            className="space-y-6 text-sm font-normal leading-relaxed text-text-primary sm:text-base [&_a]:text-accent [&_a]:underline-offset-4 hover:[&_a]:underline [&_h2]:mb-3 [&_h2]:mt-12 [&_h2]:font-serif [&_h2]:text-xl [&_h2]:font-medium [&_h2]:tracking-tight [&_h2]:text-heading"
          >
            {children}
          </ScrollReveal>
        </article>
      </main>

      <Footer />
    </>
  );
}
