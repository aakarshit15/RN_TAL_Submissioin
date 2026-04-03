import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Image } from 'expo-image';
import { Text } from '@/components/ui/text';
import { spacing } from '@/theme/spacing';
import { GreenQuestionCardProps } from '../types';

export const GreenQuestionCard: React.FC<GreenQuestionCardProps> = ({ 
  questionText, 
  companyName,
  companyLogoUrl
}) => {
  return (
    <View style={styles.questionCardContainer}>
      <View style={styles.questionCardTail} />
      <View style={styles.questionCard}>
        <Text style={styles.questionText}>{questionText}</Text>
        
        <View style={styles.companyRow}>
          <View style={styles.logoContainer}>
            <Image 
              source={{ uri: companyLogoUrl }} 
              style={styles.logo} 
              contentFit="contain" 
              cachePolicy="memory-disk"
            />
          </View>
          <Text style={styles.companyText}>Asked by {companyName}</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  questionCardContainer: {
    width: '100%',
    alignItems: 'center',
    zIndex: 3,
  },
  questionCardTail: {
    width: 0,
    height: 0,
    borderLeftWidth: 10,
    borderRightWidth: 10,
    borderBottomWidth: 10,
    borderStyle: 'solid',
    backgroundColor: 'transparent',
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderBottomColor: '#00C853',
  },
  questionCard: {
    backgroundColor: '#00C853',
    borderRadius: 16,
    padding: spacing.l,
    width: '100%',
    alignItems: 'center',
  },
  questionText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: spacing.m,
    lineHeight: 22,
  },
  companyRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logoContainer: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#FFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.xs,
  },
  logo: {
    width: 20,
    height: 20,
  },
  companyText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '500',
  },
});
