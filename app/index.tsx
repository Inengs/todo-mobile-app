// app/index.tsx
import React, { useState, useMemo } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  ActivityIndicator,
  TouchableOpacity,
  StatusBar,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useMutation, useQuery } from "convex/react";
import { api } from "../convex/_generated/api";
import { useTheme } from "../contexts/ThemeContext";
import { SPACING, FONT_SIZES, BORDER_RADIUS } from "../constants/theme";
import { TodoInput } from "../components/TodoInput";
import { TodoItem } from "../components/TodoItem";
import { SearchBar } from "../components/SearchBar";
import { EmptyState } from "../components/EmptyState";
import { ThemeToggle } from "../components/ThemeToggle";
import { Todo, FilterType } from "../types";
import { Id } from "../convex/_generated/dataModel";

export default function HomeScreen() {
  const { theme, isDark } = useTheme();
  const [searchQuery, setSearchQuery] = useState("");
  const [filter, setFilter] = useState<FilterType>("all");

  // Convex hooks
  const todos =
    useQuery(api.todos.searchTodos, { searchTerm: searchQuery }) || [];
  const createTodo = useMutation(api.todos.createTodo);
  const updateTodo = useMutation(api.todos.updateTodo);
  const toggleTodo = useMutation(api.todos.toggleTodo);
  const deleteTodo = useMutation(api.todos.deleteTodo);

  const [isAdding, setIsAdding] = useState(false);

  // Filter todos
  const filteredTodos = useMemo(() => {
    switch (filter) {
      case "active":
        return todos.filter((todo: Todo) => !todo.completed);
      case "completed":
        return todos.filter((todo: Todo) => todo.completed);
      default:
        return todos;
    }
  }, [todos, filter]);

  // Stats
  const stats = useMemo(() => {
    const total = todos.length;
    const completed = todos.filter((t: Todo) => t.completed).length;
    const active = total - completed;
    return { total, completed, active };
  }, [todos]);

  const handleAddTodo = async (title: string, description?: string) => {
    setIsAdding(true);
    try {
      await createTodo({ title, description });
    } catch (error) {
      console.error("Error creating todo:", error);
    } finally {
      setIsAdding(false);
    }
  };

  const handleToggleTodo = async (id: Id<"todos">) => {
    try {
      await toggleTodo({ id });
    } catch (error) {
      console.error("Error toggling todo:", error);
    }
  };

  const handleDeleteTodo = async (id: Id<"todos">) => {
    try {
      await deleteTodo({ id });
    } catch (error) {
      console.error("Error deleting todo:", error);
    }
  };

  const handleEditTodo = async (
    id: Id<"todos">,
    title: string,
    description?: string
  ) => {
    try {
      await updateTodo({ id, title, description });
    } catch (error) {
      console.error("Error updating todo:", error);
    }
  };

  const renderFilterButton = (filterType: FilterType, label: string) => (
    <TouchableOpacity
      onPress={() => setFilter(filterType)}
      style={[
        styles.filterButton,
        {
          backgroundColor:
            filter === filterType ? theme.primary : theme.cardBackground,
          borderColor: filter === filterType ? theme.primary : theme.border,
        },
      ]}
    >
      <Text
        style={[
          styles.filterText,
          { color: filter === filterType ? "#FFFFFF" : theme.text },
        ]}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );

  // Add error handling
  if (todos === undefined) {
    return (
      <View style={[styles.container, { backgroundColor: theme.background }]}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={theme.primary} />
          <Text style={{ color: theme.text, marginTop: 16 }}>
            Connecting to Convex...
          </Text>
        </View>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <StatusBar
        barStyle={isDark ? "light-content" : "dark-content"}
        backgroundColor={theme.background}
      />

      {/* Header with gradient */}
      <LinearGradient
        colors={[theme.gradient1, theme.gradient2]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.header}
      >
        <View style={styles.headerContent}>
          <View>
            <Text style={styles.title}>TODO</Text>
            <Text style={[styles.subtitle, { color: theme.textSecondary }]}>
              {stats.active} active • {stats.completed} completed
            </Text>
          </View>
          <ThemeToggle />
        </View>
      </LinearGradient>

      {/* Main content */}
      <View style={styles.content}>
        <TodoInput onAddTodo={handleAddTodo} isLoading={isAdding} />

        <SearchBar
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholder="Search todos..."
        />

        {/* Filter buttons */}
        <View style={styles.filterContainer}>
          {renderFilterButton("all", `All (${stats.total})`)}
          {renderFilterButton("active", `Active (${stats.active})`)}
          {renderFilterButton("completed", `Completed (${stats.completed})`)}
        </View>

        {/* Todo list */}
        {todos === undefined ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color={theme.primary} />
          </View>
        ) : filteredTodos.length === 0 ? (
          <EmptyState
            message={
              searchQuery
                ? "No todos found"
                : filter === "active"
                  ? "No active todos"
                  : filter === "completed"
                    ? "No completed todos"
                    : "No todos yet. Add one to get started!"
            }
            emoji={searchQuery ? "🔍" : filter === "completed" ? "✅" : "📝"}
          />
        ) : (
          <FlatList
            data={filteredTodos}
            keyExtractor={(item: Todo) => item._id}
            renderItem={({ item }) => (
              <TodoItem
                todo={item}
                onToggle={handleToggleTodo}
                onDelete={handleDeleteTodo}
                onEdit={handleEditTodo}
              />
            )}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
          />
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingTop: SPACING.xxxl + 20,
    paddingBottom: SPACING.xxl,
    paddingHorizontal: SPACING.lg,
  },
  headerContent: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  title: {
    fontSize: FONT_SIZES.title,
    fontWeight: "bold",
    color: "#FFFFFF",
    letterSpacing: 2,
  },
  subtitle: {
    fontSize: FONT_SIZES.sm,
    marginTop: SPACING.xs,
    opacity: 0.9,
  },
  content: {
    flex: 1,
    paddingTop: SPACING.lg,
  },
  filterContainer: {
    flexDirection: "row",
    paddingHorizontal: SPACING.lg,
    marginBottom: SPACING.lg,
    gap: SPACING.sm,
  },
  filterButton: {
    flex: 1,
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.md,
    borderRadius: BORDER_RADIUS.md,
    alignItems: "center",
    borderWidth: 1,
  },
  filterText: {
    fontSize: FONT_SIZES.sm,
    fontWeight: "600",
  },
  listContent: {
    paddingBottom: SPACING.xxl,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
