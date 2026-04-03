import React from 'react';
import { View, StyleSheet } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import { spacing } from '@/theme/spacing';
import { Question } from '@/types';
import { QuestionCard } from './question-card';
import { MeanderingListProps } from '../types';

export const MeanderingList: React.FC<MeanderingListProps> = ({
  data,
  expandedId,
  onCardPress,
  onFeedbackPress,
  onAIVsAIPress,
}) => {
  return (
    <View style={styles.listContainer}>
      <FlashList
        data={data}
        extraData={expandedId}
        renderItem={({ item, index }) => (
          <QuestionCard 
            question={item} 
            index={index} 
            isExpanded={expandedId === item.id}
            onPress={() => onCardPress(item.id)}
            onFeedbackPress={(questionId) => onFeedbackPress(questionId)}
            onAIVsAIPress={(questionId) => onAIVsAIPress(questionId)}
          />
        )}
        estimatedItemSize={140}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  listContainer: {
    flex: 1, 
  },
  listContent: {
    paddingTop: spacing.m,
    paddingBottom: 140, 
  },
});
