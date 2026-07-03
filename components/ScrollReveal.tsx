"use client";

import {
  useEffect,
  useRef,
  type ElementType,
  type ReactNode,
} from "react";

type ScrollRevealProps = {
  children: ReactNode;
  /** Stagger the entrance by N milliseconds. */
  delay?: number;
  /** Element to render as (default: div). */
  as?: ElementType;
  className?: string;
};

/**
 * Reveals its children with a slow (1200ms) fade + upward translate the first
 * time they scroll into view, matching the original IntersectionObserver
 * behavior (0.15 threshold, observe-once). The hidden/visible states live in
 * the `.reveal` / `.is-visible` utilities in globals.css, which also respect
 * prefers-reduced-motion.
 */
export default function ScrollReveal({
  children,
  delay = 0,
  as: Tag = "div",
  className = "",
}: ScrollRevealProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      className={`reveal ${className}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </Tag>
  );
}
