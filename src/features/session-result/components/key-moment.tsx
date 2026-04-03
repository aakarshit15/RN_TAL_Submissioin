import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text } from '@/components/ui/text';
import { KeyMomentProps } from '../types';

export const KeyMoment: React.FC<KeyMomentProps> = ({ timestamp, description }) => {
  return (
    <View style={styles.momentItem}>
      <Text style={styles.momentTimestamp}>{timestamp}</Text>
      <Text style={styles.momentDescription}>{description}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  momentItem: {
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  momentTimestamp: {
    color: '#1C75D8',
    fontWeight: '600',
    fontSize: 14,
    marginBottom: 8,
  },
  momentDescription: {
    color: '#4A4A4A',
    fontSize: 15,
    lineHeight: 22,
  },
});
