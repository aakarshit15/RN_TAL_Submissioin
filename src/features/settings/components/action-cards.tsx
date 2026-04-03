import React from 'react';
import { View, StyleSheet } from 'react-native';
import { spacing } from '@/theme/spacing';
import { ActionCard } from './action-card';
import { ActionCardsProps } from '../types';

export const ActionCards: React.FC<ActionCardsProps> = ({ 
  onChatPress,
  onSharePress,
  onRatePress,
  onLogoutPress
}) => {
  return (
    <View style={styles.listCard}>
      <ActionCard 
        iconSource={require('@assets/settings/icons/chat.png')}
        label="Chat with us"
        onPress={onChatPress}
        showDivider={true}
      />
      <ActionCard 
        iconSource={require('@assets/settings/icons/share_app.png')}
        label="Share the app"
        onPress={onSharePress}
        showDivider={true}
      />
      <ActionCard 
        iconSource={require('@assets/settings/icons/rate.png')}
        label="Rate the app"
        onPress={onRatePress}
        showDivider={true}
      />
      <ActionCard 
        iconSource={require('@assets/settings/icons/log_out.png')}
        label="Log out"
        onPress={onLogoutPress}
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
