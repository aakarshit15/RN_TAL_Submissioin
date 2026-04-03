import React from 'react';
import { View, StyleSheet, Pressable } from 'react-native';
import { Text } from '@/components/ui/text';
import { spacing } from '@/theme/spacing';
import { Question } from '@/types';
import { QuestionCardProps } from '../types';
import { MainCard } from './main-card';
import { ExpandedTooltip } from './expanded-tooltip';
import { MilestoneBanner } from './milestone-banner';

const WINDING_PATH_OFFSETS = [-50, -10, 10, 80, 30, -10, -50, -10, 30];

export const QuestionCard = ({ question, index, onPress, isExpanded, onFeedbackPress, onAIVsAIPress }: QuestionCardProps) => {
  
  // Exact color matches from the provided image
  let theme = {
    cardBg: '#E6E6E6', cardShadow: '#A0A0A0', 
    badgeBg: '#CCCCCC', badgeShadow: '#808080', text: '#333'
  };
  if (index === 0) {
    theme = {
      cardBg: '#CCF5C9', cardShadow: '#00A300',
      badgeBg: '#42D12A', badgeShadow: '#008A00', text: '#000'
    };
  } else if (index === 1) {
    theme = {
      cardBg: '#FDF0C6', cardShadow: '#D49600', 
      badgeBg: '#F4B913', badgeShadow: '#B37D00', text: '#000'
    };
  }

  const translateX = WINDING_PATH_OFFSETS[index] || 0;

  return (
    <View style={styles.wrapper}>

      <Pressable onPress={onPress} style={[styles.meanderContainer, { transform: [{ translateX }] }]}>
        
        {index === 0 && (
          <View style={styles.tooltipContainer}>
            <View style={styles.tooltip}>
              <Text style={styles.tooltipText}>START</Text>
            </View>
            <View style={styles.tooltipTail} />
          </View>
        )}

        <MainCard question={question} theme={theme} />

      </Pressable>

      {/* --- Expanded State Inline Tooltip --- */}
      {isExpanded && (
        <ExpandedTooltip 
          question={question} 
          onFeedbackPress={onFeedbackPress}
          onAIVsAIPress={onAIVsAIPress}
        />
      )}

      {/* --- Milestone Banner --- */}
      {question.questionNumber === 3 && (
        <MilestoneBanner 
          completedCount={question.completedTodayCount}
          questionNumber={question.questionNumber}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: { 
    width: '100%', 
    marginVertical: 12 
  },
  meanderContainer: { 
    alignSelf: 'center', 
    alignItems: 'center' 
  },
  
  // --- Tooltip & START Badge ---
  tooltipContainer: { 
    position: 'absolute', 
    top: -35, 
    right: 30, 
    alignItems: 'center', 
    zIndex: 10 
  },
  tooltip: { 
    backgroundColor: '#FFF', 
    paddingHorizontal: spacing.m, 
    paddingVertical: 6, 
    borderRadius: 8, 
    borderWidth: 1, 
    borderColor: '#E5E5E5' 
  },
  tooltipText: { 
    color: '#2ECA1E', 
    fontWeight: 'bold', 
    fontSize: 14 
  },
  tooltipTail: { 
    width: 10, 
    height: 10, 
    backgroundColor: '#FFF', 
    borderBottomWidth: 1, 
    borderRightWidth: 1, 
    borderTopWidth: 1,
    borderColor: '#E5E5E5', 
    transform: [{ rotate: '45deg' }, { translateY: -5 }] 
  },
});