import { PROJECT_1_URL, PROJECT_2_URL, PROJECT_3_URL } from "@constants";

export const DEFAULT_BOOKMARKS = [
  {
    id: 1,
    title: "Portfolio",
    url: typeof window !== "undefined" ? window.location.origin : "http://localhost:3000",
    img: "/brands/portfolio.webp",
  },
  {
    id: 2,
    title: "VaultPulse.AI",
    url: PROJECT_1_URL,
    img: "/brands/youtube.webp",
  },
  {
    id: 3,
    title: "Shop Manage",
    url: PROJECT_3_URL,
    img: "/projects/desktop/shop-manage.webp",
  },
  {
    id: 4,
    title: "Whispr",
    url: PROJECT_2_URL,
    img: "/projects/desktop/whispr.svg",
  },
  {
    id: 5,
    title: "Wikipedia",
    url: "https://en.wikipedia.org",
    img: "https://en.wikipedia.org/favicon.ico",
  },
  {
    id: 6,
    title: "OpenStreetMap",
    url: "https://openstreetmap.org",
    img: "/brands/openstreetmap.webp",
  },
];
