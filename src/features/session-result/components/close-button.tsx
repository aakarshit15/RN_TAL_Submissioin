import React from 'react';
import { Pressable, StyleSheet } from 'react-native';
import { Image } from 'expo-image';
import { spacing } from '@/theme/spacing';
import { colors } from '@/theme/colors';
import { CloseButtonProps } from '../types';

export const CloseButton: React.FC<CloseButtonProps> = ({ onPress }) => {
  return (
    <Pressable style={styles.closeButton} onPress={onPress}>
      <Image 
        source={require('@assets/session-result/icons/cross.png')} 
        style={styles.closeIcon} 
        contentFit="contain" 
      />
    </Pressable>
  );
};

const styles = StyleSheet.create({
  closeButton: {
    position: 'absolute',
    top: spacing.xl,
    right: spacing.l,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.tealAccent,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
    borderWidth: 1,
    borderColor: colors.tealAccentDark,
    borderBottomWidth: 5
  },
  closeIcon: {
    width: 16,
    height: 16,
  },
});
