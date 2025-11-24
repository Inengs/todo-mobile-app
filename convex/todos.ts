// convex/todos.ts

import { v } from "convex/values";
import { mutation, query } from "./_generated/server";

// Get all todos
export const getTodos = query({
  handler: async (ctx) => {
    const todos = await ctx.db
      .query("todos")
      .withIndex("by_created_at")
      .order("desc")
      .collect();

    return todos.sort((a, b) => a.order - b.order);
  },
});

// Get todo by ID
export const getTodoById = query({
  args: { id: v.id("todos") },
  handler: async (ctx, args) => {
    return await ctx.db.get(args.id);
  },
});

// Create todo
export const createTodo = mutation({
  args: {
    title: v.string(),
    description: v.optional(v.string()),
    dueDate: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const now = Date.now();

    // Get the highest order number
    const todos = await ctx.db.query("todos").collect();
    const maxOrder =
      todos.length > 0 ? Math.max(...todos.map((t) => t.order)) : 0;

    const todoId = await ctx.db.insert("todos", {
      title: args.title,
      description: args.description,
      dueDate: args.dueDate,
      completed: false,
      createdAt: now,
      updatedAt: now,
      order: maxOrder + 1,
    });

    return todoId;
  },
});

// Update todo
export const updateTodo = mutation({
  args: {
    id: v.id("todos"),
    title: v.optional(v.string()),
    description: v.optional(v.string()),
    dueDate: v.optional(v.string()),
    completed: v.optional(v.boolean()),
  },
  handler: async (ctx, args) => {
    const { id, ...updates } = args;

    await ctx.db.patch(id, {
      ...updates,
      updatedAt: Date.now(),
    });

    return id;
  },
});

// Toggle todo completion
export const toggleTodo = mutation({
  args: { id: v.id("todos") },
  handler: async (ctx, args) => {
    const todo = await ctx.db.get(args.id);
    if (!todo) throw new Error("Todo not found");

    await ctx.db.patch(args.id, {
      completed: !todo.completed,
      updatedAt: Date.now(),
    });

    return args.id;
  },
});

// Delete todo
export const deleteTodo = mutation({
  args: { id: v.id("todos") },
  handler: async (ctx, args) => {
    await ctx.db.delete(args.id);
    return args.id;
  },
});

// Update todos order (for drag and drop)
export const updateTodosOrder = mutation({
  args: {
    updates: v.array(
      v.object({
        id: v.id("todos"),
        order: v.number(),
      })
    ),
  },
  handler: async (ctx, args) => {
    for (const update of args.updates) {
      await ctx.db.patch(update.id, {
        order: update.order,
        updatedAt: Date.now(),
      });
    }
  },
});

// Search todos
export const searchTodos = query({
  args: { searchTerm: v.string() },
  handler: async (ctx, args) => {
    const todos = await ctx.db.query("todos").collect();

    if (!args.searchTerm) return todos.sort((a, b) => a.order - b.order);

    const searchLower = args.searchTerm.toLowerCase();
    return todos
      .filter(
        (todo) =>
          todo.title.toLowerCase().includes(searchLower) ||
          (todo.description &&
            todo.description.toLowerCase().includes(searchLower))
      )
      .sort((a, b) => a.order - b.order);
  },
});
