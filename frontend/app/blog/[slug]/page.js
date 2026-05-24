import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeHighlight from "rehype-highlight";
import { getAllPosts, getPostBySlug } from "@/lib/posts";

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export function generateMetadata({ params }) {
  const post = getPostBySlug(params.slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article"
    }
  };
}

export default function BlogPostPage({ params }) {
  const post = getPostBySlug(params.slug);

  if (!post) {
    return (
      <main className="min-h-screen bg-cloud px-4 py-24 text-ink dark:bg-[#090d14] dark:text-white">
        <div className="mx-auto max-w-3xl">
          <p className="eyebrow">404</p>
          <h1 className="mt-3 font-display text-4xl font-bold">Post not found</h1>
          <Link href="/" className="mt-8 inline-flex items-center gap-2 font-bold text-cyan-700 dark:text-cyan-300">
            <ArrowLeft size={18} /> Back home
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-cloud text-ink dark:bg-[#090d14] dark:text-white">
      <article className="section-shell max-w-4xl py-24">
        <Link href="/#blog" className="inline-flex items-center gap-2 text-sm font-bold text-cyan-700 dark:text-cyan-300">
          <ArrowLeft size={18} /> Back to blog
        </Link>
        <p className="mt-10 eyebrow">{post.category}</p>
        <h1 className="mt-3 font-display text-4xl font-bold leading-tight sm:text-5xl">{post.title}</h1>
        <p className="mt-4 text-slate-500 dark:text-slate-400">{post.date} · {post.readTime}</p>
        <div className="prose prose-slate mt-10 max-w-none dark:prose-invert prose-headings:font-display">
          <ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeHighlight]}>
            {post.content}
          </ReactMarkdown>
        </div>
      </article>
    </main>
  );
}
