import { sqliteTable, text, integer } from "drizzle-orm/sqlite-core"

export const repositories = sqliteTable("repositories", {
  id: integer("id").primaryKey(),
  name: text("name").notNull(),
  path: text("path").notNull(),
  createdAt: integer("created_at", { mode: "timestamp" }).notNull().$defaultFn(() => new Date()),
})

export const agents = sqliteTable("agents", {
  id: integer("id").primaryKey(),
  name: text("name").notNull(),
  status: text("status").notNull().default("idle"),
  repositoryId: integer("repository_id").references(() => repositories.id),
  worktreePath: text("worktree_path"),
  createdAt: integer("created_at", { mode: "timestamp" }).notNull().$defaultFn(() => new Date()),
})