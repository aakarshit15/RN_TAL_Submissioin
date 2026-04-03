import React from 'react';
import { View, StyleSheet, Pressable } from 'react-native';
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { Image } from 'expo-image';
import { Text } from '@/components/ui/text';
import { spacing } from '@/theme/spacing';

export const CustomTabBar = ({ state, navigation }: BottomTabBarProps) => {
  const currentRouteName = state.routes[state.index].name;

  return (
    <View style={styles.floatingTabBar}>
      
      {/* Left Pill (Home & Settings) */}
      <View style={styles.pillContainer}>
        
        {/* Home */}
        <Pressable 
          style={[
            styles.tabItem, 
            currentRouteName === 'HomeTab' ? styles.activeTabItem : styles.inactiveTabItem
          ]}
          onPress={() => navigation.navigate('HomeTab')}
        >
          <Image 
            source={require("@assets/home/icons/home-active.png")} 
            style={styles.tabIcon} 
            contentFit="contain" 
          />
          <Text style={styles.tabText}>
            Home
          </Text>
        </Pressable>

        {/* Settings */}
        <Pressable 
          style={[
            styles.tabItem, 
            currentRouteName === 'SettingsTab' ? styles.activeTabItem : styles.inactiveTabItem
          ]} 
          onPress={() => navigation.navigate('SettingsTab')}
        >
          <Image 
            source={require("@assets/home/icons/settings-icon.png")} 
            style={styles.tabIcon} 
            contentFit="contain" 
          />
          <Text style={styles.tabText}>
            Settings
          </Text>
        </Pressable>
      </View>

      {/* Right Circle (Store) */}
      <Pressable 
        style={styles.storeContainer} 
        onPress={() => navigation.navigate('StoreTab')}
      >
        <Image 
          source={require("@assets/home/icons/store-icon.png")} 
          style={styles.tabIcon} 
          contentFit="contain" 
        />
        <Text style={[styles.tabText, { color: '#1A3B5C' }]}>Store</Text>
      </Pressable>

    </View>
  );
};

const styles = StyleSheet.create({
  floatingTabBar: {
    position: 'absolute',
    bottom: spacing.l, 
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 16, 
    zIndex: 100, 
  },
  pillContainer: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 40,
    paddingVertical: 8, 
    paddingHorizontal: 24, 
    gap: 16,
    borderWidth: 1,
    borderColor: '#F0F0F0',
    borderBottomWidth: 4,
    borderBottomColor: '#EAEAEA',
  },
  tabItem: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 24,
  },
  activeTabItem: {
    backgroundColor: '#FFF0E6', 
  },
  inactiveTabItem: {
    backgroundColor: 'transparent',
  },
  tabIcon: {
    width: 24,
    height: 24,
    marginBottom: 4,
  },
  tabText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#4A4A4A',
  },
  storeContainer: {
    backgroundColor: '#E8F4FE', 
    borderRadius: 40,
    width: 76,
    height: 76,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#D0E8FD',
    borderBottomWidth: 4,
    borderBottomColor: '#A9D6FE', 
  },
});