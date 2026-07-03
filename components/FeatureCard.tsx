"use client";

import { Icon } from "@iconify/react";
import ScrollReveal from "./ScrollReveal";
import type { Feature } from "@/lib/features";

/**
 * A single translucent feature card: gold 1.5px-stroke icon, serif title, and
 * muted description. Wrapped in <ScrollReveal> so each card fades in on scroll,
 * and carries an optional responsive grid span for the asymmetric layout.
 */
export default function FeatureCard({
  icon,
  title,
  description,
  span = "",
  delay = 0,
}: Feature) {
  return (
    <ScrollReveal
      delay={delay}
      className={`group rounded-sm border border-white/[0.03] bg-white/[0.015] p-card transition-all duration-700 hover:border-white/[0.06] hover:bg-white/[0.025] ${span}`}
    >
      <Icon
        icon={icon}
        className="mb-6 block text-2xl text-accent/90"
        style={{ strokeWidth: 1.5 }}
      />
      <h3 className="mb-3 font-serif text-lg font-medium tracking-tight text-gray-200">
        {title}
      </h3>
      <p className="text-xs leading-relaxed font-normal text-text-secondary sm:text-sm">
        {description}
      </p>
    </ScrollReveal>
  );
}
