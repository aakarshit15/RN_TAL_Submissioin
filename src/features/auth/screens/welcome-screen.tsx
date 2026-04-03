import React from 'react';
import { View, StyleSheet, SafeAreaView } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AuthStackParamList } from '@/navigation/types';
import { spacing } from '@/theme/spacing';
import { colors } from '@/theme/colors';

import { TopLogo } from '../components/TopLogo';
import { CentreAnimation } from '../components/CentreAnimation';
import { LetsGoButton } from '../components/LetsGoButton';
import { TermsAndConditions } from '../components/TermsAndConditions';

type Props = NativeStackScreenProps<AuthStackParamList, 'Welcome'>;

export const WelcomeScreen = ({ navigation }: Props) => {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <TopLogo />

        <CentreAnimation />

        <View style={styles.footer}>
          <LetsGoButton onPress={() => navigation.navigate('Login')} />
          <TermsAndConditions />
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  container: {
    flex: 1,
    paddingHorizontal: spacing.l,
    paddingBottom: spacing.l,
    justifyContent: 'space-between',
  },
  footer: {
    width: '100%',
    alignItems: 'center',
  },
});
