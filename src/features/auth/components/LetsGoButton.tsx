import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Button } from '@/components/ui/button';
import { spacing } from '@/theme/spacing';
import { LetsGoButtonProps } from '../types';

export const LetsGoButton: React.FC<LetsGoButtonProps> = ({ onPress }) => (
  <View style={styles.container}>
    <Button title="Let's go" onPress={onPress} icon={require('@assets/auth/welcome/icons/checkbox-tick.svg')} />
  </View>
);

const styles = StyleSheet.create({
  container: {
    width: '100%',
    alignItems: 'center',
    marginTop: spacing.m,
  },
});