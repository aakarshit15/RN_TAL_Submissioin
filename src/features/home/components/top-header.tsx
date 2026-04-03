import React from 'react';
import { View, StyleSheet, Pressable } from 'react-native';
import { Image } from 'expo-image';
import { Text } from '@/components/ui/text';
import { spacing } from '@/theme/spacing';
import { colors } from '@/theme/colors';
import { TopHeaderProps } from '../types';

export const TopHeader: React.FC<TopHeaderProps> = ({ 
  onMenuPress,
  streakCount = 8 
}) => {
  return (
    <View style={styles.header}>
      <Text style={styles.brandLogoText}>Ready!</Text>
      
      <View style={styles.headerRight}>
        <View style={styles.streakBadge}>
          <Image 
            source={require("@assets/home/icons/lightning.svg")}
            style={styles.lightningIcon}
          />
          <Text style={styles.streakText}>{streakCount}</Text>
        </View>
        <Pressable 
          style={styles.menuIconContainer}
          onPress={onMenuPress}
        >
          <Image
            source={require("@assets/home/icons/menu-icon.png")}
            contentFit='contain'
            style={styles.menuIcon}
          />
        </Pressable>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.l,
    paddingTop: spacing.m,
    paddingBottom: spacing.s,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  streakBadge: {
    backgroundColor: '#00D18B', 
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    marginRight: spacing.s,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 5
  },
  lightningIcon: { 
    width: 10, 
    height: 10 
  },
  streakText: { 
    color: '#FFF', 
    fontWeight: 'bold' 
  },
  menuIconContainer: {
    backgroundColor: '#F5F5F5',
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  menuIcon: { 
    width: 20, 
    height: 20 
  },
  brandLogoText: {
    color: colors.primary,
    fontFamily: 'Onest', 
    fontSize: 24,
    lineHeight: 31,
    letterSpacing: -0.48, 
    fontWeight: '800', 
  },
});
