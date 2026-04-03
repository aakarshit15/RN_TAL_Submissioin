import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Image } from 'expo-image';
import { Text } from '@/components/ui/text';
import { spacing } from '@/theme/spacing';

export const UpdatesCard: React.FC = () => {
  return (
    <View style={styles.listCard}>
      <View style={styles.listItem}>
        <View style={styles.listLeft}>
          <Image 
            source={require('@assets/settings/icons/update.png')} 
            style={styles.listIcon} 
            contentFit="contain" 
          />
          <Text style={styles.listLabel}>New update available</Text>
        </View>
        <View style={styles.downloadCircle}>
          <Image 
            source={require('@assets/settings/icons/download.png')} 
            style={styles.downloadIcon} 
            contentFit="contain" 
          />
        </View>
      </View>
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
  downloadCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#E8F5EE',
    justifyContent: 'center',
    alignItems: 'center',
  },
  downloadIcon: {
    width: 16,
    height: 16,
  },
});
