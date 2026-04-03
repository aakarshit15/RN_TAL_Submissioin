import React from 'react';
import { View, StyleSheet, Pressable } from 'react-native';
import { Image } from 'expo-image';
import { Text } from '@/components/ui/text';
import { spacing } from '@/theme/spacing';
import { colors } from '@/theme/colors';
import { PracticeContextCardProps } from '../types';

export const PracticeContextCard: React.FC<PracticeContextCardProps> = ({
  onPress,
  icon = '💪',
  subtitle = 'Practicing Top 50 Questions for',
  title = 'Big Tech Companies'
}) => {
  return (
    <Pressable 
      style={styles.practiceBanner}
      onPress={onPress}
    >
      <Text style={styles.muscleIcon}>{icon}</Text>
      <View style={styles.practiceTextContainer}>
        <Text style={styles.subtitleText}>{subtitle}</Text>
        <Text style={styles.titleText}>{title}</Text>
      </View>
      <Image 
        source={require("@assets/home/icons/dropdown-home.png")}
        style={styles.bannerDropdownIcon}
        contentFit="contain"
      />
    </Pressable>
  );
};

const styles = StyleSheet.create({
  practiceBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFBEA', 
    borderBottomWidth: 4, 
    borderBottomColor: '#F5B000',
    marginHorizontal: spacing.l,
    padding: spacing.m,
    borderRadius: 16,
    marginBottom: spacing.xl,
  },
  muscleIcon: { 
    fontSize: 28, 
    marginRight: spacing.m 
  },
  practiceTextContainer: { 
    flex: 1 
  },
  subtitleText: {
    color: '#666', 
    fontSize: 13
  },
  titleText: {
    fontWeight: 'bold', 
    fontSize: 16
  },
  bannerDropdownIcon: { 
    width: 20, 
    height: 20, 
    marginLeft: spacing.s 
  },
});
