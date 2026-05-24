import dotenv from "dotenv";
import { createApp } from "./app.js";
import { connectDatabase } from "./config/db.js";
import { ensureAdminUser } from "./utils/ensureAdminUser.js";

dotenv.config();

const port = process.env.PORT || 5000;

async function bootstrap() {
  const dbConnected = await connectDatabase();
  if (dbConnected) await ensureAdminUser();

  const app = createApp();
  app.listen(port, () => {
    console.log(`API running on http://localhost:${port}`);
  });
}

bootstrap().catch((error) => {
  console.error("Failed to start API", error);
  process.exit(1);
});
