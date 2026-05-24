import express from "express";
import slugify from "slugify";
import validator from "validator";
import { z } from "zod";
import { requireAdmin, requireAuth } from "../middleware/auth.js";
import { Post } from "../models/Post.js";

const router = express.Router();

const postSchema = z.object({
  title: z.string().min(3).max(140),
  excerpt: z.string().min(20).max(280),
  content: z.string().min(40),
  category: z.string().min(2).max(80),
  tags: z.array(z.string().min(1).max(40)).optional().default([]),
  featured: z.boolean().optional().default(false)
});

const commentSchema = z.object({
  name: z.string().min(2).max(80),
  email: z.string().email(),
  message: z.string().min(2).max(800)
});

function makeSlug(title) {
  return slugify(title, { lower: true, strict: true, trim: true });
}

async function uniqueSlug(title, currentId) {
  const base = makeSlug(title);
  let slug = base;
  let counter = 2;
  while (await Post.findOne({ slug, _id: { $ne: currentId } })) {
    slug = `${base}-${counter}`;
    counter += 1;
  }
  return slug;
}

router.get("/", async (req, res, next) => {
  try {
    const { category, q, featured } = req.query;
    const filter = {};
    if (category) filter.category = category;
    if (featured === "true") filter.featured = true;
    if (q) filter.$text = { $search: q };

    const posts = await Post.find(filter).sort({ createdAt: -1 }).select("-content").lean();
    res.json({ posts });
  } catch (error) {
    next(error);
  }
});

router.get("/:slug", async (req, res, next) => {
  try {
    const post = await Post.findOne({ slug: req.params.slug }).lean();
    if (!post) return res.status(404).json({ message: "Post not found" });
    res.json({ post });
  } catch (error) {
    next(error);
  }
});

router.post("/", requireAuth, requireAdmin, async (req, res, next) => {
  try {
    const data = postSchema.parse(req.body);
    const post = await Post.create({
      ...data,
      slug: await uniqueSlug(data.title),
      author: req.user._id
    });
    res.status(201).json({ post });
  } catch (error) {
    next(error);
  }
});

router.put("/:slug", requireAuth, requireAdmin, async (req, res, next) => {
  try {
    const existing = await Post.findOne({ slug: req.params.slug });
    if (!existing) return res.status(404).json({ message: "Post not found" });

    const data = postSchema.partial().parse(req.body);
    Object.assign(existing, data);
    if (data.title) existing.slug = await uniqueSlug(data.title, existing._id);
    await existing.save();
    res.json({ post: existing });
  } catch (error) {
    next(error);
  }
});

router.delete("/:slug", requireAuth, requireAdmin, async (req, res, next) => {
  try {
    const deleted = await Post.findOneAndDelete({ slug: req.params.slug });
    if (!deleted) return res.status(404).json({ message: "Post not found" });
    res.json({ message: "Post deleted" });
  } catch (error) {
    next(error);
  }
});

router.post("/:slug/like", async (req, res, next) => {
  try {
    const post = await Post.findOneAndUpdate({ slug: req.params.slug }, { $inc: { likes: 1 } }, { new: true });
    if (!post) return res.status(404).json({ message: "Post not found" });
    res.json({ likes: post.likes });
  } catch (error) {
    next(error);
  }
});

router.post("/:slug/comments", async (req, res, next) => {
  try {
    const data = commentSchema.parse(req.body);
    if (!validator.isEmail(data.email)) return res.status(400).json({ message: "Invalid email address" });

    const post = await Post.findOne({ slug: req.params.slug });
    if (!post) return res.status(404).json({ message: "Post not found" });

    post.comments.push(data);
    await post.save();
    res.status(201).json({ comment: post.comments.at(-1) });
  } catch (error) {
    next(error);
  }
});

export default router;
