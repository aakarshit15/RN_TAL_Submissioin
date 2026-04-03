import React from 'react';
import { View, StyleSheet, Pressable } from 'react-native';
import { Image } from 'expo-image';
import { Text } from '@/components/ui/text';
import { spacing } from '@/theme/spacing';
import { HeaderProps } from '../types';

export const Header: React.FC<HeaderProps> = ({ title, onBackPress }) => {
  return (
    <View style={styles.header}>
      <Pressable style={styles.backButton} onPress={onBackPress}>
        <Image 
          source={require('@assets/settings/icons/back.png')} 
          style={styles.backIcon} 
          contentFit="contain" 
        />
      </Pressable>
      <Text style={styles.headerTitle}>{title}</Text>
      <View style={styles.backButtonPlaceholder} />
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.l,
    paddingTop: spacing.m,
    paddingBottom: spacing.l,
    marginTop: 20,
  },
  backButton: {
    width: 24,
    height: 24,
    justifyContent: 'center',
  },
  backIcon: {
    width: 20,
    height: 20,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#333333',
  },
  backButtonPlaceholder: {
    width: 24,
  },
});
