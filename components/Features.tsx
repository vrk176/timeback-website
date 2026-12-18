"use client";

import { motion } from "framer-motion";
import type { Dictionary } from "@/lib/dictionaries/en";
import { titleGap } from "@/lib/text";

const icons = [
  <svg key="i0" className="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>,
  <svg key="i1" className="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 12H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>,
  <svg key="i2" className="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
  </svg>,
  <svg key="i3" className="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>,
  <svg key="i4" className="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
  </svg>,
  <svg key="i5" className="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
  </svg>,
  <svg key="i6" className="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
  </svg>,
  <svg key="i7" className="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
  </svg>,
  <svg key="i8" className="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
  </svg>,
  <svg key="i9" className="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
  </svg>,
  <svg key="i10" className="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
  </svg>,
  <svg key="i11" className="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z" />
  </svg>,
  <svg key="i12" className="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M8 3l2.5 6.5M16 3l-2.5 6.5M18 15a6 6 0 11-12 0 6 6 0 0112 0zM12 12.5l.8 1.6 1.7.25-1.25 1.2.3 1.7L12 16.45l-1.55.8.3-1.7-1.25-1.2 1.7-.25z" />
  </svg>,
];

const gradients = [
  "gradient-card-violet",   // Daily Limits
  "gradient-card-amber",    // Break Mode
  "gradient-card-midnight", // Schedules
  "gradient-card-lavender", // Location Zones
  "gradient-card-violet",   // Custom Block Screen
  "gradient-card-midnight", // App Lock & Guardian
  "gradient-card-lavender", // Weekly Review
  "gradient-card-amber",    // Prevent App Deletion
  "gradient-card-midnight", // Widgets
  "gradient-card-violet",   // Dark Mode
  "gradient-card-amber",    // One-Minute Setup
  "gradient-card-lavender", // Share TimeBack
  "gradient-card-amber",    // My Medals
];

/** Cards new or changed in v1.6: One-Minute Setup (zone goal), My Medals. */
const newInThisVersion = new Set([10, 12]);

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" as const },
  },
};

/** Decorative globe with a pin on several continents: one zone, many libraries. */
function LibraryGlobe() {
  const pins = [
    [62, 78],
    [104, 58],
    [146, 84],
    [84, 128],
    [136, 136],
  ];
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 200 200"
      fill="none"
      className="mx-auto w-40 shrink-0 md:mx-0 md:w-56 lg:w-64"
    >
      <circle cx="100" cy="100" r="84" className="fill-violet/40 stroke-violet-soft" strokeWidth="2" />
      <g className="stroke-violet-soft/50" strokeWidth="1.5">
        <ellipse cx="100" cy="100" rx="42" ry="84" />
        <path d="M100 16v168M16 100h168M28 58h144M28 142h144" />
      </g>
      {pins.map(([x, y]) => (
        <g key={`${x}-${y}`} transform={`translate(${x} ${y})`}>
          <circle r="15" className="fill-lime/25" />
          <path
            d="M0 11C-5 5-8 1-8-3a8 8 0 1116 0c0 4-3 8-8 14z"
            className="fill-lime"
          />
          <circle cy="-3" r="3" className="fill-midnight" />
        </g>
      ))}
    </svg>
  );
}

export default function Features({
  dict,
  newBadge,
}: {
  dict: Dictionary["features"];
  newBadge: string;
}) {
  return (
    <section id="features" className="scroll-mt-6 py-24 px-6 max-w-7xl mx-auto">
      <motion.div
        className="text-center mb-16"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <span className="inline-block text-brand font-semibold text-sm uppercase tracking-wider mb-3">
          {dict.eyebrow}
        </span>
        <h2 className="text-4xl md:text-5xl font-black text-ink mb-4">
          {dict.titlePart1}{titleGap(dict.titlePart1)}
          <span className="text-brand">{dict.titleHighlight}</span>
        </h2>
        <p className="text-lg text-text-secondary max-w-2xl mx-auto">
          {dict.subtitle}
        </p>
      </motion.div>

      {/* Announced, not shipped yet: kept out of `items` so the JSON-LD
          featureList only names features people can use today. */}
      <motion.div
        className="scene-midnight relative mb-6 flex flex-col gap-8 overflow-hidden rounded-3xl p-7 md:flex-row md:items-center md:gap-12 md:p-12"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex-1">
          <span className="inline-block rounded-full bg-lime px-3 py-1 text-xs font-bold text-midnight">
            {dict.upcoming.badge}
          </span>
          <h3 className="mt-4 text-2xl md:text-4xl font-black text-white text-balance">
            {dict.upcoming.title}
          </h3>
          <p className="mt-4 max-w-2xl leading-relaxed text-white/85">
            {dict.upcoming.description}
          </p>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/70">
            {dict.upcoming.note}
          </p>
        </div>
        <LibraryGlobe />
      </motion.div>

      <motion.div
        className="flex flex-wrap justify-center gap-6"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        {dict.items.map((feature, i) => (
          <motion.div
            key={feature.title}
            variants={cardVariants}
            className="group relative w-full md:w-[calc(50%-0.75rem)] lg:w-[calc(25%-1.125rem)] bg-card-bg rounded-3xl p-7 shadow-[0_1px_2px_rgba(45,28,76,0.04)] ring-1 ring-ink/[0.06] hover:shadow-[0_24px_48px_-24px_rgba(45,28,76,0.35)] transition-all duration-300 hover:-translate-y-1"
          >
            {newInThisVersion.has(i) && (
              <span className="absolute right-5 top-5 rounded-full bg-lime px-2.5 py-0.5 text-[11px] font-bold text-midnight">
                {newBadge}
              </span>
            )}
            <div
              className={`w-14 h-14 ${gradients[i]} rounded-2xl flex items-center justify-center mb-5 shadow-lg shadow-violet/20 group-hover:scale-110 transition-transform duration-300`}
            >
              {icons[i]}
            </div>
            <h3 className="text-xl font-bold text-ink mb-2">
              {feature.title}
            </h3>
            <p className="text-text-secondary leading-relaxed">
              {feature.description}
            </p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
