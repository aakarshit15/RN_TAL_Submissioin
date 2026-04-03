import React from 'react';
import { Text as RNText, TextProps as RNTextProps, StyleSheet } from 'react-native';
import { colors } from '@/theme/colors';
import { typography } from '@/theme/typography';

interface CustomTextProps extends RNTextProps {
  variant?: 'h1' | 'h2' | 'body' | 'caption';
  color?: string;
}

export const Text = ({ 
  variant = 'body', 
  color = colors.textPrimary,
  style, 
  children, 
  ...rest 
}: CustomTextProps) => {
  return (
    <RNText 
      style={[
        styles.base,
        styles[variant], 
        { color }, 
        style
      ]} 
      {...rest}
    >
      {children}
    </RNText>
  );
};

const styles = StyleSheet.create({
  base: {
    fontFamily: typography.fonts.inter.normal, 
  },
  h1: {
    fontSize: 24,
    fontFamily: typography.fonts.inter.bold,
  },
  h2: {
    fontSize: 20,
    fontFamily: typography.fonts.inter.semiBold,
  },
  body: {
    fontSize: 16,
  },
  caption: {
    fontSize: 12,
    color: colors.textSecondary,
  },
});