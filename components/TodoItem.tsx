// components/TodoItem.tsx

import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  Alert,
} from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from "react-native-reanimated";
import { Gesture, GestureDetector } from "react-native-gesture-handler";
import { useTheme } from "../contexts/ThemeContext";
import { SPACING, FONT_SIZES, BORDER_RADIUS } from "../constants/theme";
import { TodoItemProps } from "../types";
import * as Haptics from "expo-haptics";

export const TodoItem: React.FC<TodoItemProps> = ({
  todo,
  onToggle,
  onDelete,
  onEdit,
}) => {
  const { theme } = useTheme();
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(todo.title);
  const [editDescription, setEditDescription] = useState(
    todo.description || ""
  );

  const translateX = useSharedValue(0);
  const scale = useSharedValue(1);

  const panGesture = Gesture.Pan()
    .onUpdate((e) => {
      if (e.translationX < 0) {
        translateX.value = e.translationX;
      }
    })
    .onEnd((e) => {
      if (e.translationX < -80) {
        translateX.value = withSpring(-100);
      } else {
        translateX.value = withSpring(0);
      }
    });

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }, { scale: scale.value }],
  }));

  const handleToggle = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    scale.value = withSpring(0.95, {}, () => {
      scale.value = withSpring(1);
    });
    onToggle(todo._id);
  };

  const handleDelete = () => {
    Alert.alert("Delete Todo", "Are you sure you want to delete this todo?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: () => {
          Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
          onDelete(todo._id);
        },
      },
    ]);
  };

  const handleSaveEdit = () => {
    if (editTitle.trim()) {
      onEdit(todo._id, editTitle.trim(), editDescription.trim() || undefined);
      setIsEditing(false);
    }
  };

  const handleCancelEdit = () => {
    setEditTitle(todo.title);
    setEditDescription(todo.description || "");
    setIsEditing(false);
  };

  return (
    <View style={styles.wrapper}>
      <GestureDetector gesture={panGesture}>
        <Animated.View
          style={[
            styles.container,
            { backgroundColor: theme.cardBackground },
            animatedStyle,
          ]}
        >
          <TouchableOpacity
            onPress={handleToggle}
            style={[
              styles.checkbox,
              {
                borderColor: todo.completed
                  ? theme.checkboxChecked
                  : theme.checkboxBorder,
                backgroundColor: todo.completed
                  ? theme.checkboxChecked
                  : "transparent",
              },
            ]}
            activeOpacity={0.7}
          >
            {todo.completed && <Text style={styles.checkmark}>✓</Text>}
          </TouchableOpacity>

          <View style={styles.contentContainer}>
            {isEditing ? (
              <>
                <TextInput
                  style={[
                    styles.editInput,
                    { color: theme.text, borderColor: theme.border },
                  ]}
                  value={editTitle}
                  onChangeText={setEditTitle}
                  autoFocus
                />
                <TextInput
                  style={[
                    styles.editDescriptionInput,
                    { color: theme.textSecondary, borderColor: theme.border },
                  ]}
                  value={editDescription}
                  onChangeText={setEditDescription}
                  placeholder="Description (optional)"
                  placeholderTextColor={theme.placeholderText}
                  multiline
                />
                <View style={styles.editButtons}>
                  <TouchableOpacity
                    onPress={handleCancelEdit}
                    style={styles.editButton}
                  >
                    <Text
                      style={[
                        styles.editButtonText,
                        { color: theme.textSecondary },
                      ]}
                    >
                      Cancel
                    </Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={handleSaveEdit}
                    style={[
                      styles.editButton,
                      { backgroundColor: theme.primary },
                    ]}
                  >
                    <Text style={[styles.editButtonText, { color: "#FFF" }]}>
                      Save
                    </Text>
                  </TouchableOpacity>
                </View>
              </>
            ) : (
              <>
                <Text
                  style={[
                    styles.title,
                    {
                      color: theme.text,
                      textDecorationLine: todo.completed
                        ? "line-through"
                        : "none",
                      opacity: todo.completed ? 0.5 : 1,
                    },
                  ]}
                >
                  {todo.title}
                </Text>
                {todo.description && (
                  <Text
                    style={[
                      styles.description,
                      {
                        color: theme.textSecondary,
                        opacity: todo.completed ? 0.5 : 1,
                      },
                    ]}
                  >
                    {todo.description}
                  </Text>
                )}
              </>
            )}
          </View>

          {!isEditing && (
            <View style={styles.actions}>
              <TouchableOpacity
                onPress={() => setIsEditing(true)}
                style={styles.actionButton}
              >
                <Text style={{ fontSize: 18 }}>✏️</Text>
              </TouchableOpacity>
            </View>
          )}
        </Animated.View>
      </GestureDetector>

      <TouchableOpacity
        style={[styles.deleteButton, { backgroundColor: theme.danger }]}
        onPress={handleDelete}
      >
        <Text style={styles.deleteText}>🗑️</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: SPACING.md,
    marginHorizontal: SPACING.lg,
  },
  container: {
    flexDirection: "row",
    alignItems: "center",
    padding: SPACING.lg,
    borderRadius: BORDER_RADIUS.lg,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 2,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    justifyContent: "center",
    alignItems: "center",
    marginRight: SPACING.md,
  },
  checkmark: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "bold",
  },
  contentContainer: {
    flex: 1,
  },
  title: {
    fontSize: FONT_SIZES.md,
    fontWeight: "500",
    marginBottom: 2,
  },
  description: {
    fontSize: FONT_SIZES.sm,
    marginTop: SPACING.xs,
  },
  actions: {
    flexDirection: "row",
    marginLeft: SPACING.sm,
  },
  actionButton: {
    padding: SPACING.xs,
  },
  deleteButton: {
    position: "absolute",
    right: 0,
    top: 0,
    bottom: 0,
    width: 80,
    justifyContent: "center",
    alignItems: "center",
    borderTopRightRadius: BORDER_RADIUS.lg,
    borderBottomRightRadius: BORDER_RADIUS.lg,
  },
  deleteText: {
    fontSize: 24,
  },
  editInput: {
    fontSize: FONT_SIZES.md,
    borderWidth: 1,
    borderRadius: BORDER_RADIUS.sm,
    padding: SPACING.sm,
    marginBottom: SPACING.sm,
  },
  editDescriptionInput: {
    fontSize: FONT_SIZES.sm,
    borderWidth: 1,
    borderRadius: BORDER_RADIUS.sm,
    padding: SPACING.sm,
    marginBottom: SPACING.sm,
    minHeight: 60,
  },
  editButtons: {
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: SPACING.sm,
  },
  editButton: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: BORDER_RADIUS.sm,
  },
  editButtonText: {
    fontSize: FONT_SIZES.sm,
    fontWeight: "600",
  },
});
