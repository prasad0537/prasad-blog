export const profile = {
  name: "Prasad Munde",
  logo: "Prasad",
  role: "B.Tech CSE Student",
  location: "Hyderabad, India",
  tagline: "Building backend systems, AI tools, and beginner-friendly tech content for placement-ready developers.",
  email: "prasad@example.com",
  cgpa: "9.5",
  leetcode: "50+",
  socials: [
    { label: "GitHub", href: "https://github.com/prasadmunde" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/prasadmunde" },
    { label: "LeetCode", href: "https://leetcode.com/prasadmunde" },
    { label: "YouTube", href: "https://youtube.com/@prasadmunde" }
  ]
};

export const skills = [
  "Java",
  "Python",
  "DSA",
  "HTML",
  "CSS",
  "Backend Development",
  "AI Development",
  "Flask",
  "MySQL",
  "LangChain",
  "SQLite"
];

export const projects = [
  {
    title: "Criminal Tracking System",
    category: "Backend",
    stack: ["Python", "Flask", "MySQL"],
    summary: "Backend project for managing 100+ records with reliable CRUD workflows and optimized MySQL queries.",
    highlights: ["Role-based record management", "Validated CRUD APIs", "Query optimization for faster lookups"]
  },
  {
    title: "Offline AI Chatbot",
    category: "AI",
    stack: ["Python", "LangChain", "NLP", "SQLite"],
    summary: "Offline chatbot that uses local knowledge retrieval to reduce response time and keep data available without internet access.",
    highlights: ["Offline-first design", "SQLite-backed knowledge store", "LangChain retrieval pipeline"]
  }
];

export const categories = ["All", "Java", "Python", "DSA", "Placement Preparation", "AI Projects", "Blender", "Tech Tips"];

export const timeline = [
  { year: "2023", title: "Core Programming Foundation", description: "Built strong fundamentals in Java, Python, HTML, CSS, and problem solving." },
  { year: "2024", title: "Backend and Databases", description: "Created Flask and MySQL projects with CRUD APIs, schema design, and query optimization." },
  { year: "2025", title: "AI Development", description: "Explored LangChain, NLP workflows, offline chatbots, and AI-assisted learning tools." },
  { year: "Now", title: "Placement and Personal Brand", description: "Publishing DSA explanations, technical blogs, and project case studies for recruiters and beginners." }
];

export const testimonials = [
  {
    quote: "Prasad explains technical ideas with clarity and keeps projects practical, which makes his work easy to review and trust.",
    name: "Peer Developer",
    role: "Project Collaborator"
  },
  {
    quote: "His backend work shows a strong understanding of data flow, validation, and performance-minded development.",
    name: "Academic Mentor",
    role: "CSE Faculty"
  }
];

export const featuredPosts = [
  {
    title: "How I Approach DSA for Placement Preparation",
    slug: "dsa-placement-roadmap",
    category: "DSA",
    excerpt: "A simple roadmap for covering arrays, strings, recursion, linked lists, trees, graphs, and revision without burning out.",
    date: "2026-05-20",
    readTime: "5 min read"
  },
  {
    title: "Building an Offline AI Chatbot with LangChain",
    slug: "offline-ai-chatbot-langchain",
    category: "AI Projects",
    excerpt: "Architecture notes from an offline chatbot project using LangChain, NLP, and SQLite for local knowledge retrieval.",
    date: "2026-05-18",
    readTime: "6 min read"
  },
  {
    title: "Flask + MySQL CRUD APIs for Beginners",
    slug: "flask-mysql-crud-guide",
    category: "Python",
    excerpt: "A practical beginner guide to planning tables, writing CRUD routes, validating input, and optimizing common queries.",
    date: "2026-05-15",
    readTime: "7 min read"
  }
];
