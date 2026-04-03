import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text } from '@/components/ui/text';
import { spacing } from '@/theme/spacing';
import { RowProps } from '../types';

export const Row: React.FC<RowProps> = ({ text }) => {
  return (
    <View style={styles.bulletRow}>
      <Text style={styles.bulletIcon}>✦</Text>
      <Text style={styles.bulletText}>{text}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  bulletRow: {
    flexDirection: 'row',
    marginBottom: spacing.s,
    alignItems: 'flex-start',
  },
  bulletIcon: {
    color: '#888888',
    fontSize: 16,
    marginRight: 8,
    marginTop: 1,
  },
  bulletText: {
    flex: 1,
    fontSize: 15,
    color: '#4A4A4A',
    lineHeight: 22,
  },
});
