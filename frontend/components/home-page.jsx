"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BookOpen,
  BriefcaseBusiness,
  Code2,
  Download,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Moon,
  Search,
  Send,
  Sparkles,
  Sun,
  TerminalSquare,
  Trophy,
  X
} from "lucide-react";
import Link from "next/link";
import { categories, profile, projects, skills, testimonials, timeline } from "@/lib/data";
import { useTheme } from "@/components/theme-provider";

const navItems = ["About", "Skills", "Projects", "Blog", "Contact"];
const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

function MotionSection({ children, className = "", id }) {
  return (
    <motion.section
      id={id}
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.55, ease: "easeOut" }}
    >
      {children}
    </motion.section>
  );
}

export function HomePage({ posts }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const { theme, toggleTheme } = useTheme();

  const filteredPosts = useMemo(() => {
    return posts.filter((post) => {
      const matchesCategory = category === "All" || post.category === category;
      const haystack = `${post.title} ${post.category} ${post.excerpt}`.toLowerCase();
      return matchesCategory && haystack.includes(query.toLowerCase());
    });
  }, [posts, query, category]);

  return (
    <main className="min-h-screen overflow-hidden bg-cloud text-ink dark:bg-[#090d14] dark:text-white">
      <Navbar mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} theme={theme} toggleTheme={toggleTheme} />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Timeline />
      <Blog posts={filteredPosts} query={query} setQuery={setQuery} category={category} setCategory={setCategory} />
      <Testimonials />
      <Contact />
      <Footer />
    </main>
  );
}

function Navbar({ mobileOpen, setMobileOpen, theme, toggleTheme }) {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-slate-200/70 bg-white/85 backdrop-blur-xl dark:border-white/10 dark:bg-[#090d14]/80">
      <nav className="section-shell flex h-16 items-center justify-between">
        <a href="#home" className="font-display text-xl font-bold tracking-normal">
          <span className="gradient-text">{profile.logo}</span>
        </a>
        <div className="hidden items-center gap-7 md:flex">
          {navItems.map((item) => (
            <a key={item} href={`#${item.toLowerCase().replace(" ", "-")}`} className="text-sm font-semibold text-slate-700 transition hover:text-cyan-700 dark:text-slate-200 dark:hover:text-cyan-300">
              {item}
            </a>
          ))}
          <Link href="/admin" className="text-sm font-semibold text-slate-700 transition hover:text-cyan-700 dark:text-slate-200 dark:hover:text-cyan-300">
            Admin
          </Link>
        </div>
        <div className="flex items-center gap-2">
          <button aria-label="Toggle theme" onClick={toggleTheme} className="grid h-10 w-10 place-items-center rounded-lg border border-slate-200 bg-white text-slate-800 transition hover:border-cyan-300 hover:text-cyan-700 dark:border-white/10 dark:bg-white/5 dark:text-white">
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button aria-label="Open menu" onClick={() => setMobileOpen((value) => !value)} className="grid h-10 w-10 place-items-center rounded-lg border border-slate-200 bg-white md:hidden dark:border-white/10 dark:bg-white/5">
            {mobileOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </nav>
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 md:hidden dark:border-white/10 dark:bg-[#0d1320]">
          <div className="mx-auto flex max-w-7xl flex-col gap-3">
            {navItems.map((item) => (
              <a key={item} href={`#${item.toLowerCase().replace(" ", "-")}`} onClick={() => setMobileOpen(false)} className="rounded-lg px-3 py-2 text-sm font-semibold hover:bg-slate-100 dark:hover:bg-white/10">
                {item}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section id="home" className="relative min-h-[92vh] overflow-hidden pt-24">
      <div className="absolute inset-0 code-grid opacity-70" />
      <div className="absolute inset-x-0 top-0 h-72 bg-[radial-gradient(circle_at_18%_18%,rgba(6,182,212,.26),transparent_30%),radial-gradient(circle_at_76%_12%,rgba(16,185,129,.2),transparent_28%),radial-gradient(circle_at_58%_54%,rgba(249,115,22,.14),transparent_32%)]" />
      <div className="section-shell relative flex min-h-[calc(92vh-6rem)] items-center pb-20">
        <motion.div className="max-w-4xl" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <div className="mb-5 inline-flex items-center gap-2 rounded-lg border border-cyan-200 bg-white/80 px-3 py-2 text-sm font-semibold text-cyan-800 shadow-sm dark:border-cyan-400/20 dark:bg-cyan-400/10 dark:text-cyan-200">
            <Sparkles size={16} /> Open to internships and backend/AI opportunities
          </div>
          <h1 className="font-display text-4xl font-bold leading-tight sm:text-5xl lg:text-7xl">
            {profile.name}
            <span className="block gradient-text">Backend + AI Developer</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-700 dark:text-slate-300">{profile.tagline}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="inline-flex items-center gap-2 rounded-lg bg-slate-950 px-5 py-3 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-cyan-700 dark:bg-white dark:text-slate-950">
              View Projects <ArrowRight size={18} />
            </a>
            <a href="/resume.pdf" className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-slate-900 transition hover:-translate-y-0.5 hover:border-cyan-300 dark:border-white/10 dark:bg-white/5 dark:text-white">
              <Download size={18} /> Resume
            </a>
          </div>
          <div className="mt-8 flex flex-wrap gap-3 text-sm font-semibold text-slate-600 dark:text-slate-300">
            <span className="inline-flex items-center gap-2"><MapPin size={16} /> {profile.location}</span>
            <span className="inline-flex items-center gap-2"><GraduationCap size={16} /> CGPA {profile.cgpa}</span>
            <span className="inline-flex items-center gap-2"><Trophy size={16} /> {profile.leetcode} LeetCode</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function SectionHeading({ eyebrow, title, text }) {
  return (
    <div className="mb-10 max-w-3xl">
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl">{title}</h2>
      {text && <p className="mt-4 leading-7 text-slate-600 dark:text-slate-300">{text}</p>}
    </div>
  );
}

function About() {
  return (
    <MotionSection id="about" className="py-20">
      <div className="section-shell grid gap-8 lg:grid-cols-[.85fr_1.15fr]">
        <SectionHeading eyebrow="About me" title="A practical CSE student turning learning into useful systems." text="I enjoy building backend projects, AI workflows, and placement-focused learning content. This site is my home for project case studies, DSA notes, and beginner-friendly programming guides." />
        <div className="grid gap-4 sm:grid-cols-3">
          {[
            ["CGPA", profile.cgpa],
            ["LeetCode", profile.leetcode],
            ["Focus Areas", "Backend, AI, DSA"]
          ].map(([label, value]) => (
            <div key={label} className="glass rounded-lg p-5">
              <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">{label}</p>
              <p className="mt-3 font-display text-2xl font-bold">{value}</p>
            </div>
          ))}
        </div>
      </div>
    </MotionSection>
  );
}

function Skills() {
  return (
    <MotionSection id="skills" className="bg-white py-20 dark:bg-white/[0.03]">
      <div className="section-shell">
        <SectionHeading eyebrow="Skills" title="Tech stack for backend, AI, and problem solving." text="A balanced toolkit for building APIs, managing databases, exploring AI workflows, and explaining programming concepts clearly." />
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {skills.map((skill) => (
            <div key={skill} className="group rounded-lg border border-slate-200 bg-cloud p-4 transition hover:-translate-y-1 hover:border-cyan-300 hover:shadow-soft dark:border-white/10 dark:bg-white/5">
              <Code2 className="mb-4 text-cyan-600 dark:text-cyan-300" size={22} />
              <p className="font-bold">{skill}</p>
            </div>
          ))}
        </div>
      </div>
    </MotionSection>
  );
}

function Projects() {
  return (
    <MotionSection id="projects" className="py-20">
      <div className="section-shell">
        <SectionHeading eyebrow="Projects" title="Recruiter-friendly projects with real backend and AI thinking." text="Each project is framed around practical implementation, measurable scope, and technical decisions worth discussing in interviews." />
        <div className="grid gap-6 lg:grid-cols-2">
          {projects.map((project) => (
            <article key={project.title} className="glass rounded-lg p-6 transition hover:-translate-y-1">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-bold text-cyan-700 dark:text-cyan-300">{project.category}</p>
                  <h3 className="mt-2 font-display text-2xl font-bold">{project.title}</h3>
                </div>
                <BriefcaseBusiness className="text-orange-500" />
              </div>
              <p className="mt-4 leading-7 text-slate-600 dark:text-slate-300">{project.summary}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {project.stack.map((item) => (
                  <span key={item} className="rounded-lg bg-slate-100 px-3 py-1 text-xs font-bold text-slate-700 dark:bg-white/10 dark:text-slate-200">{item}</span>
                ))}
              </div>
              <ul className="mt-5 space-y-2 text-sm text-slate-600 dark:text-slate-300">
                {project.highlights.map((item) => (
                  <li key={item} className="flex gap-2"><span className="mt-2 h-1.5 w-1.5 rounded-full bg-emerald-500" /> {item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </MotionSection>
  );
}

function Timeline() {
  return (
    <MotionSection className="bg-white py-20 dark:bg-white/[0.03]">
      <div className="section-shell">
        <SectionHeading eyebrow="Learning journey" title="A timeline built around consistent progress." />
        <div className="grid gap-4 lg:grid-cols-4">
          {timeline.map((item) => (
            <div key={item.year} className="rounded-lg border border-slate-200 bg-cloud p-5 dark:border-white/10 dark:bg-white/5">
              <p className="font-display text-3xl font-bold gradient-text">{item.year}</p>
              <h3 className="mt-4 font-bold">{item.title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </MotionSection>
  );
}

function Blog({ posts, query, setQuery, category, setCategory }) {
  return (
    <MotionSection id="blog" className="py-20">
      <div className="section-shell">
        <SectionHeading eyebrow="Blog" title="DSA, backend, AI projects, and placement preparation notes." text="Search by topic, filter by category, and open full markdown posts with syntax-highlighted code blocks." />
        <div className="mb-8 grid gap-4 lg:grid-cols-[1fr_auto]">
          <label className="relative block">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search blog posts..." className="h-12 w-full rounded-lg border border-slate-200 bg-white pl-11 pr-4 outline-none ring-cyan-300 transition focus:ring-4 dark:border-white/10 dark:bg-white/5" />
          </label>
          <div className="flex max-w-full gap-2 overflow-x-auto pb-1">
            {categories.map((item) => (
              <button key={item} onClick={() => setCategory(item)} className={`h-12 shrink-0 rounded-lg px-4 text-sm font-bold transition ${category === item ? "bg-slate-950 text-white dark:bg-white dark:text-slate-950" : "border border-slate-200 bg-white text-slate-700 hover:border-cyan-300 dark:border-white/10 dark:bg-white/5 dark:text-slate-200"}`}>
                {item}
              </button>
            ))}
          </div>
        </div>
        <div className="mb-8 rounded-lg border border-cyan-200 bg-cyan-50 p-5 dark:border-cyan-400/20 dark:bg-cyan-400/10">
          <p className="text-sm font-bold text-cyan-800 dark:text-cyan-200">Featured Posts</p>
          <p className="mt-1 text-sm text-cyan-900/80 dark:text-cyan-100/80">Start with DSA roadmaps, Flask APIs, and AI chatbot architecture notes.</p>
        </div>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <article key={post.slug} className="rounded-lg border border-slate-200 bg-white p-5 transition hover:-translate-y-1 hover:shadow-soft dark:border-white/10 dark:bg-white/5">
              <div className="flex items-center justify-between gap-3 text-xs font-bold uppercase text-slate-500 dark:text-slate-400">
                <span>{post.category}</span>
                <span>{post.readTime}</span>
              </div>
              <h3 className="mt-4 font-display text-xl font-bold leading-snug">{post.title}</h3>
              <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-600 dark:text-slate-300">{post.excerpt}</p>
              <Link href={`/blog/${post.slug}`} className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-cyan-700 hover:text-orange-600 dark:text-cyan-300">
                Read more <ArrowRight size={16} />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </MotionSection>
  );
}

function Testimonials() {
  return (
    <MotionSection className="bg-white py-20 dark:bg-white/[0.03]">
      <div className="section-shell">
        <SectionHeading eyebrow="Testimonials" title="Signals of clarity, consistency, and project ownership." />
        <div className="grid gap-5 md:grid-cols-2">
          {testimonials.map((item) => (
            <figure key={item.name} className="glass rounded-lg p-6">
              <blockquote className="text-lg leading-8 text-slate-700 dark:text-slate-200">"{item.quote}"</blockquote>
              <figcaption className="mt-5 text-sm font-bold">{item.name}<span className="block font-medium text-slate-500 dark:text-slate-400">{item.role}</span></figcaption>
            </figure>
          ))}
        </div>
      </div>
    </MotionSection>
  );
}

function Contact() {
  const [contact, setContact] = useState({ name: "", email: "", subject: "", message: "" });
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [status, setStatus] = useState("");

  async function submitContact(event) {
    event.preventDefault();
    setStatus("Sending message...");
    try {
      const response = await fetch(`${API_URL}/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(contact)
      });
      const data = await response.json();
      if (!response.ok) {
        setStatus(data.message || "Could not send message.");
        return;
      }
      setContact({ name: "", email: "", subject: "", message: "" });
      setStatus("Message sent. Thank you!");
    } catch {
      setStatus("Backend API is not running. Start it with: npm run dev --prefix backend");
    }
  }

  async function subscribe(event) {
    event.preventDefault();
    setStatus("Subscribing...");
    try {
      const response = await fetch(`${API_URL}/newsletter`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: newsletterEmail })
      });
      const data = await response.json();
      if (!response.ok) {
        setStatus(data.message || "Could not subscribe.");
        return;
      }
      setNewsletterEmail("");
      setStatus("Subscribed to the newsletter.");
    } catch {
      setStatus("Backend API is not running. Start it with: npm run dev --prefix backend");
    }
  }

  return (
    <MotionSection id="contact" className="py-20">
      <div className="section-shell grid gap-8 lg:grid-cols-[.85fr_1.15fr]">
        <div>
          <SectionHeading eyebrow="Contact" title="Let’s talk about internships, projects, and collaborations." text="Use the form for recruiter messages, internship opportunities, project feedback, or blog topic suggestions." />
          <form onSubmit={subscribe} className="glass rounded-lg p-5">
            <p className="font-bold">Newsletter</p>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">Get placement prep notes, DSA explanations, and project writeups.</p>
            <div className="mt-4 flex flex-col gap-3 sm:flex-row">
              <input required type="email" value={newsletterEmail} onChange={(event) => setNewsletterEmail(event.target.value)} placeholder="Email address" className="h-12 min-w-0 flex-1 rounded-lg border border-slate-200 bg-white px-4 outline-none focus:ring-4 focus:ring-cyan-200 dark:border-white/10 dark:bg-white/5" />
              <button className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-slate-950 px-5 text-sm font-bold text-white dark:bg-white dark:text-slate-950">
                <Send size={17} /> Subscribe
              </button>
            </div>
          </form>
        </div>
        <div>
          <form className="glass rounded-lg p-6" onSubmit={submitContact}>
            <div className="grid gap-4 sm:grid-cols-2">
              <input required minLength={2} value={contact.name} onChange={(event) => setContact({ ...contact, name: event.target.value })} placeholder="Your name" className="h-12 rounded-lg border border-slate-200 bg-white px-4 outline-none focus:ring-4 focus:ring-cyan-200 dark:border-white/10 dark:bg-white/5" />
              <input required type="email" value={contact.email} onChange={(event) => setContact({ ...contact, email: event.target.value })} placeholder="Email address" className="h-12 rounded-lg border border-slate-200 bg-white px-4 outline-none focus:ring-4 focus:ring-cyan-200 dark:border-white/10 dark:bg-white/5" />
            </div>
            <input required minLength={3} value={contact.subject} onChange={(event) => setContact({ ...contact, subject: event.target.value })} placeholder="Subject" className="mt-4 h-12 w-full rounded-lg border border-slate-200 bg-white px-4 outline-none focus:ring-4 focus:ring-cyan-200 dark:border-white/10 dark:bg-white/5" />
            <textarea required minLength={10} value={contact.message} onChange={(event) => setContact({ ...contact, message: event.target.value })} placeholder="Message" rows={5} className="mt-4 w-full rounded-lg border border-slate-200 bg-white p-4 outline-none focus:ring-4 focus:ring-cyan-200 dark:border-white/10 dark:bg-white/5" />
            <button className="mt-4 inline-flex items-center gap-2 rounded-lg bg-cyan-700 px-5 py-3 text-sm font-bold text-white transition hover:bg-cyan-800">
              <Send size={18} /> Send Message
            </button>
          </form>
          {status && <p className="mt-4 rounded-lg border border-slate-200 bg-white p-3 text-sm font-semibold dark:border-white/10 dark:bg-white/5">{status}</p>}
        </div>
      </div>
    </MotionSection>
  );
}

function Footer() {
  return (
    <footer className="border-t border-slate-200 py-10 dark:border-white/10">
      <div className="section-shell flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-display text-xl font-bold gradient-text">{profile.logo}</p>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Built for placements, projects, and practical tech learning.</p>
        </div>
        <div className="flex gap-2">
          <a aria-label="GitHub" href={profile.socials[0].href} className="grid h-10 w-10 place-items-center rounded-lg border border-slate-200 hover:border-cyan-300 dark:border-white/10"><Github size={18} /></a>
          <a aria-label="LinkedIn" href={profile.socials[1].href} className="grid h-10 w-10 place-items-center rounded-lg border border-slate-200 hover:border-cyan-300 dark:border-white/10"><Linkedin size={18} /></a>
          <a aria-label="Email" href={`mailto:${profile.email}`} className="grid h-10 w-10 place-items-center rounded-lg border border-slate-200 hover:border-cyan-300 dark:border-white/10"><Mail size={18} /></a>
          <a aria-label="Blog" href="#blog" className="grid h-10 w-10 place-items-center rounded-lg border border-slate-200 hover:border-cyan-300 dark:border-white/10"><BookOpen size={18} /></a>
          <a aria-label="Code" href="#projects" className="grid h-10 w-10 place-items-center rounded-lg border border-slate-200 hover:border-cyan-300 dark:border-white/10"><TerminalSquare size={18} /></a>
        </div>
      </div>
    </footer>
  );
}
