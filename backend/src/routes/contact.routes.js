import express from "express";
import mongoose from "mongoose";
import { z } from "zod";
import { ContactMessage } from "../models/ContactMessage.js";
import { appendLocalRecord } from "../utils/localStore.js";

const router = express.Router();

const contactSchema = z.object({
  name: z.string().min(2).max(80),
  email: z.string().email(),
  subject: z.string().min(3).max(140),
  message: z.string().min(10).max(1500)
});

router.post("/", async (req, res, next) => {
  try {
    const data = contactSchema.parse(req.body);
    if (mongoose.connection.readyState !== 1) {
      const contactMessage = await appendLocalRecord("contact-messages.json", data);
      return res.status(201).json({ message: "Message received", id: contactMessage.id, storage: "local" });
    }

    const contactMessage = await ContactMessage.create(data);
    res.status(201).json({ message: "Message received", id: contactMessage._id });
  } catch (error) {
    next(error);
  }
});

export default router;
