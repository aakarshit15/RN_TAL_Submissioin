import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { View, Text } from 'react-native';
import { MainTabParamList } from './types';
import { HomeScreen } from '@/features/home/screens/home-screen';
import { SettingsScreen } from '@/features/settings/screens/settings-screen';
import { CustomTabBar } from './components/custom-tab-bar';

const Tab = createBottomTabNavigator<MainTabParamList>();

const DummyStoreScreen = () => (
  <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
    <Text>Store Coming Soon</Text>
  </View>
);

export const MainNavigator = () => {
  return (
    <Tab.Navigator 
      tabBar={(props) => <CustomTabBar {...props} />}
      screenOptions={{ headerShown: false }}
    >
      <Tab.Screen name="HomeTab" component={HomeScreen} />
      <Tab.Screen name="SettingsTab" component={SettingsScreen} />
      <Tab.Screen name="StoreTab" component={DummyStoreScreen} />
    </Tab.Navigator>
  );
};