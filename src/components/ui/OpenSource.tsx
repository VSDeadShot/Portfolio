"use client";

import { motion } from "framer-motion";
import { ExternalLink, GitMerge } from "lucide-react";
import BlurText from "./BlurText";

interface Contribution {
  title: string;
  status: string;
  description: string;
  tags: string[];
  link: string;
  linkLabel: string;
}

// Add a contribution by adding one object here.
const contributions: Contribution[] = [
  {
    title: "Jenkins Pipeline DORA Metrics Plugin",
    status: "Merged, December 2026",
    description: "Added a numeric raw_value field to every ranking and stage row in the plugin's API, so scripts can read the numbers without parsing text like \"1m 20s\". Included tests and docs.",
    tags: ["Java", "Jenkins", "REST API"],
    link: "https://github.com/jenkinsci/pipeline-dora-metrics-plugin/pull/124",
    linkLabel: "View PR #124",
  },
];

export function OpenSource() {
  return (
    <section aria-label="Open Source">
      <div className="text-center mb-12 space-y-4 flex flex-col items-center">
        <BlurText
          text="Open Source"
          className="text-3xl md:text-4xl font-bold"
          animateBy="letters"
          delay={50}
        />
        <BlurText
          text="Contributions I've made to other people's projects."
          className="text-muted-foreground max-w-2xl mx-auto text-lg justify-center"
          animateBy="words"
          delay={30}
        />
      </div>

      <div className="space-y-6">
        {contributions.map((contribution) => (
          <ContributionCard key={contribution.link} contribution={contribution} />
        ))}
      </div>
    </section>
  );
}

function ContributionCard({ contribution }: { contribution: Contribution }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="rounded-3xl bg-white/5 border border-white/5 shadow-2xl shadow-black/50 p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-primary/10 text-primary">
            <GitMerge size={20} />
          </div>
          <span className="px-2 py-1 text-xs font-medium rounded-xl bg-primary/20 text-purple-300 border border-primary/20">
            {contribution.status}
          </span>
        </div>
        <a
          href={contribution.link}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 text-sm text-muted-foreground hover:text-white transition-colors"
        >
          {contribution.linkLabel} <ExternalLink size={16} />
        </a>
      </div>

      <h3 className="mb-2 text-xl font-bold">{contribution.title}</h3>
      <p className="mb-4 text-sm text-muted-foreground">{contribution.description}</p>

      <div className="flex flex-wrap gap-2">
        {contribution.tags.map((tag) => (
          <span
            key={tag}
            className="px-2 py-1 text-xs font-medium rounded-xl bg-white/5 text-gray-300 border border-white/5"
          >
            {tag}
          </span>
        ))}
      </div>
    </motion.div>
  );
}
