import { Router, type IRouter } from "express";
import { ListProjectsQueryParams } from "@workspace/api-zod";

const router: IRouter = Router();

const PROJECTS = [
  {
    id: 1,
    title: "Personal Portfolio Website",
    description: "Build a responsive portfolio site showcasing your projects, skills, and work experience with a contact form.",
    difficulty: "beginner" as const,
    techStack: ["HTML", "CSS", "JavaScript"],
    category: "Web Development",
  },
  {
    id: 2,
    title: "Todo App with Local Storage",
    description: "Create a feature-rich todo application with task categories, due dates, and persistent storage using localStorage.",
    difficulty: "beginner" as const,
    techStack: ["React", "TypeScript", "localStorage"],
    category: "Web Development",
  },
  {
    id: 3,
    title: "Weather Dashboard",
    description: "Build a weather app that fetches real-time data from a public API, displays forecasts, and shows weather maps.",
    difficulty: "beginner" as const,
    techStack: ["React", "REST API", "CSS"],
    category: "API Integration",
  },
  {
    id: 4,
    title: "Budget Tracker CLI",
    description: "A command-line budget tracker that reads/writes CSV files, categorizes expenses, and generates monthly reports.",
    difficulty: "beginner" as const,
    techStack: ["Python", "CSV", "argparse"],
    category: "CLI Tools",
  },
  {
    id: 5,
    title: "Markdown Blog Engine",
    description: "Build a static blog generator that converts markdown files into a fully navigable website with categories and tags.",
    difficulty: "intermediate" as const,
    techStack: ["Node.js", "Markdown", "Express"],
    category: "Web Development",
  },
  {
    id: 6,
    title: "Real-time Chat Application",
    description: "A multi-room chat app with user authentication, message history, and real-time delivery using WebSockets.",
    difficulty: "intermediate" as const,
    techStack: ["React", "Node.js", "WebSockets", "PostgreSQL"],
    category: "Full Stack",
  },
  {
    id: 7,
    title: "E-commerce Product Catalog",
    description: "Full-stack product catalog with search, filtering, cart management, and a checkout flow backed by a REST API.",
    difficulty: "intermediate" as const,
    techStack: ["React", "Express", "PostgreSQL", "Stripe"],
    category: "Full Stack",
  },
  {
    id: 8,
    title: "Data Visualization Dashboard",
    description: "Interactive dashboard that ingests CSV/JSON data and visualizes trends with charts, filters, and drill-down views.",
    difficulty: "intermediate" as const,
    techStack: ["React", "D3.js", "Python", "Pandas"],
    category: "Data Science",
  },
  {
    id: 9,
    title: "GitHub Activity Tracker",
    description: "Fetch and visualize GitHub activity for any user — commit streaks, language usage, contribution graphs.",
    difficulty: "intermediate" as const,
    techStack: ["Next.js", "GitHub API", "Recharts", "TypeScript"],
    category: "API Integration",
  },
  {
    id: 10,
    title: "ML Sentiment Analyzer",
    description: "Train a sentiment analysis model on movie reviews, deploy it as a REST API, and build a simple front-end demo.",
    difficulty: "intermediate" as const,
    techStack: ["Python", "scikit-learn", "Flask", "React"],
    category: "Machine Learning",
  },
  {
    id: 11,
    title: "Distributed Task Queue",
    description: "Build a job queue system with workers, retry logic, priority levels, and a monitoring dashboard.",
    difficulty: "advanced" as const,
    techStack: ["Node.js", "Redis", "Bull", "React"],
    category: "Backend Systems",
  },
  {
    id: 12,
    title: "AI Document Summarizer",
    description: "Upload PDFs or URLs; the system extracts text, chunks it, and produces hierarchical summaries using an LLM.",
    difficulty: "advanced" as const,
    techStack: ["Python", "LangChain", "OpenAI API", "FastAPI"],
    category: "AI/ML",
  },
  {
    id: 13,
    title: "Kubernetes Deployment Automation",
    description: "CLI tool and dashboard for deploying, scaling, and monitoring containerized applications on Kubernetes.",
    difficulty: "advanced" as const,
    techStack: ["Go", "Kubernetes", "Docker", "React"],
    category: "DevOps",
  },
  {
    id: 14,
    title: "Real-time Collaborative Code Editor",
    description: "Browser-based code editor with live multi-user collaboration, syntax highlighting, and execution sandbox.",
    difficulty: "advanced" as const,
    techStack: ["React", "WebSockets", "Node.js", "Monaco Editor"],
    category: "Full Stack",
  },
  {
    id: 15,
    title: "Recommendation Engine",
    description: "Build a content recommendation system using collaborative filtering and deploy it with an A/B testing framework.",
    difficulty: "advanced" as const,
    techStack: ["Python", "TensorFlow", "FastAPI", "PostgreSQL"],
    category: "Machine Learning",
  },
];

router.get("/projects", async (req, res): Promise<void> => {
  const parsed = ListProjectsQueryParams.safeParse(req.query);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const { search, difficulty } = parsed.data;

  let results = [...PROJECTS];

  if (difficulty) {
    results = results.filter((p) => p.difficulty === difficulty);
  }

  if (search) {
    const q = search.toLowerCase();
    results = results.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.techStack.some((t) => t.toLowerCase().includes(q)) ||
        p.category.toLowerCase().includes(q)
    );
  }

  res.json(results);
});

export default router;
