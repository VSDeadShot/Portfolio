"use client";

import { motion, useMotionTemplate, useMotionValue } from "framer-motion";
import { Github, ExternalLink, Folder } from "lucide-react";
import { MouseEvent } from "react";

const projects = [
  {
    title: "Task Scheduler",
    description: "A work-stealing thread pool library built in C++20, with per-worker deques, a future-based submit() API, and graceful drain-on-stop. Built test-first with GoogleTest and tested under ThreadSanitizer with both g++ and clang++.",
    tags: ["C++20", "Concurrency", "GoogleTest", "ThreadSanitizer"],
    github: "https://github.com/VSDeadShot/task-scheduler",
    demo: "https://github.com/VSDeadShot/task-scheduler",
  },
  {
    title: "Second-Brain Search",
    description: "A Python CLI that answers questions about my own projects with citations — RAG over READMEs, docs and git history using Gemini embeddings and ChromaDB, with an eval suite of no-answer traps. Also runs as an MCP server for Claude Code and Desktop; private repos stay hidden and the server fails closed.",
    tags: ["Python", "RAG", "MCP", "Gemini API", "ChromaDB"],
    github: "https://github.com/VSDeadShot/second-brain-search",
    demo: "https://github.com/VSDeadShot/second-brain-search",
  },
  {
    title: "Bixby PC Navigator",
    description: "An advanced two-way bridge transforming Samsung's Bixby into a local AI orchestrator. Features secure local Node.js server relays, Google Gemini 2.5 LLM integration, and context-aware screen reading.",
    tags: ["Node.js", "Python", "Google Gemini 2.5", "Bixby"],
    github: "https://github.com/VSDeadShot/Bixby-PC-Navigator",
    demo: "https://github.com/VSDeadShot/Bixby-PC-Navigator",
  },
  {
    title: "After-Build Quiz",
    status: "In Progress",
    description: "A Claude Code plugin that asks three questions about each non-trivial commit: why it was done, the CS concept behind it, and an explain-it-back. Questions are grounded in the actual diff, and answers are graded by a separate model call that never sees the chat.",
    tags: ["TypeScript", "Claude Code", "Plugin"],
    github: "https://github.com/VSDeadShot/after-build-quiz",
    demo: "https://github.com/VSDeadShot/after-build-quiz",
  },
  {
    title: "FluxBudget",
    description: "A beautifully designed personal finance tracker built with Electron and React. Features full dashboard analytics, a bucketing budget system, and offline-first local storage.",
    tags: ["React 18", "Electron", "Tailwind CSS", "Recharts"],
    github: "https://github.com/VSDeadShot/FluxBudget",
    demo: "https://github.com/VSDeadShot/FluxBudget",
  },
  {
    title: "OmniTask",
    description: "A centralized, developer-focused task manager featuring a premium React dashboard and a global CLI for seamlessly managing to-dos across multiple projects.",
    tags: ["React 19", "Express.js", "Vite", "CLI"],
    github: "https://github.com/VSDeadShot/OmniTask",
    demo: "https://github.com/VSDeadShot/OmniTask",
  },
  {
    title: "Portfolio",
    description: "My personal developer portfolio built with Next.js and Framer Motion, featuring a sleek, premium Samsung One UI inspired aesthetic.",
    tags: ["Next.js 16", "TypeScript", "Tailwind CSS", "Framer Motion"],
    github: "https://github.com/VSDeadShot/Portfolio",
    demo: "https://vedanshsharma.dev",
  },
  {
    title: "University RDBMS",
    description: "A comprehensive Relational Database Management System built to efficiently manage university administration, student records, and academic data.",
    tags: ["TypeScript", "SQL", "Database Management"],
    github: "https://github.com/VSDeadShot/university-rdbms",
    demo: "https://github.com/VSDeadShot/university-rdbms",
  },
  {
    title: "DSA Problem Tracker",
    description: "A full-stack spaced repetition app built to help students retain Data Structures and Algorithms problems via an integrated SM-2 algorithm.",
    tags: ["Next.js 16", "TypeScript", "PostgreSQL", "Supabase"],
    github: "https://github.com/VSDeadShot/DSA-Tracker",
    demo: "https://trackingdsa.vercel.app",
  },
  {
    title: "Macro Tracker",
    description: "A photo-based macro tracker for vegetarian meal logging, using AI vision to estimate protein, carbs, and calories.",
    tags: ["Next.js 16", "Prisma", "TypeScript", "Tailwind CSS"],
    github: "https://github.com/VSDeadShot/macro-tracker",
    demo: "https://macro-tracker-livid.vercel.app",
  },
  {
    title: "NowBrief",
    description: "A browser extension that replaces your new tab page with a personal daily dashboard, pulling live data from your own projects, GitHub, news, and weather.",
    tags: ["React 19", "Vite", "Tailwind CSS", "Browser Extension"],
    github: "https://github.com/VSDeadShot/now-brief",
    demo: "https://github.com/VSDeadShot/now-brief",
  },
  {
    title: "Commit Gen",
    description: "A CLI tool, published on npm, that generates Conventional Commit messages from staged git diffs using a local LLM via Ollama or the cloud-based Gemini API. Streams responses token by token and can auto-trigger on git commit via a git hook.",
    tags: ["Node.js", "CLI", "Ollama", "Gemini API"],
    github: "https://github.com/VSDeadShot/commit-gen",
    demo: "https://www.npmjs.com/package/@vedanshsharma/commit-gen",
  },
  {
    title: "Watch Next",
    description: "A full-stack watch-history recommender that unifies Netflix and YouTube viewing data via import, surfacing availability-filtered \"what to watch next\" suggestions to cut decision paralysis.",
    tags: ["FastAPI", "SQLAlchemy", "PostgreSQL", "Next.js", "Tailwind CSS"],
    github: "https://github.com/VSDeadShot/watch-next",
    demo: "https://github.com/VSDeadShot/watch-next",
  },
  {
    title: "Interview Prep Flashcards",
    description: "Spaced-repetition (SM-2) flashcards for CS-fundamentals interview prep — Spring Boot backend with a native Android client, offline-first sync, and AI-assisted card generation via the Gemini API.",
    tags: ["Java", "Spring Boot", "Android", "PostgreSQL", "Gemini API"],
    github: "https://github.com/VSDeadShot/interview-flashcards",
    demo: "https://github.com/VSDeadShot/interview-flashcards",
  },
  {
    title: "Ask Vedansh",
    description: "An interactive portfolio where you pick a question, or type your own, and get a real story from one of my projects. Fully static: a keyword matcher picks the story, with no backend, database or API keys.",
    tags: ["Next.js 16", "TypeScript", "Tailwind CSS"],
    github: "https://github.com/VSDeadShot/ask-vedansh",
    demo: "https://ask-vedansh.vercel.app",
  },
];

import BlurText from "./BlurText";

export function Projects({ limit }: { limit?: number }) {
  const displayProjects = limit ? projects.slice(0, limit) : projects;

  return (
    <div className="w-full">
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {displayProjects.map((project, index) => (
          <ProjectCard key={index} project={project} index={index} />
        ))}
      </div>
    </div>
  );
}

function ProjectCard({ project, index }: { project: any, index: number }) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function handleMouseMove({ currentTarget, clientX, clientY }: MouseEvent) {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      className="group relative rounded-3xl bg-white/5 border border-white/5 shadow-2xl shadow-black/50 overflow-hidden transition-transform duration-300 hover:-translate-y-2"
    >
      {/* Spotlight Effect */}
      <motion.div
        className="pointer-events-none absolute -inset-px rounded-3xl opacity-0 transition duration-300 group-hover:opacity-100"
        style={{
          background: useMotionTemplate`
            radial-gradient(
              650px circle at ${mouseX}px ${mouseY}px,
              rgba(255,255,255,0.1),
              transparent 80%
            )
          `,
        }}
      />
      
      {/* Content Container */}
      <div className="relative h-full flex flex-col p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-primary/10 text-primary">
              <Folder size={20} />
            </div>
            {project.status && (
              <span className="px-2 py-1 text-xs font-medium rounded-xl bg-primary/20 text-purple-300 border border-primary/20">
                {project.status}
              </span>
            )}
          </div>
          <div className="flex gap-3">
            <a 
              href={project.github} 
              target="_blank" 
              className="text-muted-foreground hover:text-white transition-colors"
            >
              <Github size={20} />
            </a>
            {project.demo !== project.github && (
              <a
                href={project.demo}
                target="_blank"
                className="text-muted-foreground hover:text-white transition-colors"
              >
                <ExternalLink size={20} />
              </a>
            )}
          </div>
        </div>

        <div className="mb-2">
            <BlurText
                text={project.title}
                className="text-xl font-bold group-hover:text-primary transition-colors"
                animateBy="letters"
                delay={30}
            />
        </div>

        <div className="mb-4 flex-1">
             <BlurText
                text={project.description}
                className="text-sm text-muted-foreground"
                animateBy="words"
                delay={35}
            />
        </div>

        <div className="flex flex-wrap gap-2 mt-auto">
          {project.tags.map((tag: string) => (
            <span 
              key={tag} 
              className="px-2 py-1 text-xs font-medium rounded-xl bg-white/5 text-gray-300 border border-white/5"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
