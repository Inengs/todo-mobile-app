// convex/schema.ts

import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  todos: defineTable({
    title: v.string(),
    description: v.optional(v.string()),
    completed: v.boolean(),
    dueDate: v.optional(v.string()),
    createdAt: v.number(),
    updatedAt: v.number(),
    order: v.number(),
  })
    .index("by_created_at", ["createdAt"])
    .index("by_order", ["order"])
    .index("by_completed", ["completed"]),
});
