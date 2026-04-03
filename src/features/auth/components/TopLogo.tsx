import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Image } from 'expo-image';
import { spacing } from '@/theme/spacing';

export const TopLogo = () => (
  <View style={styles.header}>
    <Image
      source={require('@assets/logo.png')}
      style={styles.logo}
      contentFit="contain"
      cachePolicy="memory-disk"
    />
  </View>
);

const styles = StyleSheet.create({
  header: {
    alignItems: 'center',
    marginTop: spacing.xl,
  },
  logo: {
    width: 120,
    height: 40,
  },
});