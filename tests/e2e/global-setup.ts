import { execSync } from "child_process";
import { existsSync, unlinkSync } from "fs";

export default async function globalSetup() {
  // Remove stale test DB so every run starts clean
  if (existsSync("test.db")) unlinkSync("test.db");
  if (existsSync("test.db-shm")) unlinkSync("test.db-shm");
  if (existsSync("test.db-wal")) unlinkSync("test.db-wal");

  process.env.DATABASE_URL = "file:./test.db";

  execSync("npx prisma migrate deploy", {
    env: { ...process.env, DATABASE_URL: "file:./test.db" },
    stdio: "inherit",
  });

  execSync("npm run seed:test", {
    env: { ...process.env, DATABASE_URL: "file:./test.db" },
    stdio: "inherit",
  });
}
