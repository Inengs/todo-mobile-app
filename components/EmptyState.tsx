// components/EmptyState.tsx

import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { useTheme } from "../contexts/ThemeContext";
import { SPACING, FONT_SIZES } from "../constants/theme";

interface EmptyStateProps {
  message?: string;
  emoji?: string;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  message = "No todos yet. Add one to get started!",
  emoji = "📝",
}) => {
  const { theme } = useTheme();

  return (
    <View style={styles.container}>
      <Text style={styles.emoji}>{emoji}</Text>
      <Text style={[styles.message, { color: theme.textSecondary }]}>
        {message}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: SPACING.xxxl * 2,
    paddingHorizontal: SPACING.xxl,
  },
  emoji: {
    fontSize: 64,
    marginBottom: SPACING.lg,
  },
  message: {
    fontSize: FONT_SIZES.md,
    textAlign: "center",
    lineHeight: 22,
  },
});
