// components/ThemeToggle.tsx

import React, { useEffect } from "react";
import { TouchableOpacity, StyleSheet, View } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  interpolate,
} from "react-native-reanimated";
import { useTheme } from "../contexts/ThemeContext";
import * as Haptics from "expo-haptics";

const AnimatedTouchable = Animated.createAnimatedComponent(TouchableOpacity);

export const ThemeToggle: React.FC = () => {
  const { toggleTheme, isDark, theme } = useTheme();
  const rotation = useSharedValue(isDark ? 1 : 0);

  useEffect(() => {
    rotation.value = withSpring(isDark ? 1 : 0, {
      damping: 15,
      stiffness: 150,
    });
  }, [isDark]);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [
        {
          rotate: `${interpolate(rotation.value, [0, 1], [0, 180])}deg`,
        },
      ],
    };
  });

  const handlePress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    toggleTheme();
  };

  return (
    <AnimatedTouchable
      onPress={handlePress}
      style={[
        styles.container,
        { backgroundColor: theme.cardBackground },
        animatedStyle,
      ]}
      activeOpacity={0.7}
    >
      <View style={styles.iconContainer}>
        {isDark ? (
          // Moon Icon
          <View style={styles.moon}>
            <View
              style={[styles.moonCrater, { backgroundColor: theme.background }]}
            />
          </View>
        ) : (
          // Sun Icon
          <View style={styles.sun}>
            <View
              style={[styles.sunCore, { backgroundColor: theme.primary }]}
            />
            {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
              <View
                key={angle}
                style={[
                  styles.sunRay,
                  { backgroundColor: theme.primary },
                  {
                    transform: [{ rotate: `${angle}deg` }, { translateY: -10 }],
                  },
                ]}
              />
            ))}
          </View>
        )}
      </View>
    </AnimatedTouchable>
  );
};

const styles = StyleSheet.create({
  container: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  iconContainer: {
    width: 24,
    height: 24,
    justifyContent: "center",
    alignItems: "center",
  },
  sun: {
    width: 24,
    height: 24,
    justifyContent: "center",
    alignItems: "center",
  },
  sunCore: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  sunRay: {
    position: "absolute",
    width: 2,
    height: 6,
    borderRadius: 1,
  },
  moon: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: "#FDB813",
    justifyContent: "center",
    alignItems: "center",
  },
  moonCrater: {
    width: 6,
    height: 6,
    borderRadius: 3,
    position: "absolute",
    top: 4,
    right: 4,
  },
});
