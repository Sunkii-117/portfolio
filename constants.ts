// Copyright Ayush Singh 2021,2022. All Rights Reserved.
// Project: folio
// Author contact: https://www.linkedin.com/in/alphaayush/
// This file is licensed under the MIT License.
// License text available at https://opensource.org/licenses/MIT

export const METADATA = {
  title: "Portfolio | Sami Mian",
  description:
    "CS + Applied Math student at Stony Brook. I build full-stack, AI-powered, and research-focused software — from fantasy sports platforms to phonetics research tools.",
  siteUrl: "https://samimian.dev/",
};

export const MENULINKS = [
  {
    name: "Home",
    ref: "home",
  },
  {
    name: "Works",
    ref: "works",
  },
  {
    name: "Skills",
    ref: "skills",
  },
  {
    name: "Timeline",
    ref: "timeline",
  },
  {
    name: "Contact",
    ref: "contact",
  },
];

export const TYPED_STRINGS = [
  "I build AI-powered full-stack applications.",
  "I turn ideas into usable products.",
  "CS + Applied Math student at Stony Brook.",
  "I build at the intersection of software, AI, and real problems.",
  "Interested in startups, AI, and product engineering.",
  "Currently interning at the NYC Law Department.",
];

export const EMAIL = "sami.mian117@gmail.com";

export const SOCIAL_LINKS = {
  linkedin: "https://www.linkedin.com/in/samiullah-mian-9412032a2/",
  github: "https://github.com/Sunkii-117",
};

export interface IProject {
  name: string;
  image: string;
  blurImage: string;
  description: string;
  gradient: [string, string];
  url: string;
  tech: string[];
}

export const PROJECTS: IProject[] = [
  {
    name: "ReminisceAI",
    image: "/projects/reminisceai.jpg",
    blurImage: "/projects/blur/reminisceai-blur.jpg",
    description:
      "VR reminiscence therapy platform for dementia care using personal memories, photos, music, and 360° immersive experiences.",
    gradient: ["#2a1a4a", "#6c3db5"],
    url: "https://app.reminisceai.workers.dev/",
    tech: ["react", "typescript", "node", "express", "mongodb", "redis"],
  },
  {
    name: "Parrox",
    image: "/projects/parrox.jpg",
    blurImage: "/projects/blur/parrox-blur.jpg",
    description:
      "Quiz-driven DTC e-commerce and subscription platform with Stripe billing, A/B testing, and analytics instrumentation.",
    gradient: ["#14351f", "#2d6a4f"],
    url: "https://parrox.co",
    tech: ["next", "react", "typescript", "tailwind", "node", "stripe"],
  },
  {
    name: "Draftroom / Amethyst API",
    image: "/projects/draftroom.jpg",
    blurImage: "/projects/blur/draftroom-blur.jpg",
    description:
      "Fantasy baseball draft platform with a real-time valuation API for smarter draft decisions.",
    gradient: ["#1b1036", "#5b21b6"],
    url: "https://draftroom.uk",
    tech: ["typescript", "react", "node", "mongodb", "aws", "docker"],
  },
  {
    name: "ArabicInterventions",
    image: "/projects/arabicinterventions.jpg",
    blurImage: "/projects/blur/arabicinterventions-blur.jpg",
    description:
      "Full-stack research platform for Arabic speech perception and production experiments at Stony Brook.",
    gradient: ["#24303f", "#4a6785"],
    url: "https://arabicinterventions.com",
    tech: ["javascript", "node", "express", "python", "linux"],
  },
];

// These must stay as "frontend", "userInterface", "other" —
// the skills component iterates Object.values(SKILLS) and maps each column directly.
// Only use names that have a matching SVG in public/skills/
export const SKILLS = {
  frontend: [
    "javascript",
    "typescript",
    "react",
    "next",
    "html",
    "css",
    "tailwind",
    "sass",
  ],
  userInterface: [
    "git",
    "redux",
    "webpack",
    "gsap",
  ],
  other: [
    "figma",
    "illustrator",
    "aftereffects",
  ],
};

export enum Branch {
  LEFT = "leftSide",
  RIGHT = "rightSide",
}

export enum NodeTypes {
  CONVERGE = "converge",
  DIVERGE = "diverge",
  CHECKPOINT = "checkpoint",
}

export enum ItemSize {
  SMALL = "small",
  LARGE = "large",
}

export const TIMELINE: Array<TimelineNodeV2> = [
  {
    type: NodeTypes.CHECKPOINT,
    title: "2026",
    size: ItemSize.LARGE,
    shouldDrawLine: false,
    alignment: Branch.LEFT,
  },
  {
    type: NodeTypes.CHECKPOINT,
    title: "IT Project Manager Intern — NYC Law Department",
    size: ItemSize.SMALL,
    subtitle:
      "Coordinating IT project workflows, asset management, and reporting for the Law Department's Information Technology Division at 100 Church Street.",
    image: "/timeline/nyclaw.png",
    slideImage: "/timeline/nyclaw.jpg",
    shouldDrawLine: true,
    alignment: Branch.LEFT,
  },
  {
    type: NodeTypes.CHECKPOINT,
    title: "Full-Stack Engineering Intern — Zoyava (Parrox)",
    size: ItemSize.SMALL,
    subtitle:
      "Sole engineer on a quiz-driven DTC acquisition and subscription platform serving 10,000+ visitors — React, Node.js, PostgreSQL/Supabase, Stripe billing — improving conversion 25%+ through A/B testing and PostHog analytics.",
    image: "/timeline/parrox.svg",
    slideImage: "/timeline/parrox.jpg",
    shouldDrawLine: true,
    alignment: Branch.LEFT,
  },
  {
    type: NodeTypes.CHECKPOINT,
    title: "2025",
    size: ItemSize.LARGE,
    shouldDrawLine: false,
    alignment: Branch.LEFT,
  },
  {
    type: NodeTypes.DIVERGE,
  },
  {
    type: NodeTypes.CHECKPOINT,
    title: "Team Lead — Automotive AI Ethics Simulation",
    size: ItemSize.SMALL,
    subtitle:
      "Leading an RLHF-based decision system for autonomous vehicles in a 7+ member research lab — PPO, GAE, Bradley-Terry preference learning, and 50+ edge-case scenarios in CARLA/Unreal Engine.",
    image: "/timeline/sbu.svg",
    slideImage: "/timeline/carla.jpg",
    shouldDrawLine: true,
    alignment: Branch.LEFT,
  },
  {
    type: NodeTypes.CHECKPOINT,
    title: "Arabic Research Platform Developer — Stony Brook",
    size: ItemSize.SMALL,
    subtitle:
      "Spearheaded a full-stack Arabic phonetics research platform (Experigen) supporting 30+ participants and 10,000+ audio recordings — Node.js/Express, JWT auth, FFmpeg/Python audio pipeline, deployed on a Linux VM with Nginx and PM2.",
    image: "/timeline/sbu.svg",
    slideImage: "/timeline/arabicinterventions.jpg",
    shouldDrawLine: true,
    alignment: Branch.RIGHT,
  },
  {
    type: NodeTypes.CONVERGE,
  },
  {
    type: NodeTypes.CHECKPOINT,
    title: "2024",
    size: ItemSize.LARGE,
    shouldDrawLine: false,
    alignment: Branch.LEFT,
  },
  {
    type: NodeTypes.CHECKPOINT,
    title: "Resident Assistant — Stony Brook University",
    size: ItemSize.SMALL,
    subtitle:
      "Managing a residential community of 40+ students — mentorship, conflict resolution, and 10+ engagement programs per semester with Campus Residences.",
    image: "/timeline/sbu.svg",
    slideImage: "/timeline/ra.jpg",
    shouldDrawLine: true,
    alignment: Branch.LEFT,
  },
  {
    type: NodeTypes.CHECKPOINT,
    title: "2023",
    size: ItemSize.LARGE,
    shouldDrawLine: false,
    alignment: Branch.LEFT,
  },
  {
    type: NodeTypes.CHECKPOINT,
    title: "Started at Stony Brook University 🎓",
    size: ItemSize.SMALL,
    subtitle:
      "Began B.S. in Computer Science and Applied Mathematics/Statistics. Diving into systems, algorithms, databases, probability, and full-stack engineering.",
    image: "/timeline/sbu.svg",
    slideImage: "/timeline/sbu.jpg",
    shouldDrawLine: true,
    alignment: Branch.LEFT,
  },
];

export type TimelineNodeV2 = CheckpointNode | BranchNode;

export interface CheckpointNode {
  type: NodeTypes.CHECKPOINT;
  title: string;
  subtitle?: string;
  size: ItemSize;
  image?: string;
  slideImage?: string;
  shouldDrawLine: boolean;
  alignment: Branch;
}

export interface BranchNode {
  type: NodeTypes.CONVERGE | NodeTypes.DIVERGE;
}

