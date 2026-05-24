import express from "express";
import mongoose from "mongoose";
import { z } from "zod";
import { NewsletterSubscriber } from "../models/NewsletterSubscriber.js";
import { appendLocalRecord } from "../utils/localStore.js";

const router = express.Router();

const subscriberSchema = z.object({
  email: z.string().email(),
  source: z.string().optional().default("website")
});

router.post("/", async (req, res, next) => {
  try {
    const data = subscriberSchema.parse(req.body);
    if (mongoose.connection.readyState !== 1) {
      const subscriber = await appendLocalRecord("newsletter-subscribers.json", data);
      return res.status(201).json({ message: "Subscribed successfully", subscriber, storage: "local" });
    }

    const subscriber = await NewsletterSubscriber.findOneAndUpdate(
      { email: data.email },
      data,
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );
    res.status(201).json({ message: "Subscribed successfully", subscriber });
  } catch (error) {
    next(error);
  }
});

export default router;
