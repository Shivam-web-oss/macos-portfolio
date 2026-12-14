import {
  PROJECT_1_URL,
  PROJECT_1_GITHUB,
  PROJECT_2_URL,
  PROJECT_2_GITHUB,
  PROJECT_3_URL,
  PROJECT_3_GITHUB,
  PROJECT_4_URL,
  PROJECT_4_GITHUB,
} from "./env";

export const projects = [
  {
    id: 1,
    title: "VaultPulse.AI",
    description:
      "A data intelligence platform built with Python, FastAPI, React.js, REST APIs, and web data collection.",
    image: "/projects/desktop/vaultpulse.webp",
    link: PROJECT_1_URL,
    github: PROJECT_1_GITHUB,
  },
  {
    id: 2,
    title: "Whispr",
    description: "A React.js web application with JavaScript and REST API integrations.",
    image: "/projects/desktop/whispr.svg",
    link: PROJECT_2_URL,
    github: PROJECT_2_GITHUB,
  },
  {
    id: 3,
    title: "Shop Manage",
    description:
      "A Next.js business management application using Supabase and PostgreSQL-backed workflows.",
    image: "/projects/desktop/shop-manage.webp",
    link: PROJECT_3_URL,
    github: PROJECT_3_GITHUB,
  },
  {
    id: 4,
    title: "MBG Card Integration",
    description:
      "Backend API and Meta platform integration work built around FastAPI, authentication, and database operations.",
    image: "/projects/desktop/mbg-card.svg",
    link: PROJECT_4_URL,
    github: PROJECT_4_GITHUB,
  },
];
