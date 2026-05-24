"use client";

import { useState } from "react";
import { Lock, PenLine, Send } from "lucide-react";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

export default function AdminPage() {
  const [token, setToken] = useState("");
  const [login, setLogin] = useState({ email: "", password: "" });
  const [post, setPost] = useState({ title: "", category: "Tech Tips", excerpt: "", content: "" });
  const [status, setStatus] = useState("");

  async function handleLogin(event) {
    event.preventDefault();
    setStatus("Signing in...");
    const response = await fetch(`${API_URL}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(login)
    });
    const data = await response.json();
    if (!response.ok) {
      setStatus(data.message || "Login failed");
      return;
    }
    setToken(data.token);
    setStatus("Signed in. You can publish now.");
  }

  async function publishPost(event) {
    event.preventDefault();
    setStatus("Publishing...");
    const response = await fetch(`${API_URL}/posts`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
      body: JSON.stringify(post)
    });
    const data = await response.json();
    setStatus(response.ok ? `Published: ${data.post.title}` : data.message || "Publish failed");
  }

  return (
    <main className="min-h-screen bg-cloud px-4 py-24 text-ink dark:bg-[#090d14] dark:text-white">
      <div className="mx-auto max-w-5xl">
        <p className="eyebrow">Admin</p>
        <h1 className="mt-3 font-display text-4xl font-bold">Blog publishing dashboard</h1>
        <p className="mt-4 max-w-2xl text-slate-600 dark:text-slate-300">Authenticate with the backend admin account, then publish markdown posts to MongoDB.</p>

        <div className="mt-10 grid gap-6 lg:grid-cols-[.8fr_1.2fr]">
          <form onSubmit={handleLogin} className="glass rounded-lg p-6">
            <div className="mb-5 flex items-center gap-2 font-bold"><Lock size={18} /> Admin Login</div>
            <input required type="email" placeholder="Admin email" value={login.email} onChange={(event) => setLogin({ ...login, email: event.target.value })} className="h-12 w-full rounded-lg border border-slate-200 bg-white px-4 outline-none focus:ring-4 focus:ring-cyan-200 dark:border-white/10 dark:bg-white/5" />
            <input required type="password" placeholder="Password" value={login.password} onChange={(event) => setLogin({ ...login, password: event.target.value })} className="mt-4 h-12 w-full rounded-lg border border-slate-200 bg-white px-4 outline-none focus:ring-4 focus:ring-cyan-200 dark:border-white/10 dark:bg-white/5" />
            <button className="mt-4 inline-flex items-center gap-2 rounded-lg bg-slate-950 px-5 py-3 text-sm font-bold text-white dark:bg-white dark:text-slate-950">
              <Send size={17} /> Login
            </button>
          </form>

          <form onSubmit={publishPost} className="glass rounded-lg p-6">
            <div className="mb-5 flex items-center gap-2 font-bold"><PenLine size={18} /> New Markdown Post</div>
            <div className="grid gap-4 sm:grid-cols-2">
              <input required placeholder="Title" value={post.title} onChange={(event) => setPost({ ...post, title: event.target.value })} className="h-12 rounded-lg border border-slate-200 bg-white px-4 outline-none focus:ring-4 focus:ring-cyan-200 dark:border-white/10 dark:bg-white/5" />
              <input required placeholder="Category" value={post.category} onChange={(event) => setPost({ ...post, category: event.target.value })} className="h-12 rounded-lg border border-slate-200 bg-white px-4 outline-none focus:ring-4 focus:ring-cyan-200 dark:border-white/10 dark:bg-white/5" />
            </div>
            <input required placeholder="Excerpt" value={post.excerpt} onChange={(event) => setPost({ ...post, excerpt: event.target.value })} className="mt-4 h-12 w-full rounded-lg border border-slate-200 bg-white px-4 outline-none focus:ring-4 focus:ring-cyan-200 dark:border-white/10 dark:bg-white/5" />
            <textarea required rows={10} placeholder="# Markdown content..." value={post.content} onChange={(event) => setPost({ ...post, content: event.target.value })} className="mt-4 w-full rounded-lg border border-slate-200 bg-white p-4 font-mono text-sm outline-none focus:ring-4 focus:ring-cyan-200 dark:border-white/10 dark:bg-white/5" />
            <button disabled={!token} className="mt-4 inline-flex items-center gap-2 rounded-lg bg-cyan-700 px-5 py-3 text-sm font-bold text-white disabled:cursor-not-allowed disabled:opacity-50">
              <Send size={17} /> Publish
            </button>
          </form>
        </div>
        {status && <p className="mt-6 rounded-lg border border-slate-200 bg-white p-4 text-sm font-semibold dark:border-white/10 dark:bg-white/5">{status}</p>}
      </div>
    </main>
  );
}
