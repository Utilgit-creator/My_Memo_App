import "dotenv/config"
import { defineConfig } from "prisma/config"

// CI/Vercel 빌드에는 DATABASE_URL이 없을 수 있음 — generate 단계용 기본값.
const databaseUrl =
  process.env.DATABASE_URL?.trim() || "file:./prisma/dev.db"

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
  },
  datasource: {
    url: databaseUrl,
  },
})
