import React from 'react';
import { View, StyleSheet, Pressable } from 'react-native';
import { Image } from 'expo-image';
import { Text } from '@/components/ui/text';
import { spacing } from '@/theme/spacing';
import { colors } from '@/theme/colors';
import { Question } from '@/types';
import { ExpandedTooltipProps } from '../types';

export const ExpandedTooltip: React.FC<ExpandedTooltipProps> = ({ 
  question, 
  onFeedbackPress,
  onAIVsAIPress,
}) => {
  return (
    <View style={styles.expandedWrapper}>
      {/* The upward pointing triangle */}
      <View style={styles.expandedTail} />
      
      <View style={styles.expandedCard}>
        <Text style={styles.expandedQuestionText}>{question.text}</Text>
        
        <View style={styles.expandedMetaRow}>
          <Text style={styles.expandedMetaText}>Asked by {question.companyName}</Text>
          <View style={styles.durationPill}>
            <Image 
              source={require('@assets/home/open/icons/stopwatch.png')} 
              style={styles.metaIcon} 
              contentFit="contain"
            />
            <Text style={styles.expandedMetaText}>{question.durationMinutes} mins</Text>
          </View>
        </View>

        {/* Custom 3D Feedback Button */}
        <Pressable style={styles.feedbackBtn} onPress={() => onFeedbackPress(question.id)}>
          <Text style={styles.feedbackBtnText}>FEEDBACK</Text>
        </Pressable>

        {/* Custom 3D AI (Listen) Button */}
        <Pressable style={styles.aiBtn} onPress={() => onAIVsAIPress(question.id)}>
          <Image 
            source={require('@assets/home/open/icons/headphone.png')} 
            style={styles.btnIcon} 
            contentFit="contain"
          />
          <Text style={styles.aiBtnText}>AI VS AI (LISTEN)</Text>
        </Pressable>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  expandedWrapper: {
    width: '100%',
    paddingHorizontal: spacing.m,
    marginTop: -8,
  },
  expandedTail: {
    width: 0,
    height: 0,
    borderLeftWidth: 12,
    borderRightWidth: 12,
    borderBottomWidth: 12,
    borderStyle: 'solid',
    backgroundColor: 'transparent',
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderBottomColor: colors.yellowAccent,
    alignSelf: 'center',
  },
  expandedCard: {
    backgroundColor: colors.yellowAccent,
    borderRadius: 16,
    padding: spacing.l,
  },
  expandedQuestionText: {
    fontSize: 18,
    fontWeight: '800',
    color: colors.textPrimary,
    marginBottom: spacing.m,
    lineHeight: 24,
  },
  expandedMetaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.l,
  },
  expandedMetaText: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.textSecondary,
  },
  durationPill: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  metaIcon: {
    width: 18,
    height: 18,
    marginRight: 6,
  },
  
  // Custom 3D Buttons for the Expanded Card
  feedbackBtn: {
    backgroundColor: colors.background,
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    marginBottom: spacing.m,
    borderBottomWidth: 4,
    borderBottomColor: colors.border, 
  },
  feedbackBtnText: {
    color: colors.success,
    fontWeight: '800',
    fontSize: 16,
    letterSpacing: 0.5,
  },
  aiBtn: {
    backgroundColor: colors.brownAccent,
    borderRadius: 12,
    paddingVertical: 14,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    borderBottomWidth: 4,
    borderBottomColor: colors.brownAccentDark, 
  },
  aiBtnText: {
    color: colors.textInverse,
    fontWeight: '800',
    fontSize: 16,
    letterSpacing: 0.5,
  },
  btnIcon: {
    width: 20,
    height: 20,
    marginRight: 8,
  },
});
