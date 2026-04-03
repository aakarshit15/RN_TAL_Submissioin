import React from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import { Image } from 'expo-image';
import { Text } from '@/components/ui/text';
import { spacing } from '@/theme/spacing';
import { MilestoneBannerProps } from '../types';

export const MilestoneBanner: React.FC<MilestoneBannerProps> = ({ 
  completedCount,
  questionNumber 
}) => {
  return (
    <View style={styles.milestoneBanner}>
      <View style={styles.milestoneTextWrapper}>
        <Image 
          source={require('@assets/home/icons/home-flag.png')} 
          style={styles.flagIcon} 
          contentFit="contain"
        />
        <Text style={styles.milestoneText}>
          {completedCount.toLocaleString()} users completed Question {questionNumber} today
        </Text>
        <Image 
          source={require('@assets/home/icons/home-flag.png')} 
          style={styles.flagIcon} 
          contentFit="contain"
        />
      </View>
      <View style={styles.dottedLine} />
    </View>
  );
};

const styles = StyleSheet.create({
  milestoneBanner: { 
    marginTop: spacing.xl, 
    marginBottom: spacing.s, 
    width: '100%', 
    alignItems: 'center', 
  },
  milestoneTextWrapper: { 
    flexDirection: 'row', 
    alignItems: 'center',
    marginBottom: 8,
  },
  flagIcon: {
    width: 20,
    height: 20,
  },
  milestoneText: { 
    color: '#D49B25', 
    fontWeight: '700', 
    fontSize: 14,
    marginHorizontal: spacing.s,
  },
  dottedLine: { 
    width: Dimensions.get('window').width, 
    borderBottomWidth: 1, 
    borderBottomColor: '#D49B25', 
    borderStyle: 'dashed' 
  },
});
