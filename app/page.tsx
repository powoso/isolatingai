import Link from "next/link";
import AmbientBackground from "@/components/AmbientBackground";
import ScrollReveal from "@/components/ScrollReveal";
import FeatureCard from "@/components/FeatureCard";
import Footer from "@/components/Footer";
import { features } from "@/lib/features";

export default function Home() {
  return (
    <>
      <AmbientBackground />

      <main className="relative z-10 flex-grow">
        {/* 1. Hero */}
        <section className="flex min-h-screen flex-col items-center justify-center px-6 pb-32 pt-20">
          <div className="mx-auto flex w-full max-w-4xl flex-col items-center text-center">
            <ScrollReveal
              as="h1"
              className="mb-8 font-serif text-4xl font-medium leading-tight tracking-tight text-heading sm:text-5xl md:text-6xl"
            >
              A place to let go.
              <br />
              No one has to know.
            </ScrollReveal>

            <ScrollReveal
              as="p"
              delay={150}
              className="mb-12 max-w-xl text-sm font-normal leading-relaxed text-text-secondary sm:text-base sm:font-light md:text-lg"
            >
              Anonymous. No accounts tied to your identity. No replies unless you
              want them. Just release.
            </ScrollReveal>

            <ScrollReveal delay={300}>
              <button
                type="button"
                className="inline-flex items-center justify-center rounded-sm border border-accent/20 bg-accent/[0.04] px-8 py-3.5 text-sm font-medium tracking-wide text-accent transition-all duration-500 hover:border-accent/40 hover:bg-accent/[0.08]"
              >
                Let it out
              </button>
            </ScrollReveal>
          </div>
        </section>

        {/* 2. How it works */}
        <section className="mx-auto max-w-6xl px-6 py-24 sm:py-32">
          <h2 className="sr-only">How it works</h2>
          <div className="grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <FeatureCard key={feature.title} {...feature} />
            ))}
          </div>
        </section>

        {/* 3. Trust statement */}
        <section className="flex items-center justify-center px-6 py-24 sm:py-32">
          <ScrollReveal className="w-full max-w-2xl text-center">
            <blockquote className="font-serif text-xl font-light italic leading-relaxed tracking-tight text-text-primary sm:text-2xl md:text-3xl">
              &ldquo;You don&rsquo;t have to trust a person here.
              <br className="hidden sm:block" />
              You just have to be honest for a minute.&rdquo;
            </blockquote>
          </ScrollReveal>
        </section>

        {/* 4. About teaser */}
        <section className="px-6 pb-32 pt-16">
          <ScrollReveal className="mx-auto max-w-xl border-t border-white/[0.03] pt-20 text-center">
            <p className="mb-8 text-sm font-normal leading-relaxed text-text-secondary md:text-base md:font-light">
              Behind the void is a quiet belief that none of us are meant to
              carry everything alone. There is a reason this space exists.
            </p>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 border-b border-white/10 pb-1 text-xs font-medium text-text-secondary transition-colors duration-500 hover:border-accent/40 hover:text-accent"
            >
              Read my story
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
                <path d="M4 12h16M14 6l6 6-6 6" />
              </svg>
            </Link>
          </ScrollReveal>
        </section>
      </main>

      <Footer />
    </>
  );
}
