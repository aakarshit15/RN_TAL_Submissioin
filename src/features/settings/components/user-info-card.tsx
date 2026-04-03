import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Image } from 'expo-image';
import { Text } from '@/components/ui/text';
import { spacing } from '@/theme/spacing';
import { UserInfoCardProps } from '../types';

export const UserInfoCard: React.FC<UserInfoCardProps> = ({ 
  iconSource, 
  label, 
  value,
  showDivider = false
}) => {
  return (
    <>
      <View style={styles.listItem}>
        <View style={styles.listLeft}>
          <Image 
            source={iconSource} 
            style={styles.listIcon} 
            contentFit="contain" 
          />
          <Text style={styles.listLabel}>{label}</Text>
        </View>
        <Text style={styles.listValue}>{value}</Text>
      </View>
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
  listValue: {
    fontSize: 15,
    color: '#999999',
  },
  divider: {
    height: 1,
    backgroundColor: '#F5F5F5',
    marginLeft: 36,
  },
});
