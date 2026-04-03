import React from 'react';
import { View, StyleSheet, ImageSourcePropType, StyleProp, ImageStyle, ViewStyle } from 'react-native';
import { Image } from 'expo-image';
import { colors } from '@/theme/colors';

interface LogoProps {
  source: ImageSourcePropType;
  style: StyleProp<ViewStyle>;
  logoStyle: StyleProp<ImageStyle>;
}

export const Logo = ({ source, style, logoStyle }: LogoProps) => (
  <View style={[styles.logoBadge, style]}>
    <Image source={source} style={logoStyle} contentFit="contain" />
  </View>
);

const styles = StyleSheet.create({
  logoBadge: {
    position: 'absolute',
    backgroundColor: colors.background,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#E8F4FE',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
  },
});
