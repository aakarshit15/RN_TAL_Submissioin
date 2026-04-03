import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Image } from 'expo-image';
import { Text } from '@/components/ui/text';
import { spacing } from '@/theme/spacing';
import { Question } from '@/types';
import { GlossOverlay } from './gloss-overlay';
import { OutlinedNumber } from './outlined-number';
import { MainCardProps } from '../types';

/**
 * MainCard Component
 * 
 * Individual question card displaying:
 * - company name and logo
 * - question badge with number and completion count
 * - 3D shadow effect for depth
 * - glossy overlay for visual polish
 * 
 * @component
 * @param {MainCardProps} props - Component props including question data and theme colors
 * @returns {React.ReactElement} The main card element
 */
export const MainCard: React.FC<MainCardProps> = ({ question, theme }) => {
  return (
    <View style={styles.cardAssembly}>
      {/* --- 1. Main Card --- */}
      <View style={[styles.cardShadowBase, { backgroundColor: theme.cardShadow }]}>
        <View style={[styles.cardInner, { backgroundColor: theme.cardBg }]}>
          <GlossOverlay />
          <Text style={[styles.companyText, { color: theme.text }]}>
            {question.companyName}
          </Text>
          <View style={styles.logoContainer}>
            <Image 
              source={{ uri: question.companyLogoUrl }} 
              style={styles.logo} 
              contentFit="contain" 
              cachePolicy="memory-disk"
            />
          </View>
          <View style={[styles.badgeShadowBase, { backgroundColor: theme.badgeShadow }]}>
            <View style={[styles.badgeInner, { backgroundColor: theme.badgeBg }]}>
              <GlossOverlay />
              <OutlinedNumber number={question.questionNumber} />
            </View>
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  cardAssembly: {
    flexDirection: 'row',
    alignItems: 'center',
    position: 'relative',
    height: 80,
    marginRight: 30,
  },

  // --- Main Card 3D Setup ---
  cardShadowBase: {
    borderRadius: 30,
    paddingBottom: 0,
    minWidth: 235,
    height: 80,
  },
  cardInner: {
    height: "90%",
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: spacing.l,
    paddingRight: 60,
    paddingVertical: 16,
    borderRadius: 30,
    overflow: 'hidden',
  },

  // --- Badge 3D Setup ---
  badgeShadowBase: {
    position: 'absolute',
    right: -4,
    borderRadius: 45,
    paddingRight: 4,
  },
  badgeInner: {
    width: 76,
    height: 76,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },

  // --- Text & Logos ---
  companyText: { 
    fontSize: 18, 
    fontWeight: '600', 
    marginRight: spacing.s, 
    zIndex: 2 
  },
  logoContainer: {
    width: 28, 
    height: 28, 
    borderRadius: 14, 
    backgroundColor: '#fff',
    justifyContent: 'center', 
    alignItems: 'center', 
    zIndex: 10
  },
  logo: { 
    width: 20, 
    height: 20
  },
});
