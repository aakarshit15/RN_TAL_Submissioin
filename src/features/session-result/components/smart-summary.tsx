import React from 'react';
import { View, StyleSheet } from 'react-native';
import { spacing } from '@/theme/spacing';
import { WhatWorkedWell } from './what-worked-well';
import { OverallTakeaways } from './overall-takeaways';
import { SmartSummaryProps } from '../types';

export const SmartSummary: React.FC<SmartSummaryProps> = ({ 
  whatWorkedWellItems,
  overallTakeawaysItems
}) => {
  return (
    <View style={styles.summaryTab}>
      <WhatWorkedWell items={whatWorkedWellItems} />
      <OverallTakeaways items={overallTakeawaysItems} />
    </View>
  );
};

const styles = StyleSheet.create({
  summaryTab: {
    paddingBottom: 40,
  },
});
