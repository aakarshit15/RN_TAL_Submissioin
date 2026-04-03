import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text } from '@/components/ui/text';
import { spacing } from '@/theme/spacing';
import { Row } from './row';
import { WhatWorkedWellProps } from '../types';

export const WhatWorkedWell: React.FC<WhatWorkedWellProps> = ({ items }) => {
  return (
    <View>
      <Text style={styles.sectionTitle}>What worked well</Text>
      <View style={styles.listGroup}>
        {items.map((item, index) => (
          <Row key={`well-${index}`} text={item} />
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
