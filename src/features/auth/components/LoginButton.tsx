import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Button } from '@/components/ui/button';
import { spacing } from '@/theme/spacing';
import { LoginButtonProps } from '../types';

export const LoginButton: React.FC<LoginButtonProps> = ({ disabled, onPress }) => (
  <View style={styles.footer}>
    <Button
      title="Continue"
      onPress={onPress}
      variant={disabled ? 'outline' : 'primary'}
      disabled={disabled}
    />
  </View>
);

const styles = StyleSheet.create({
  footer: {
    paddingBottom: spacing.l,
  },
});