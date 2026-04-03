import React from 'react';
import { View, StyleSheet } from 'react-native';
import { spacing } from '@/theme/spacing';
import { CloseButton } from './close-button';
import { Avatars } from './avatars';
import { GreenQuestionCard } from './green-question-card';
import { MainQuestionProps } from '../types';
/**
 * MainQuestion Component
 * 
 * Top section of the session result screen displaying:
 * - Close button for dismissal
 * - User avatars
 * - The interview question with company branding
 * 
 * @component
 * @param {MainQuestionProps} props - Component props
 * @returns {React.ReactElement} The main question section
 */export const MainQuestion: React.FC<MainQuestionProps> = ({ 
  questionText, 
  companyName,
  companyLogoUrl,
  onClosePress 
}) => {
  return (
    <View style={styles.topSection}>
      <CloseButton onPress={onClosePress} />
      <Avatars />
      <GreenQuestionCard 
        questionText={questionText}
        companyName={companyName}
        companyLogoUrl={companyLogoUrl}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  topSection: {
    paddingTop: spacing.xl,
    paddingHorizontal: spacing.l,
    paddingBottom: spacing.l,
    position: 'relative',
    alignItems: 'center',
  },
});
