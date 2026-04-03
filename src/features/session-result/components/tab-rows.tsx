import React from 'react';
import { View, StyleSheet, Pressable } from 'react-native';
import { Text } from '@/components/ui/text';
import { spacing } from '@/theme/spacing';
import { TabRowsProps } from '../types';

export const TabRows: React.FC<TabRowsProps> = ({ activeTab, onTabChange }) => {
  return (
    <View style={styles.tabContainer}>
      <Pressable 
        style={[styles.tab, activeTab === 'summary' && styles.activeTab]} 
        onPress={() => onTabChange('summary')}
      >
        <Text style={[styles.tabText, activeTab === 'summary' && styles.activeTabText]}>
          Smart summary
        </Text>
      </Pressable>

      <Pressable 
        style={[styles.tab, activeTab === 'moments' && styles.activeTab]} 
        onPress={() => onTabChange('moments')}
      >
        <Text style={[styles.tabText, activeTab === 'moments' && styles.activeTabText]}>
          Key moments
        </Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  tabContainer: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
    paddingHorizontal: spacing.l,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: spacing.m,
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  activeTab: {
    borderBottomColor: '#333333',
  },
  tabText: {
    fontSize: 15,
    color: '#888888',
    fontWeight: '500',
  },
  activeTabText: {
    color: '#333333',
    fontWeight: '700',
  },
});
