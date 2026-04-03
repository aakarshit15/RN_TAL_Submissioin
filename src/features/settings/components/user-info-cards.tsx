import React from 'react';
import { View, StyleSheet } from 'react-native';
import { spacing } from '@/theme/spacing';
import { UserInfoCard } from './user-info-card';
import { UserInfoCardsProps } from '../types';

export const UserInfoCards: React.FC<UserInfoCardsProps> = ({ phone, learningSince }) => {
  return (
    <View style={styles.listCard}>
      <UserInfoCard 
        iconSource={require('@assets/settings/icons/phone.png')}
        label="Phone number"
        value={phone}
        showDivider={true}
      />
      <UserInfoCard 
        iconSource={require('@assets/settings/icons/learning-since.png')}
        label="Learning since"
        value={learningSince}
        showDivider={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  listCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    paddingHorizontal: spacing.m,
    marginBottom: spacing.m,
    borderWidth: 1,
    borderColor: '#F0F0F0',
  },
});
