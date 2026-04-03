import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text } from '@/components/ui/text';
import { OutlinedNumberProps } from '../types';

export const OutlinedNumber: React.FC<OutlinedNumberProps> = ({ number }) => (
  <View style={styles.outlineContainer}>
    {/* The 4 border layers */}
    <Text style={[styles.numberStroke, { top: -1.5, left: -1.5 }]}>{number}</Text>
    <Text style={[styles.numberStroke, { top: -1.5, left: 1.5 }]}>{number}</Text>
    <Text style={[styles.numberStroke, { top: 1.5, left: -1.5 }]}>{number}</Text>
    <Text style={[styles.numberStroke, { top: 1.5, left: 1.5 }]}>{number}</Text>
    {/* The core white text */}
    <Text style={styles.numberCore}>{number}</Text>
  </View>
);

const styles = StyleSheet.create({
  outlineContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 2,
  },
  numberCore: {
    fontSize: 42,
    fontWeight: '900',
    color: '#FFF',
    fontStyle: 'italic',
  },
  numberStroke: {
    position: 'absolute',
    fontSize: 42,
    fontWeight: '900',
    color: '#333',
    fontStyle: 'italic',
  },
});
