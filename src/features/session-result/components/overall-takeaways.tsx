import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text } from '@/components/ui/text';
import { spacing } from '@/theme/spacing';
import { Row } from './row';
import { OverallTakeawaysProps } from '../types';

export const OverallTakeaways: React.FC<OverallTakeawaysProps> = ({ items }) => {
  return (
    <View>
      <Text style={styles.sectionTitle}>Overall takeaways</Text>
      <View style={styles.listGroup}>
        {items.map((item, index) => (
          <Row key={`takeaway-${index}`} text={item} />
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#333333',
    marginBottom: spacing.m,
  },
  listGroup: {
    marginBottom: spacing.xl,
  },
});
