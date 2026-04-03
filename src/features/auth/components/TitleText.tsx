import React from 'react';
import { Text, StyleSheet } from 'react-native';
import { Text as AppText } from '@/components/ui/text';
import { spacing } from '@/theme/spacing';
import { colors } from '@/theme/colors';

export const TitleText = () => (
  <AppText variant="h1" style={styles.title}>
    Practice Top Interview{''}
    Questions <AppText style={styles.titleHighlight}>with AI</AppText>
  </AppText>
);

const styles = StyleSheet.create({
  title: {
    textAlign: 'center',
    fontSize: 26,
    fontWeight: '700',
    lineHeight: 36,
    color: colors.textPrimary,
  },
  titleHighlight: {
    color: colors.primary,
  },
});