import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text } from '@/components/ui/text';
import { spacing } from '@/theme/spacing';
import { colors } from '@/theme/colors';

export const LoginText = () => (
  <View style={styles.header}>
    <Text variant="h1" style={styles.title}>
      <Text variant="h1" style={styles.titleHighlight}>Kickstart</Text> your journey
    </Text>
    <Text variant="body" style={styles.subtitle}>
      We will send you an OTP to verify your number.
    </Text>
  </View>
);

const styles = StyleSheet.create({
  header: {
    marginBottom: spacing.l,
  },
  title: {
    fontSize: 32,
    marginBottom: spacing.s,
  },
  titleHighlight: {
    color: colors.primary,
  },
  subtitle: {
    color: colors.backgroundSecondary,
  },
});