export type Feature = {
  /** Iconify id (Solar Linear set) rendered in gold. */
  icon: string;
  title: string;
  description: string;
  /** Responsive grid-span utilities for asymmetric layout. */
  span?: string;
  /** Scroll-reveal stagger in ms. */
  delay?: number;
};

/**
 * The "How it works" feature cards. Order and span classes reproduce the
 * asymmetric grid from the original mockup.
 */
export const features: Feature[] = [
  {
    icon: "solar:archive-linear",
    title: "Void Post",
    description: "Write it. Send it. It disappears forever.",
    delay: 0,
  },
  {
    icon: "solar:flame-linear",
    title: "Timed Burn",
    description: "Your words stay for 24 hours, then dissolve.",
    delay: 100,
  },
  {
    icon: "solar:letter-linear",
    title: "Letter to No One",
    description:
      "Write to someone who'll never read it. That's the point.",
    span: "md:col-span-2 lg:col-span-1",
    delay: 200,
  },
  {
    icon: "solar:soundwave-linear",
    title: "Echo Wall",
    description:
      "Others can silently acknowledge what you wrote — no comments, no judgment, just a quiet signal you were seen.",
    span: "md:col-span-2 lg:col-span-1",
    delay: 0,
  },
  {
    icon: "solar:microphone-2-linear",
    title: "Voice Drop",
    description:
      "Speak it instead of typing it. Let the air carry it. Gone forever after it plays once.",
    span: "md:col-span-2 lg:col-span-2",
    delay: 100,
  },
];
