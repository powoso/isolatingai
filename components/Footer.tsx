import Link from "next/link";
import ScrollReveal from "./ScrollReveal";

const links = [
  { href: "/about", label: "About" },
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
];

/**
 * Three-part footer (brand | links | copyright) differentiated from the scroll
 * area by a subtle backdrop blur and slightly higher-opacity surface.
 */
export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/[0.03] bg-void/80 px-6 py-12 backdrop-blur-sm">
      <ScrollReveal className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-8 md:flex-row">
        <div className="font-serif text-sm font-normal tracking-tighter text-text-primary">
          isolating.ai
        </div>

        <nav className="flex gap-8 text-xs font-normal text-text-secondary">
          {links.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className="transition-colors duration-300 hover:text-text-primary"
            >
              {label}
            </Link>
          ))}
        </nav>

        <div className="text-xs font-normal text-text-secondary">
          © A quiet space.
        </div>
      </ScrollReveal>
    </footer>
  );
}
