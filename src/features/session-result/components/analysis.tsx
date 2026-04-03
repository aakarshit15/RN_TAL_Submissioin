import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { spacing } from '@/theme/spacing';
import { colors } from '@/theme/colors';
import { TabRows } from './tab-rows';
import { SmartSummary } from './smart-summary';
import { KeyMomentsSection } from './key-moments-section';
import { Moment, AnalysisProps } from '../types';

export const Analysis: React.FC<AnalysisProps> = ({ 
  activeTab,
  onTabChange,
  whatWorkedWellItems,
  overallTakeawaysItems,
  durationSeconds,
  moments
}) => {
  return (
    <View style={styles.bottomSheet}>
      <TabRows activeTab={activeTab} onTabChange={onTabChange} />

      <ScrollView style={styles.contentContainer} showsVerticalScrollIndicator={false}>
        {activeTab === 'summary' ? (
          <SmartSummary 
            whatWorkedWellItems={whatWorkedWellItems}
            overallTakeawaysItems={overallTakeawaysItems}
          />
        ) : (
          <KeyMomentsSection 
            durationSeconds={durationSeconds}
            moments={moments}
          />
        )}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  bottomSheet: {
    flex: 1,
    backgroundColor: colors.background,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    marginTop: spacing.m,
  },
  
  contentContainer: {
    flex: 1,
    padding: spacing.l,
  },
});
