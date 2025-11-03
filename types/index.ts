// types/index.ts

import { Id } from "../convex/_generated/dataModel";

export interface Todo {
  _id: Id<"todos">;
  _creationTime: number;
  title: string;
  description?: string;
  completed: boolean;
  dueDate?: string;
  createdAt: number;
  updatedAt: number;
  order: number;
}

export type FilterType = "all" | "active" | "completed";

export interface TodoInputProps {
  onAddTodo: (title: string, description?: string, dueDate?: string) => void;
  isLoading?: boolean;
}

export interface TodoItemProps {
  todo: Todo;
  onToggle: (id: Id<"todos">) => void;
  onDelete: (id: Id<"todos">) => void;
  onEdit: (id: Id<"todos">, title: string, description?: string) => void;
}
