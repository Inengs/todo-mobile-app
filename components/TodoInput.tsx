// components/TodoInput.tsx

import React, { useState } from "react";
import {
  View,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Text,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { useTheme } from "../contexts/ThemeContext";
import { SPACING, FONT_SIZES, BORDER_RADIUS } from "../constants/theme";
import * as Haptics from "expo-haptics";

interface TodoInputProps {
  onAddTodo: (title: string, description?: string) => void;
  isLoading?: boolean;
}

export const TodoInput: React.FC<TodoInputProps> = ({
  onAddTodo,
  isLoading,
}) => {
  const { theme } = useTheme();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [showDescription, setShowDescription] = useState(false);

  const handleSubmit = () => {
    if (title.trim()) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
      onAddTodo(title.trim(), description.trim() || undefined);
      setTitle("");
      setDescription("");
      setShowDescription(false);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      keyboardVerticalOffset={Platform.OS === "ios" ? 90 : 0}
    >
      <View
        style={[styles.container, { backgroundColor: theme.cardBackground }]}
      >
        <View style={styles.inputContainer}>
          <TextInput
            style={[styles.input, { color: theme.text }]}
            value={title}
            onChangeText={setTitle}
            placeholder="Add a new todo..."
            placeholderTextColor={theme.placeholderText}
            editable={!isLoading}
            returnKeyType="done"
            onSubmitEditing={handleSubmit}
          />

          {showDescription && (
            <TextInput
              style={[
                styles.descriptionInput,
                { color: theme.text, borderTopColor: theme.border },
              ]}
              value={description}
              onChangeText={setDescription}
              placeholder="Add description (optional)"
              placeholderTextColor={theme.placeholderText}
              multiline
              numberOfLines={2}
              editable={!isLoading}
            />
          )}
        </View>

        <View style={styles.buttonContainer}>
          {!showDescription && title.trim().length > 0 && (
            <TouchableOpacity
              onPress={() => setShowDescription(true)}
              style={[styles.descButton, { borderColor: theme.border }]}
              disabled={isLoading}
            >
              <Text
                style={[styles.descButtonText, { color: theme.textSecondary }]}
              >
                + Description
              </Text>
            </TouchableOpacity>
          )}

          <TouchableOpacity
            onPress={handleSubmit}
            style={[
              styles.addButton,
              {
                backgroundColor: title.trim() ? theme.primary : theme.border,
              },
            ]}
            disabled={!title.trim() || isLoading}
            activeOpacity={0.8}
          >
            {isLoading ? (
              <ActivityIndicator color="#FFFFFF" size="small" />
            ) : (
              <Text style={styles.addButtonText}>+</Text>
            )}
          </TouchableOpacity>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: SPACING.lg,
    borderRadius: BORDER_RADIUS.lg,
    marginHorizontal: SPACING.lg,
    marginBottom: SPACING.lg,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  inputContainer: {
    marginBottom: SPACING.md,
  },
  input: {
    fontSize: FONT_SIZES.md,
    paddingVertical: SPACING.sm,
    paddingHorizontal: 0,
  },
  descriptionInput: {
    fontSize: FONT_SIZES.sm,
    paddingVertical: SPACING.sm,
    paddingHorizontal: 0,
    borderTopWidth: 1,
    marginTop: SPACING.sm,
    paddingTop: SPACING.md,
    minHeight: 50,
  },
  buttonContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-end",
  },
  descButton: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: BORDER_RADIUS.md,
    borderWidth: 1,
    marginRight: SPACING.sm,
  },
  descButtonText: {
    fontSize: FONT_SIZES.sm,
    fontWeight: "500",
  },
  addButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
  },
  addButtonText: {
    color: "#FFFFFF",
    fontSize: 24,
    fontWeight: "300",
  },
});
