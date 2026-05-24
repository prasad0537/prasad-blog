import { User } from "../models/User.js";

export async function ensureAdminUser() {
  const email = process.env.ADMIN_EMAIL;
  const password = process.env.ADMIN_PASSWORD;
  if (!email || !password) return;

  const existing = await User.findOne({ email });
  if (existing) return;

  await User.create({
    name: "Prasad Munde",
    email,
    password,
    role: "admin"
  });
  console.log("Admin user created from environment variables");
}
