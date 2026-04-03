import React from 'react';
import { View, StyleSheet, Pressable } from 'react-native';
import { Image } from 'expo-image';
import { Text } from '@/components/ui/text';
import { spacing } from '@/theme/spacing';
import { ActionCardProps } from '../types';

export const ActionCard: React.FC<ActionCardProps> = ({ 
  iconSource, 
  label,
  onPress,
  showDivider = false
}) => {
  return (
    <>
      <Pressable style={styles.listItem} onPress={onPress}>
        <View style={styles.listLeft}>
          <Image 
            source={iconSource} 
            style={styles.listIcon} 
            contentFit="contain" 
          />
          <Text style={styles.listLabel}>{label}</Text>
        </View>
        <Text style={styles.chevron}>›</Text>
      </Pressable>
      {showDivider && <View style={styles.divider} />}
    </>
  );
};

const styles = StyleSheet.create({
  listItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 18,
  },
  listLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  listIcon: {
    width: 22,
    height: 22,
    marginRight: 14,
  },
  listLabel: {
    fontSize: 16,
    color: '#333333',
    fontWeight: '500',
  },
  chevron: {
    fontSize: 24,
    color: '#CCCCCC',
    paddingBottom: 2,
  },
  divider: {
    height: 1,
    backgroundColor: '#F5F5F5',
    marginLeft: 36,
  },
});
