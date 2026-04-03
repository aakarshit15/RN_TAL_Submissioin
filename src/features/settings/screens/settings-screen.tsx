import React from 'react';
import { View, StyleSheet, SafeAreaView, ScrollView } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { MainTabParamList } from '@/navigation/types';
import { spacing } from '@/theme/spacing';
import { colors } from '@/theme/colors';

// Import our mock user data
import userData from '@/mock-data/user.json';

// Import components
import { Header } from '../components/header';
import { PromotionalBanner } from '../components/promotional-banner';
import { UpdatesCard } from '../components/updates-card';
import { UserInfoCards } from '../components/user-info-cards';
import { ActionCards } from '../components/action-cards';
import { Footer } from '../components/footer';

type Props = NativeStackScreenProps<MainTabParamList, 'SettingsTab'>;

/**
 * SettingsScreen Component
 * 
 * User settings and profile management screen. Displays:
 * - User profile information (name, phone, learning duration)
 * - Promotional/informational banners
 * - Update notifications card
 * - Action cards (Chat, Share, Rate, Logout)
 * - Footer with links and version info
 * 
 * @component
 * @returns {React.ReactElement} The rendered settings screen
 */
export const SettingsScreen = ({ navigation }: Props) => {

  const handleLogout = () => {
    navigation.getParent()?.navigate('Auth', { screen: 'Welcome' });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      
      <Header 
        title="Your Profile"
        onBackPress={() => navigation.goBack()}
      />

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        <PromotionalBanner />

        <UpdatesCard />

        <UserInfoCards 
          phone={userData.phone}
          learningSince={userData.learningSince || "August 17, 2025"}
        />

        <ActionCards
          onLogoutPress={handleLogout}
        />

        <Footer />

      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { 
    flex: 1, 
    backgroundColor: colors.backgroundSecondary,
  },
  scrollContent: {
    paddingHorizontal: spacing.l,
    paddingBottom: 100,
  },
});