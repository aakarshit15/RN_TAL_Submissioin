import React from 'react';
import { StyleSheet } from 'react-native';
import { Text } from '@/components/ui/text';
import { spacing } from '@/theme/spacing';
import { colors } from '@/theme/colors';

export const TermsAndConditions = () => (
  <Text variant="caption" style={styles.disclaimerText}>
    By continuing, you acknowledge agreeing to our{''}
    <Text variant="caption" style={styles.linkText}>terms of service</Text>
    {' and '}
    <Text variant="caption" style={styles.linkText}>privacy policy</Text>
  </Text>
);

const styles = StyleSheet.create({
  disclaimerText: {
    textAlign: 'center',
    marginTop: spacing.m,
    color: colors.textSecondary,
    lineHeight: 18,
  },
  linkText: {
    textDecorationLine: 'underline',
    color: colors.textSecondary,
  },
});